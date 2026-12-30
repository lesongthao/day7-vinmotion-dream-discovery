"""Bộ kiểm định lược đồ pam.workflow v1 cục bộ cho Day 7."""

from __future__ import annotations

from collections import deque
import re
from typing import Any

VALID_NODE_TYPES: frozenset[str] = frozenset(
    {"ask", "media", "text", "image", "video", "speech", "music", "transcribe", "agent", "if", "foreach"}
)
STEP_REF_RE = re.compile(r"(?:@step:|\(step:)([A-Za-z0-9_-]+)")


def _is_acyclic(node_ids: list[str], edges: list[dict[str, Any]]) -> bool:
    """Kiểm tra đồ thị DAG không có chu trình bằng thuật toán Kahn."""
    indeg: dict[str, int] = {nid: 0 for nid in node_ids}
    adj: dict[str, list[str]] = {nid: [] for nid in node_ids}
    for edge in edges:
        src, dst = edge.get("source"), edge.get("target")
        if src in adj and dst in indeg:
            adj[src].append(dst)
            indeg[dst] += 1
    queue = deque([nid for nid, d in indeg.items() if d == 0])
    seen = 0
    while queue:
        cur = queue.popleft()
        seen += 1
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                queue.append(nxt)
    return seen == len(node_ids)


def _check_node_constraints(
    node_map: dict[str, dict[str, Any]],
    edges: list[dict[str, Any]],
) -> list[str]:
    """Kiểm tra tham chiếu refs, cổng if và quy tắc không dùng ngoặc vuông trong label."""
    errors: list[str] = []
    if_nodes = {nid for nid, n in node_map.items() if n.get("type") == "if"}
    for nid, node in node_map.items():
        label = str(node.get("label", ""))
        if "[" in label or "]" in label:
            errors.append(f"Node {nid} chứa ngoặc vuông trong label (gây lỗi chip @ trên Vita Dream).")
        if "\u2014" in label:
            errors.append(f"Node {nid} chứa dấu em-dash trong label.")
        cfg = node.get("config", {})
        if node.get("type") == "if":
            cond_ref = str(cfg.get("ref", "")).replace("@step:", "").replace("step:", "")
            if cond_ref and cond_ref not in node_map:
                errors.append(f"Node if {nid} trỏ tới ref không tồn tại: {cond_ref}.")
            ports = {e.get("port") for e in edges if e.get("source") == nid}
            if not {"then", "else"}.issubset(ports):
                errors.append(f"Node if {nid} thiếu đủ 2 cổng then/else.")
        for ref_item in cfg.get("refs", []):
            ref_val = str(ref_item.get("ref", "")).replace("step:", "")
            if ref_val not in node_map:
                errors.append(f"Node {nid} có refs không tồn tại: {ref_val}.")
            elif ref_val in if_nodes:
                errors.append(f"Node {nid} vi phạm luật Vita Dream: refs trỏ vào node if {ref_val}.")
        for ref_id in STEP_REF_RE.findall(str(cfg.get("prompt", ""))):
            if ref_id not in node_map:
                errors.append(f"Node {nid} tham chiếu prompt không tồn tại: step:{ref_id}.")
    return errors


def validate_workflow(doc: dict[str, Any]) -> list[str]:
    """Kiểm định toàn bộ tệp pam.workflow v1 Day 7."""
    if doc.get("kind") != "pam.workflow" or doc.get("version") != 1:
        return ["Lược đồ không đúng chuẩn kind='pam.workflow', version=1."]
    wf_name = str(doc.get("workflow", {}).get("name", ""))
    errors: list[str] = []
    if "\u2014" in wf_name:
        errors.append("Tên workflow chứa dấu em-dash.")
    graph = doc.get("workflow", {}).get("graph", {})
    nodes = graph.get("nodes", [])
    edges = graph.get("edges", [])
    node_map: dict[str, dict[str, Any]] = {}
    for node in nodes:
        nid, ntype = node.get("id"), node.get("type")
        if not nid or nid in node_map:
            errors.append(f"Trùng hoặc thiếu id node: {nid!r}")
        if ntype not in VALID_NODE_TYPES:
            errors.append(f"Loại node không hợp lệ ở {nid!r}: {ntype!r}")
        node_map[str(nid)] = node
    for edge in edges:
        if edge.get("source") not in node_map or edge.get("target") not in node_map:
            errors.append(f"Cạnh {edge.get('id')} trỏ tới node không tồn tại.")
    if not _is_acyclic(list(node_map.keys()), edges):
        errors.append("Đồ thị chứa chu trình.")
    errors.extend(_check_node_constraints(node_map, edges))
    return errors

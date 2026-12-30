"""Trình sinh toàn bộ báo cáo, hợp đồng bàn giao sang Day 8 và tệp workflow cho Day 7."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from .discovery_model import (
    BOTTLENECKS,
    DISCOVERY_QUESTIONS,
    DISCOVERY_RISKS,
    HARDWARE_TRUTH_TABLE,
    OPPORTUNITY_MATRIX,
    STAKEHOLDER_MAP,
)
from .upstream_bridge import load_upstream_evidence
from .workflow_builder import build_discovery_workflow
from .workflow_validator import validate_workflow

REPO_ROOT = Path(__file__).resolve().parents[1]


def _write_json(path: Path, payload: dict[str, Any]) -> None:
    """Ghi tệp JSON chuẩn UTF-8 với xuống dòng LF."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")


def _build_contract(
    source_mode: str,
    top3: list[dict[str, Any]],
    entry_credits: int,
    total_top3_credits: int,
) -> dict[str, Any]:
    """Tạo hợp đồng bàn giao day7-vinmotion-discovery-contract/v1 sang Day 8."""
    return {
        "schema": "day7-vinmotion-discovery-contract/v1",
        "day": 7,
        "ui_style_code": "kit-03-heroui-v3-blue",
        "customer_id": "D1-VINMOTION",
        "customer_name": "VinMotion (Product Marketing)",
        "upstream_source_mode": source_mode,
        "hardware_lock": {
            "motion2_dof": 29,
            "motion2_weight_kg": 63,
            "motion2_payload_rated_kg": 5,
            "motion2_payload_peak_kg": 15,
            "motion2_knee_torque_nm": 330,
            "motion2_battery_swap_sec": 60,
            "motion2_chip": "Qualcomm Dragonwing IQ9/IQ10",
            "minimotion_height_cm": 130,
        },
        "top3_opportunities": [
            {"id": o["id"], "title": o["title"], "monthly_credits": o["monthly_credits"]}
            for o in top3
        ],
        "monthly_credit_target": {"entry": entry_credits, "scale_12m": total_top3_credits},
        "workflow_file": "assets/day7/vinmotion-day7-discovery-workflow.json",
        "downstream_handoff_day8": (
            "Bàn giao bảng thông số khóa cứng Motion 2/MiniMotion, Top 3 cơ hội mũi nhọn "
            "(24.000 đến 112.000 cr/tháng), 10 câu hỏi khám phá và cảnh báo lệch thương hiệu workspace "
            "sang Bộ tác chiến GTM và Phòng thử tiền kiểm vật lý Day 8."
        ),
    }


def build_all_artifacts(output_root: Path | None = None) -> tuple[dict[str, Any], dict[str, Any]]:
    """Tổng hợp dữ liệu sống Day 1..6, kiểm định đồ thị và xuất tệp Day 7."""
    root = output_root if output_root is not None else REPO_ROOT
    source_mode, upstream = load_upstream_evidence()
    workflow = build_discovery_workflow()
    errors = validate_workflow(workflow)
    if errors:
        raise ValueError(f"Workflow Day 7 không hợp lệ: {'; '.join(errors)}")

    top3 = [item for item in OPPORTUNITY_MATRIX if item["tier"].startswith("Mũi nhọn")]
    total_top3_credits = sum(int(item["monthly_credits"]) for item in top3)
    entry_credits = 24000
    report: dict[str, Any] = {
        "schema": "day7-vinmotion-discovery-report/v1",
        "day": 7,
        "ui_style_code": "kit-03-heroui-v3-blue",
        "customer": "D1 VinMotion (Product Marketing - Humanoid Robotics)",
        "upstream_source_mode": source_mode,
        "upstream": upstream,
        "kpis": {
            "top3_monthly_credits": total_top3_credits,
            "entry_monthly_credits": entry_credits,
            "bottleneck_count": len(BOTTLENECKS),
            "question_count": len(DISCOVERY_QUESTIONS),
            "risk_count": len(DISCOVERY_RISKS),
            "workflow_nodes": len(workflow["workflow"]["graph"]["nodes"]),
            "workflow_edges": len(workflow["workflow"]["graph"]["edges"]),
        },
        "hardware_truth_table": HARDWARE_TRUTH_TABLE,
        "stakeholders": STAKEHOLDER_MAP,
        "bottlenecks": BOTTLENECKS,
        "opportunities": OPPORTUNITY_MATRIX,
        "questions": DISCOVERY_QUESTIONS,
        "risks": DISCOVERY_RISKS,
        "workflow_file": "assets/day7/vinmotion-day7-discovery-workflow.json",
    }
    contract = _build_contract(source_mode, top3, entry_credits, total_top3_credits)
    _write_json(root / "data/day7/day7_discovery_report.json", report)
    _write_json(root / "data/day7/day7_discovery_contract.json", contract)
    _write_json(root / "assets/day7/vinmotion-day7-discovery-workflow.json", workflow)
    return report, contract


def main() -> None:
    """Điểm vào dòng lệnh sinh dữ liệu Day 7."""
    report, contract = build_all_artifacts()
    k = report["kpis"]
    print(
        f"[day7] Built discovery report ({report['upstream_source_mode']}): "
        f"top3={k['top3_monthly_credits']} cr/mo, "
        f"wf={k['workflow_nodes']} nodes/{k['workflow_edges']} edges, "
        f"contract={contract['schema']}"
    )


if __name__ == "__main__":
    main()

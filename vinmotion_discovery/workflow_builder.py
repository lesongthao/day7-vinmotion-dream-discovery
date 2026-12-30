"""Bộ sinh tệp pam.workflow v1 chuẩn lược đồ thật của Vita Dream cho Day 7."""

from __future__ import annotations

from typing import Any


def _ref(step_id: str, caption: str) -> dict[str, str]:
    """Tạo phần tử refs tường minh tuân thủ H07."""
    return {"ref": f"step:{step_id}", "role": "Reference", "caption": caption}


def _node(
    nid: str,
    ntype: str,
    label: str,
    x: int,
    y: int,
    config: dict[str, Any],
) -> dict[str, Any]:
    """Hàm phụ tạo node pam.workflow v1 gọn gàng."""
    return {"id": nid, "type": ntype, "label": label, "config": config, "position": {"x": x, "y": y}}


def _stage_intake_nodes() -> list[dict[str, Any]]:
    """Tạo 4 node đầu: nhập brief, cổng thông số, quyết định và báo lỗi R&D."""
    return [
        _node("ask-vm-brief", "ask", "1. Nhập brief khám phá VinMotion", 40, 230, {
            "fields": [
                {"key": "target_vertical", "question": "Ngành B2B mục tiêu và bối cảnh sử dụng Motion 2 hoặc MiniMotion", "required": True},
                {"key": "claim_draft", "question": "Bản nháp thông số kỹ thuật và thông điệp dự kiến trình diễn", "required": True},
            ]
        }),
        _node("text-vm-truth-gate", "text", "2. Tiền kiểm thông số Motion 2 và MiniMotion", 360, 230, {
            "refs": [_ref("ask-vm-brief", "Brief khám phá VinMotion")],
            "prompt": (
                "Kiểm tra @[1. Nhập brief khám phá VinMotion](step:ask-vm-brief) theo bảng thông số khóa cứng: "
                "Motion 2 có 29 DoF, 63 kg, tải định mức 5 kg, tải đỉnh 15 kg, mô-men gối 330 Nm, thay pin nóng dưới 60 giây, "
                "chip Qualcomm Dragonwing IQ9 hoặc IQ10; MiniMotion cao 130 cm. Không dùng Snapdragon, không có thẻ chỉ dẫn "
                "trong ngoặc vuông. Nếu đạt toàn bộ, trả về DUY NHẤT 4 ký tự PASS; nếu sai trả về FAIL kèm lỗi cụ thể."
            ),
        }),
        _node("if-vm-truth-ok", "if", "3. Đạt cổng thông số 0 credit", 680, 230, {
            "op": "equals", "ref": "@step:text-vm-truth-gate", "value": "PASS"
        }),
        _node("text-vm-block-report", "text", "4B. Báo cáo lỗi thông số cho R&D", 680, 460, {
            "refs": [_ref("ask-vm-brief", "Brief gốc"), _ref("text-vm-truth-gate", "Kết luận cổng thông số")],
            "prompt": (
                "Từ @[1. Nhập brief khám phá VinMotion](step:ask-vm-brief) và "
                "@[2. Tiền kiểm thông số Motion 2 và MiniMotion](step:text-vm-truth-gate), "
                "lập danh sách ngắn các thông số lệch chuẩn và câu thay thế chính xác. Dừng luồng sinh tài sản."
            ),
        }),
    ]


def _stage_audit_and_handoff_nodes() -> list[dict[str, Any]]:
    """Tạo 5 node sau: chấm điểm cơ hội, kiểm toán bản sắc, rẽ nhánh và bàn giao Day 8."""
    return [
        _node("text-vm-opp-score", "text", "4A. Chấm điểm ma trận cơ hội B2B", 1000, 140, {
            "refs": [_ref("ask-vm-brief", "Brief đã đạt cổng thông số")],
            "prompt": (
                "Dựa trên @[1. Nhập brief khám phá VinMotion](step:ask-vm-brief), "
                "đề xuất 3 góc trình diễn ứng dụng thương mại kèm điểm Tác động, Khả thi và Khẩn cấp (thang 100)."
            ),
        }),
        _node("agent-vm-brand-audit", "agent", "5. Kiểm toán lệch thương hiệu workspace", 1320, 140, {
            "refs": [_ref("text-vm-opp-score", "Ma trận cơ hội đề xuất")],
            "prompt": (
                "Đọc /resources/brand/guidelines.md và kiểm tra @[4A. Chấm điểm ma trận cơ hội B2B](step:text-vm-opp-score). "
                "Ghi rõ cảnh báo nếu workspace hiện tại không phải VinMotion để tránh lẫn bản sắc công ty con. "
                "Trả về SAFE hoặc HOLD kèm lý do."
            ),
        }),
        _node("if-vm-brand-safe", "if", "6. An toàn bản sắc thương hiệu", 1640, 140, {
            "op": "equals", "ref": "@step:agent-vm-brand-audit", "value": "SAFE"
        }),
        _node("text-vm-handoff-day8", "text", "7A. Xuất hợp đồng bàn giao sang Day 8", 1960, 50, {
            "refs": [_ref("text-vm-opp-score", "Ma trận cơ hội"), _ref("agent-vm-brand-audit", "Kết quả kiểm toán bản sắc")],
            "prompt": (
                "Tổng hợp @[4A. Chấm điểm ma trận cơ hội B2B](step:text-vm-opp-score) và "
                "@[5. Kiểm toán lệch thương hiệu workspace](step:agent-vm-brand-audit) thành tóm tắt 1 trang "
                "chuyển sang kịch bản GTM Day 8."
            ),
        }),
        _node("text-vm-hitl-hold", "text", "7B. Chờ duyệt tay trước khi phát hành", 1960, 300, {
            "refs": [_ref("text-vm-opp-score", "Ma trận cơ hội"), _ref("agent-vm-brand-audit", "Cảnh báo bản sắc workspace")],
            "prompt": (
                "Lập phiếu chờ duyệt tay (HITL) từ @[4A. Chấm điểm ma trận cơ hội B2B](step:text-vm-opp-score) "
                "và @[5. Kiểm toán lệch thương hiệu workspace](step:agent-vm-brand-audit), nêu rõ hành động cần "
                "chủ workspace VinMotion xác nhận."
            ),
        }),
    ]


def _build_edges() -> list[dict[str, str]]:
    """Tạo 8 cạnh kết nối không chu trình cho workflow Day 7."""
    return [
        {"id": "d7e-01", "source": "ask-vm-brief", "target": "text-vm-truth-gate"},
        {"id": "d7e-02", "source": "text-vm-truth-gate", "target": "if-vm-truth-ok"},
        {"id": "d7e-03", "source": "if-vm-truth-ok", "target": "text-vm-opp-score", "port": "then"},
        {"id": "d7e-04", "source": "if-vm-truth-ok", "target": "text-vm-block-report", "port": "else"},
        {"id": "d7e-05", "source": "text-vm-opp-score", "target": "agent-vm-brand-audit"},
        {"id": "d7e-06", "source": "agent-vm-brand-audit", "target": "if-vm-brand-safe"},
        {"id": "d7e-07", "source": "if-vm-brand-safe", "target": "text-vm-handoff-day8", "port": "then"},
        {"id": "d7e-08", "source": "if-vm-brand-safe", "target": "text-vm-hitl-hold", "port": "else"},
    ]


def build_discovery_workflow() -> dict[str, Any]:
    """Đóng gói đồ thị 9 bước chuẩn `pam.workflow` v1 cho Day 7."""
    return {
        "kind": "pam.workflow",
        "version": 1,
        "exportedAt": "2026-12-30T10:00:00.000Z",
        "workflow": {
            "name": "Day 7 - VinMotion Khám Phá Giá Trị và Cổng Thông Số (9 bước)",
            "description": (
                "Đồ thị khám phá khách hàng D1 VinMotion gồm cổng tiền kiểm thông số Motion 2 và MiniMotion "
                "ở mức 0 credit trước khi chấm điểm cơ hội B2B và kiểm toán lệch thương hiệu workspace."
            ),
            "graph": {
                "nodes": [*_stage_intake_nodes(), *_stage_audit_and_handoff_nodes()],
                "edges": _build_edges(),
            },
        },
    }

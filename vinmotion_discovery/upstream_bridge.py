"""Cầu nối đọc trực tiếp hợp đồng sống Day 1 đến Day 6 cho Day 7 (VinMotion Discovery).

Khi chạy độc lập trong môi trường CI không có thư mục anh em, mô-đun dùng bản chụp
đồng nhất 100% (`EMBEDDED_SNAPSHOT`) để đảm bảo tính tái lập kết quả.
"""

from __future__ import annotations

import copy
import json
from pathlib import Path
from typing import Any

WORKSPACE_ROOT = Path(__file__).resolve().parents[2]

EMBEDDED_SNAPSHOT: dict[str, Any] = {
    "day1": {
        "brand_name": "Cocoon Vietnam",
        "sku_count": 3,
        "compliance_rule_count": 12,
        "production_nodes": 17,
        "production_edges": 21,
        "net_credit_spent": 314,
        "live_image_dimensions": "720x1280",
        "live_image_delta_e00": 11.621,
        "live_audio_duration_sec": 7,
    },
    "day2": {
        "confirmed_count": 10,
        "total_hypotheses": 10,
        "probes_executed": 4,
        "probe_credits_spent": 167.0,
        "cost_ratio_agent_vs_text": 2.93,
        "latency_ratio_agent_vs_text": 3.6,
        "text_credits": 30.0,
        "agent_credits": 88.0,
        "brand_mount_target": "/resources/brand/guidelines.md",
    },
    "day3": {
        "cases_total": 12,
        "cases_pass": 4,
        "cases_gray_zone": 1,
        "cases_block": 7,
        "tier0_gate_rules": 8,
        "judge_v1_kappa": 0.5263,
        "judge_v2_kappa": 1.0,
        "bootstrap_p_value": 0.001,
        "credit_saving_pct": 77.46,
    },
    "day4": {
        "backlog_processed": 8,
        "repaired_verified_pass": 7,
        "zero_credit_repaired": 5,
        "hitl_escalated": 1,
        "total_repair_credits": 105.0,
        "naive_full_rerun_credits": 2512.0,
        "credit_saving_pct": 95.82,
        "idempotency_replay_hits": 8,
    },
    "day5": {
        "selected_brand_name": "Hệ thống Y tế Vinmec",
        "brand_weighted_score": 94.75,
        "pilot_monthly_credits": 11085.2,
        "wave4_monthly_credits": 281249.6,
        "workflow_credit_saving_pct": 45.52,
        "total_facilities_wave4": 13,
    },
    "day6": {
        "loop_count": 3,
        "k_raw": 1.144,
        "k_effective": 0.824,
        "ltv_cac_ratio": 57.46,
        "final_active_workspaces_12w": 36.0,
        "redaction_count": 2,
    },
}


def _read_json(path: Path) -> dict[str, Any]:
    """Đọc tệp JSON UTF-8 an toàn."""
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def _extract_day1_to_day3(root: Path, snap: dict[str, Any]) -> None:
    """Trích xuất số liệu sống từ hợp đồng Day 1, Day 2 và Day 3."""
    d1 = _read_json(root / "day1-skincare-playbook/data/cocoon/pipeline_contract.json")
    d2 = _read_json(root / "day2-inside-the-agent/data/day2/day2_handoff_contract.json")
    d3_c = _read_json(root / "day3-branded-video-eval/data/day3/day3_eval_contract.json")
    d3_r = _read_json(root / "day3-branded-video-eval/data/day3/eval_report.json")

    snap["day1"].update({
        "brand_name": d1["brand_profile"]["brand_name"],
        "sku_count": len(d1["skus"]),
        "net_credit_spent": int(d2["upstream_day1"]["live_telemetry"]["net_credit_spent"]),
        "live_image_dimensions": str(d2["upstream_day1"]["live_telemetry"]["live_image_dimensions"]),
        "live_image_delta_e00": float(d2["upstream_day1"]["live_telemetry"]["live_image_delta_e00"]),
        "live_audio_duration_sec": int(d2["upstream_day1"]["live_telemetry"]["live_audio_duration_sec"]),
    })
    p4 = d2["live_discoveries"]["probe_04_workspace_brand_conflict"]
    snap["day2"].update({
        "confirmed_count": len(d2["confirmed_hypotheses"]),
        "probes_executed": int(d2["probe_execution"]["probes_executed"]),
        "probe_credits_spent": float(d2["probe_execution"]["probe_credits_spent"]),
        "cost_ratio_agent_vs_text": float(p4["cost_ratio_agent_vs_text"]),
        "latency_ratio_agent_vs_text": float(p4["latency_ratio_agent_vs_text"]),
        "text_credits": float(p4["text_credits"]),
        "agent_credits": float(p4["agent_credits"]),
    })
    sm3 = d3_r["summary_metrics"]
    cg3 = d3_c["calibration_gate"]
    snap["day3"].update({
        "cases_total": int(sm3["cases_total"]),
        "cases_pass": int(sm3["cases_pass"]),
        "cases_gray_zone": int(sm3["cases_gray_zone"]),
        "cases_block": int(sm3["cases_block"]),
        "tier0_gate_rules": len(d3_c["tier0_gate_ids"]),
        "judge_v1_kappa": float(cg3["judge_v1_kappa"]),
        "judge_v2_kappa": float(cg3["judge_v2_kappa"]),
        "bootstrap_p_value": float(cg3["paired_bootstrap_p_value"]),
        "credit_saving_pct": float(sm3["credit_saving_pct"]),
    })


def _extract_day4_to_day6(root: Path, snap: dict[str, Any]) -> None:
    """Trích xuất số liệu sống từ hợp đồng Day 4, Day 5 và Day 6."""
    d4 = _read_json(root / "day4-self-correcting-pipeline/data/day4/day4_self_correct_contract.json")
    d5 = _read_json(root / "day5-sell-dream-vinbrand/data/day5/day5_gtm_contract.json")
    d6 = _read_json(root / "day6-viral-loop-dream/data/day6/day6_viral_contract.json")

    sm4 = d4["summary_metrics"]
    snap["day4"].update({
        "backlog_processed": int(sm4["backlog_processed"]),
        "repaired_verified_pass": int(sm4["repaired_verified_pass"]),
        "zero_credit_repaired": int(sm4["zero_credit_repaired"]),
        "hitl_escalated": int(sm4["hitl_escalated"]),
        "total_repair_credits": float(sm4["total_repair_credits"]),
        "naive_full_rerun_credits": float(sm4["naive_full_rerun_credits"]),
        "credit_saving_pct": float(sm4["credit_saving_pct"]),
        "idempotency_replay_hits": int(sm4["idempotency_replay_hits"]),
    })
    snap["day5"].update({
        "selected_brand_name": str(d5["selected_brand_name"]),
        "brand_weighted_score": float(d5["brand_weighted_score"]),
        "pilot_monthly_credits": float(d5["pilot_summary"]["monthly_credits"]),
        "wave4_monthly_credits": float(d5["expansion_year1"]["wave4_monthly_credits"]),
        "workflow_credit_saving_pct": float(d5["pilot_summary"]["workflow_credit_saving_pct"]),
        "total_facilities_wave4": int(d5["expansion_year1"]["total_facilities_wave4"]),
    })
    gm6 = d6["baseline_growth_metrics"]
    snap["day6"].update({
        "loop_count": int(d6["loop_count"]),
        "k_raw": float(gm6["k_raw"]),
        "k_effective": float(gm6["k_effective"]),
        "ltv_cac_ratio": float(gm6["ltv_cac_ratio"]),
        "final_active_workspaces_12w": float(gm6["final_active_workspaces_12w"]),
        "redaction_count": int(d6["blueprint_sanitizer_proof"]["redaction_count"]),
    })


def load_upstream_evidence(root: Path | None = None) -> tuple[str, dict[str, Any]]:
    """Nạp hợp đồng Day 1 đến Day 6; trả về `(source_mode, snapshot)`."""
    base = root if root is not None else WORKSPACE_ROOT
    snap = copy.deepcopy(EMBEDDED_SNAPSHOT)
    required = [
        base / "day1-skincare-playbook/data/cocoon/pipeline_contract.json",
        base / "day2-inside-the-agent/data/day2/day2_handoff_contract.json",
        base / "day3-branded-video-eval/data/day3/day3_eval_contract.json",
        base / "day3-branded-video-eval/data/day3/eval_report.json",
        base / "day4-self-correcting-pipeline/data/day4/day4_self_correct_contract.json",
        base / "day5-sell-dream-vinbrand/data/day5/day5_gtm_contract.json",
        base / "day6-viral-loop-dream/data/day6/day6_viral_contract.json",
    ]
    if not all(p.is_file() for p in required):
        return "EMBEDDED_SNAPSHOT", snap
    try:
        _extract_day1_to_day3(base, snap)
        _extract_day4_to_day6(base, snap)
    except (OSError, KeyError, ValueError, json.JSONDecodeError):
        return "EMBEDDED_SNAPSHOT", copy.deepcopy(EMBEDDED_SNAPSHOT)
    return "LIVE_DAY1_TO_DAY6_CONTRACTS", snap

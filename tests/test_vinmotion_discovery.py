"""Bộ kiểm thử tự động cho Day 7 (VinMotion Discovery)."""

from __future__ import annotations

import importlib.util
from pathlib import Path

from vinmotion_discovery.build_artifacts import build_all_artifacts
from vinmotion_discovery.upstream_bridge import EMBEDDED_SNAPSHOT, load_upstream_evidence
from vinmotion_discovery.workflow_builder import build_discovery_workflow
from vinmotion_discovery.workflow_validator import validate_workflow


def test_embedded_snapshot_matches_live_contracts() -> None:
    """Khi có đủ thư mục anh em Day 1..6, bản chụp nhúng phải khớp 100% số liệu sống."""
    mode, live = load_upstream_evidence()
    if mode == "EMBEDDED_SNAPSHOT":
        assert live == EMBEDDED_SNAPSHOT
        return
    assert live["day1"]["net_credit_spent"] == EMBEDDED_SNAPSHOT["day1"]["net_credit_spent"]
    assert live["day2"]["confirmed_count"] == EMBEDDED_SNAPSHOT["day2"]["confirmed_count"]
    assert live["day3"]["judge_v2_kappa"] == EMBEDDED_SNAPSHOT["day3"]["judge_v2_kappa"]
    assert live["day4"]["credit_saving_pct"] == EMBEDDED_SNAPSHOT["day4"]["credit_saving_pct"]
    assert live["day5"]["pilot_monthly_credits"] == EMBEDDED_SNAPSHOT["day5"]["pilot_monthly_credits"]
    assert live["day6"]["k_effective"] == EMBEDDED_SNAPSHOT["day6"]["k_effective"]


def test_standalone_fallback_when_missing_siblings(tmp_path: Path) -> None:
    """Đảm bảo chế độ chạy độc lập trên CI trả đúng EMBEDDED_SNAPSHOT."""
    mode, data = load_upstream_evidence(root=tmp_path)
    assert mode == "EMBEDDED_SNAPSHOT"
    assert data["day4"]["credit_saving_pct"] == 95.82


def test_discovery_workflow_passes_local_validator() -> None:
    """Workflow 9 bước Day 7 vượt qua kiểm định lược đồ cục bộ và không chứa ngoặc vuông."""
    wf = build_discovery_workflow()
    assert validate_workflow(wf) == []
    assert len(wf["workflow"]["graph"]["nodes"]) == 9
    assert len(wf["workflow"]["graph"]["edges"]) == 8


def test_discovery_workflow_passes_day2_validator() -> None:
    """Kiểm định chéo workflow Day 7 bằng validator gốc đã chạy sống của Day 2."""
    d2_val = Path(__file__).resolve().parents[2] / "day2-inside-the-agent/harness/probe_validator.py"
    if not d2_val.is_file():
        return
    spec = importlib.util.spec_from_file_location("day2_probe_validator", d2_val)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    assert mod.validate_probe_workflow(build_discovery_workflow()) == []


def test_build_artifacts_in_temp_dir(tmp_path: Path) -> None:
    """Xuất đủ báo cáo, hợp đồng bàn giao Day 8 và tệp workflow sạch trong thư mục tạm."""
    report, contract = build_all_artifacts(output_root=tmp_path)
    assert (tmp_path / "data/day7/day7_discovery_report.json").is_file()
    assert (tmp_path / "data/day7/day7_discovery_contract.json").is_file()
    assert (tmp_path / "assets/day7/vinmotion-day7-discovery-workflow.json").is_file()
    assert len(contract["top3_opportunities"]) == 3
    assert contract["monthly_credit_target"]["scale_12m"] == 112000
    assert len(report["questions"]) == 10
    assert len(report["risks"]) == 5


def test_hardware_truth_table_contains_locked_specs() -> None:
    """Bảng sự thật phần cứng khóa đủ Motion 2 (29 DoF, 15 kg) và MiniMotion (130 cm)."""
    report, _ = build_all_artifacts(output_root=Path(__file__).resolve().parents[1])
    models = {row["model"]: row for row in report["hardware_truth_table"]}
    assert models["Motion 2"]["dof"] == "29 DoF"
    assert "15 kg" in models["Motion 2"]["payload_peak"]
    assert models["MiniMotion"]["height"] == "130 cm"

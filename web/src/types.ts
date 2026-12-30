/** Kiểu dữ liệu TypeScript cho báo cáo và hợp đồng bàn giao Day 7 (VinMotion Discovery). */

export interface HardwareRow {
  model: string;
  segment: string;
  dof: string;
  weight: string;
  height: string;
  payload_rated: string;
  payload_peak: string;
  knee_torque: string;
  battery_swap: string;
  compute: string;
  guardrail_note: string;
}

export interface StakeholderRow {
  id: string;
  role: string;
  priority: string;
  veto_power: string;
  goal: string;
  fear: string;
  dream_anchor: string;
}

export interface BottleneckRow {
  id: string;
  title: string;
  severity: string;
  current_cost: string;
  evidence_link: string;
}

export interface OpportunityRow {
  id: string;
  title: string;
  tier: string;
  impact: number;
  feasibility: number;
  urgency: number;
  weighted_score: number;
  monthly_credits: number;
  description: string;
}

export interface QuestionRow {
  id: string;
  role: string;
  question: string;
}

export interface RiskRow {
  id: string;
  title: string;
  level: string;
  mitigation: string;
}

export interface WorkflowNode {
  id: string;
  type: string;
  label: string;
  config?: Record<string, unknown>;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  port?: string;
}

export interface WorkflowDoc {
  kind: string;
  version: number;
  exportedAt: string;
  workflow: {
    name: string;
    description: string;
    graph: {
      nodes: WorkflowNode[];
      edges: WorkflowEdge[];
    };
  };
}

export interface Day7Report {
  schema: string;
  day: number;
  customer: string;
  upstream_source_mode: string;
  upstream: {
    day1: {
      brand_name: string;
      sku_count: number;
      net_credit_spent: number;
      live_image_delta_e00: number;
      live_image_dimensions: string;
      live_audio_duration_sec: number;
    };
    day2: {
      confirmed_count: number;
      total_hypotheses: number;
      probes_executed: number;
      probe_credits_spent: number;
      cost_ratio_agent_vs_text: number;
      latency_ratio_agent_vs_text: number;
      text_credits: number;
      agent_credits: number;
    };
    day3: {
      cases_total: number;
      judge_v1_kappa: number;
      judge_v2_kappa: number;
      bootstrap_p_value: number;
      credit_saving_pct: number;
    };
    day4: {
      backlog_processed: number;
      repaired_verified_pass: number;
      zero_credit_repaired: number;
      total_repair_credits: number;
      naive_full_rerun_credits: number;
      credit_saving_pct: number;
    };
    day5: {
      selected_brand_name: string;
      pilot_monthly_credits: number;
      wave4_monthly_credits: number;
      workflow_credit_saving_pct: number;
      total_facilities_wave4: number;
    };
    day6: {
      loop_count: number;
      k_raw: number;
      k_effective: number;
      ltv_cac_ratio: number;
      final_active_workspaces_12w: number;
    };
  };
  kpis: {
    top3_monthly_credits: number;
    entry_monthly_credits: number;
    bottleneck_count: number;
    question_count: number;
    risk_count: number;
    workflow_nodes: number;
    workflow_edges: number;
  };
  hardware_truth_table: HardwareRow[];
  stakeholders: StakeholderRow[];
  bottlenecks: BottleneckRow[];
  opportunities: OpportunityRow[];
  questions: QuestionRow[];
  risks: RiskRow[];
  workflow_file: string;
}

export interface Day7Contract {
  schema: string;
  day: number;
  customer_id: string;
  customer_name: string;
  monthly_credit_target: {
    entry: number;
    scale_12m: number;
  };
  downstream_handoff_day8: string;
}

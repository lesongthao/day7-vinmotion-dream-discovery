/** Tab 1: Hồ sơ phần cứng khóa cứng Motion 2/MiniMotion, liên thông Day 1..6 và 5 nhóm ra quyết định. */

import { Card, Chip } from "@heroui/react";
import { DAY7_REPORT, formatVnDecimal, formatVnInt } from "@/data";

export function ProfileEvidenceTab() {
  const { upstream, hardware_truth_table, stakeholders } = DAY7_REPORT;

  const lineageRows = [
    {
      day: "Day 1",
      topic: `${upstream.day1.brand_name} (${upstream.day1.sku_count} SKU)`,
      metric: `${formatVnInt(upstream.day1.net_credit_spent)} cr chạy sống, ΔE00 ${formatVnDecimal(upstream.day1.live_image_delta_e00, 3)}`,
      takeaway: "Bắt buộc có ảnh neo chính hãng trước khi sinh ảnh thương mại.",
    },
    {
      day: "Day 2",
      topic: `Giải phẫu Harness (${upstream.day2.confirmed_count}/${upstream.day2.total_hypotheses} giả thuyết)`,
      metric: `${upstream.day2.probes_executed} Probe (${formatVnInt(upstream.day2.probe_credits_spent)} cr), Agent đắt ${formatVnDecimal(upstream.day2.cost_ratio_agent_vs_text, 2)}x`,
      takeaway: "Khóa cô lập refs (H07), ngắn mạch 0 cr (H02/H06) và kiểm toán guidelines (H09).",
    },
    {
      day: "Day 3",
      topic: `Đánh giá video (${upstream.day3.cases_total} ca)`,
      metric: `Kappa ${formatVnDecimal(upstream.day3.judge_v2_kappa, 3)}, p = ${formatVnDecimal(upstream.day3.bootstrap_p_value, 3)}`,
      takeaway: `Tầng 0 tất định giảm ${formatVnDecimal(upstream.day3.credit_saving_pct, 2)}% chi phí kiểm định.`,
    },
    {
      day: "Day 4",
      topic: `Tự sửa lỗi (${upstream.day4.repaired_verified_pass}/${upstream.day4.backlog_processed} ca đạt)`,
      metric: `Tiết kiệm ${formatVnDecimal(upstream.day4.credit_saving_pct, 2)}% (${formatVnInt(upstream.day4.total_repair_credits)} so với ${formatVnInt(upstream.day4.naive_full_rerun_credits)} cr)`,
      takeaway: "Sổ cái lũy đẳng và cầu dao ngắt mạch HITL trước khi chạy lại.",
    },
    {
      day: "Day 5",
      topic: `Chiến lược ${upstream.day5.selected_brand_name}`,
      metric: `${formatVnDecimal(upstream.day5.pilot_monthly_credits, 1)} đến ${formatVnDecimal(upstream.day5.wave4_monthly_credits, 1)} cr/tháng`,
      takeaway: `Rút ngắn thời gian bàn giao và tiết kiệm ${formatVnDecimal(upstream.day5.workflow_credit_saving_pct, 2)}% credit workflow.`,
    },
    {
      day: "Day 6",
      topic: `Vòng lặp lan truyền (${upstream.day6.loop_count} cơ chế)`,
      metric: `K hiệu dụng ${formatVnDecimal(upstream.day6.k_effective, 3)}, LTV/CAC ${formatVnDecimal(upstream.day6.ltv_cac_ratio, 2)}x`,
      takeaway: "Duyệt chéo R&D/Pháp chế và nhân bản công thức sạch kéo người dùng mới.",
    },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <Card.Header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Card.Title className="text-lg font-semibold">
              Bảng sự thật phần cứng khóa cứng
            </Card.Title>
            <Card.Description>
              Mọi kịch bản và ảnh minh họa thương mại cho VinMotion bắt buộc tuân thủ các ngưỡng này.
            </Card.Description>
          </div>
          <Chip color="accent" variant="soft" size="sm">
            Khóa trước render
          </Chip>
        </Card.Header>
        <Card.Content>
          <div className="overflow-x-auto rounded-lg border border-black/10 dark:border-white/10">
            <table className="min-w-[780px] w-full divide-y divide-black/10 text-left text-xs dark:divide-white/10">
              <thead className="bg-black/5 dark:bg-white/5">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Dòng robot</th>
                  <th className="px-3 py-2.5 font-semibold">Bậc tự do</th>
                  <th className="px-3 py-2.5 font-semibold">Kích thước</th>
                  <th className="px-3 py-2.5 font-semibold">Tải trọng</th>
                  <th className="px-3 py-2.5 font-semibold">Pin và mô-men</th>
                  <th className="px-3 py-2.5 font-semibold">Vi xử lý</th>
                  <th className="px-4 py-2.5 font-semibold">Lưu ý chặn lỗi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {hardware_truth_table.map((row) => (
                  <tr key={row.model}>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold">
                      <div>{row.model}</div>
                      <div className="mt-0.5 text-[11px] font-normal opacity-75">{row.segment}</div>
                    </td>
                    <td className="num-tabular whitespace-nowrap px-3 py-3 font-semibold">{row.dof}</td>
                    <td className="num-tabular whitespace-nowrap px-3 py-3">
                      {row.height}, {row.weight}
                    </td>
                    <td className="num-tabular whitespace-nowrap px-3 py-3">
                      <div>{row.payload_rated}</div>
                      <div className="opacity-75">{row.payload_peak}</div>
                    </td>
                    <td className="px-3 py-3">
                      <div>{row.battery_swap}</div>
                      <div className="num-tabular opacity-75">{row.knee_torque}</div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-medium">{row.compute}</td>
                    <td className="max-w-[260px] px-4 py-3 opacity-85">{row.guardrail_note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Content>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="min-w-0">
          <Card.Header>
            <Card.Title className="text-lg font-semibold">
              Bằng chứng thực nghiệm Day 1 đến Day 6
            </Card.Title>
            <Card.Description>
              Nền tảng định lượng kế thừa trực tiếp vào phương án tiếp cận VinMotion.
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="divide-y divide-black/10 dark:divide-white/10">
              {lineageRows.map((item) => (
                <div key={item.day} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Chip size="sm" variant="soft" color="accent">
                        {item.day}
                      </Chip>
                      <span className="text-xs font-semibold">{item.topic}</span>
                    </div>
                    <span className="num-tabular text-xs font-medium opacity-80">{item.metric}</span>
                  </div>
                  <p className="m-0 mt-1.5 text-xs leading-relaxed opacity-80">{item.takeaway}</p>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>

        <Card className="min-w-0">
          <Card.Header>
            <Card.Title className="text-lg font-semibold">
              Bản đồ 5 nhóm ra quyết định
            </Card.Title>
            <Card.Description>
              Quyền phủ quyết, nỗi lo cốt lõi và điểm neo giá trị tương ứng.
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="divide-y divide-black/10 dark:divide-white/10">
              {stakeholders.map((stk) => (
                <div key={stk.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{stk.role}</span>
                    <Chip
                      size="sm"
                      variant="soft"
                      color={stk.veto_power === "Phủ quyết" ? "danger" : "warning"}
                    >
                      {stk.veto_power}
                    </Chip>
                  </div>
                  <p className="m-0 mt-1 text-xs leading-relaxed opacity-85">
                    <strong>Mục tiêu:</strong> {stk.goal}
                  </p>
                  <p className="m-0 mt-0.5 text-xs leading-relaxed opacity-75">
                    <strong>Điểm neo:</strong> {stk.dream_anchor}
                  </p>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}

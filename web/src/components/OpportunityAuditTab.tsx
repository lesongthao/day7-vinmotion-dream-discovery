/** Tab 2: 6 nút thắt sản xuất nội dung robotics và ma trận 6 cơ hội (lọc theo tầng ưu tiên). */

import { useState } from "react";
import { Button, Card, Chip } from "@heroui/react";
import { DAY7_REPORT, formatVnDecimal, formatVnInt } from "@/data";

type TierFilter = "all" | "top3" | "later";

export function OpportunityAuditTab() {
  const [filter, setFilter] = useState<TierFilter>("all");

  const filteredOpps = DAY7_REPORT.opportunities.filter((opp) => {
    if (filter === "top3") return opp.tier.startsWith("Mũi nhọn");
    if (filter === "later") return !opp.tier.startsWith("Mũi nhọn");
    return true;
  });

  const top3Sum = DAY7_REPORT.opportunities
    .filter((o) => o.tier.startsWith("Mũi nhọn"))
    .reduce((sum, o) => sum + o.monthly_credits, 0);

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div>
          <h2 className="m-0 text-lg font-semibold">6 nút thắt sáng tạo tại VinMotion</h2>
          <p className="m-0 mt-0.5 text-xs opacity-75">
            Gắn trực tiếp với dữ liệu kiểm chứng từ Day 1 đến Day 5.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DAY7_REPORT.bottlenecks.map((bn) => (
            <Card key={bn.id} className="min-w-0">
              <Card.Header className="flex items-start justify-between gap-2 pb-2">
                <span className="num-tabular text-xs font-semibold opacity-70">{bn.id}</span>
                <Chip
                  size="sm"
                  variant="soft"
                  color={
                    bn.severity === "Nghiêm trọng"
                      ? "danger"
                      : bn.severity === "Cao"
                        ? "warning"
                        : "default"
                  }
                >
                  {bn.severity}
                </Chip>
              </Card.Header>
              <Card.Content className="space-y-2 pt-0">
                <h3 className="m-0 text-sm font-semibold leading-snug">{bn.title}</h3>
                <p className="m-0 text-xs font-medium opacity-90">Tác động: {bn.current_cost}</p>
                <p className="m-0 text-xs leading-relaxed opacity-75">{bn.evidence_link}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <Card.Header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Card.Title className="text-lg font-semibold">
              Ma trận 6 cơ hội mở rộng giá trị
            </Card.Title>
            <Card.Description>
              Top 3 mũi nhọn đóng góp {formatVnInt(top3Sum)} credit/tháng ở quy mô 12 tháng.
            </Card.Description>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "Tất cả (6)" },
                { id: "top3", label: "Top 3 mũi nhọn" },
                { id: "later", label: "Giai đoạn sau (3)" },
              ] as const
            ).map((btn) => (
              <Button
                key={btn.id}
                size="sm"
                variant={filter === btn.id ? "primary" : "secondary"}
                onPress={() => setFilter(btn.id)}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </Card.Header>
        <Card.Content>
          <div className="overflow-x-auto rounded-lg border border-black/10 dark:border-white/10">
            <table className="min-w-[760px] w-full divide-y divide-black/10 text-left text-xs dark:divide-white/10">
              <thead className="bg-black/5 dark:bg-white/5">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Cơ hội</th>
                  <th className="px-3 py-2.5 font-semibold">Tầng ưu tiên</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Tác động</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Khả thi</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Khẩn cấp</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Điểm tổng</th>
                  <th className="px-4 py-2.5 font-semibold text-right">Tiềm năng/tháng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {filteredOpps.map((opp) => (
                  <tr key={opp.id}>
                    <td className="max-w-[300px] px-4 py-3">
                      <div className="font-semibold">{opp.title}</div>
                      <div className="mt-0.5 text-[11px] opacity-75">{opp.description}</div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <Chip
                        size="sm"
                        variant="soft"
                        color={opp.tier.startsWith("Mũi nhọn") ? "success" : "default"}
                      >
                        {opp.tier}
                      </Chip>
                    </td>
                    <td className="num-tabular px-3 py-3 text-right">{opp.impact}</td>
                    <td className="num-tabular px-3 py-3 text-right">{opp.feasibility}</td>
                    <td className="num-tabular px-3 py-3 text-right">{opp.urgency}</td>
                    <td className="num-tabular px-3 py-3 text-right font-bold">
                      {formatVnDecimal(opp.weighted_score, 1)}
                    </td>
                    <td className="num-tabular whitespace-nowrap px-4 py-3 text-right font-semibold">
                      {formatVnInt(opp.monthly_credits)} cr
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}

/** Tab 3: 10 câu hỏi khám phá khách hàng có lọc vai trò, lưu tiến độ và 5 rủi ro triển khai. */

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Button, Card, Chip } from "@heroui/react";
import { DAY7_REPORT } from "@/data";

const STORAGE_KEY = "day7_vinmotion_checked_questions";

export function DiscoveryGuideTab() {
  const [roleFilter, setRoleFilter] = useState("Tất cả");
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Bỏ qua khi trình duyệt chặn lưu cục bộ
    }
  }, [checkedIds]);

  const roles = ["Tất cả", ...Array.from(new Set(DAY7_REPORT.questions.map((q) => q.role)))];
  const visible = DAY7_REPORT.questions.filter(
    (q) => roleFilter === "Tất cả" || q.role === roleFilter,
  );

  const toggleQuestion = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
      <Card className="min-w-0">
        <Card.Header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <Card.Title className="text-lg font-semibold">
                10 câu hỏi khám phá buổi họp đầu
              </Card.Title>
              <Card.Description>
                Đã chuẩn bị {checkedIds.length}/{DAY7_REPORT.questions.length} câu hỏi (tự lưu cục bộ).
              </Card.Description>
            </div>
            <Chip size="sm" variant="soft" color={checkedIds.length === 10 ? "success" : "accent"}>
              {checkedIds.length}/10 sẵn sàng
            </Chip>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {roles.map((role) => (
              <Button
                key={role}
                size="sm"
                variant={roleFilter === role ? "primary" : "secondary"}
                onPress={() => setRoleFilter(role)}
              >
                {role}
              </Button>
            ))}
          </div>
        </Card.Header>
        <Card.Content className="space-y-2.5">
          {visible.map((q) => {
            const done = checkedIds.includes(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => toggleQuestion(q.id)}
                className="flex w-full items-start gap-3 rounded-xl border border-black/10 p-3 text-left transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006fee] dark:border-white/10 dark:hover:bg-white/5"
              >
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border ${
                    done
                      ? "border-[#006fee] bg-[#006fee] text-white"
                      : "border-black/25 dark:border-white/25"
                  }`}
                >
                  {done && <Check className="size-3.5" />}
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="flex flex-wrap items-center gap-2 text-[11px] opacity-75">
                    <span className="num-tabular font-bold">{q.id}</span>
                    <span>{q.role}</span>
                  </span>
                  <span className={`block text-xs leading-relaxed ${done ? "opacity-65 line-through" : ""}`}>
                    {q.question}
                  </span>
                </span>
              </button>
            );
          })}
        </Card.Content>
      </Card>

      <Card className="min-w-0">
        <Card.Header>
          <Card.Title className="text-lg font-semibold">
            5 rủi ro triển khai và biện pháp khóa
          </Card.Title>
          <Card.Description>
            Đối chiếu trực tiếp từ bài học thực nghiệm Day 1 đến Day 6.
          </Card.Description>
        </Card.Header>
        <Card.Content className="divide-y divide-black/10 dark:divide-white/10">
          {DAY7_REPORT.risks.map((risk) => (
            <div key={risk.id} className="space-y-1 py-3 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">
                  {risk.id}: {risk.title}
                </span>
                <Chip
                  size="sm"
                  variant="soft"
                  color={risk.level === "Cao" ? "danger" : "warning"}
                >
                  {risk.level}
                </Chip>
              </div>
              <p className="m-0 text-xs leading-relaxed opacity-80">{risk.mitigation}</p>
            </div>
          ))}
        </Card.Content>
      </Card>
    </div>
  );
}

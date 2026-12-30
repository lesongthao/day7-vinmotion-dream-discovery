/** Khung ứng dụng chính Day 7 (VinMotion Discovery) với 4 tab gọn và chế độ Sáng/Tối. */

import { useState } from "react";
import { Button, Card, Chip, Tabs } from "@heroui/react";
import { ClipboardList, Cpu, Moon, Sun, Target, Workflow } from "lucide-react";
import { DAY7_REPORT, formatVnInt, sourceModeLabel } from "./data";
import { ProfileEvidenceTab } from "./components/ProfileEvidenceTab";
import { OpportunityAuditTab } from "./components/OpportunityAuditTab";
import { DiscoveryGuideTab } from "./components/DiscoveryGuideTab";
import { WorkflowHandoffTab } from "./components/WorkflowHandoffTab";

export function App() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const kpis = [
    {
      label: "Quy mô mục tiêu 12 tháng",
      value: `${formatVnInt(DAY7_REPORT.kpis.top3_monthly_credits)} cr`,
      note: `Khởi điểm từ ${formatVnInt(DAY7_REPORT.kpis.entry_monthly_credits)} cr/tháng`,
    },
    {
      label: "Nút thắt sáng tạo",
      value: String(DAY7_REPORT.kpis.bottleneck_count),
      note: "Gắn chứng cứ thực nghiệm Day 1 đến Day 5",
    },
    {
      label: "Câu hỏi khám phá",
      value: `${DAY7_REPORT.kpis.question_count} câu`,
      note: `Đi kèm ${DAY7_REPORT.kpis.risk_count} rủi ro đã khóa biện pháp`,
    },
    {
      label: "Đồ thị kiểm toán mẫu",
      value: `${DAY7_REPORT.kpis.workflow_nodes} bước / ${DAY7_REPORT.kpis.workflow_edges} cạnh`,
      note: "Khóa thông số Motion 2 và MiniMotion",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[var(--background)]/95 backdrop-blur-sm dark:border-white/10">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#006fee] text-xs font-bold text-white">
              D7
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">
                Khám phá khách hàng VinMotion
              </div>
              <div className="hidden text-[11px] opacity-70 sm:block">
                Kiểm toán năng lực và kiến trúc giá trị Vita Dream
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Chip size="sm" variant="soft" color="accent" className="hidden sm:inline-flex">
              D1 Robotics
            </Chip>
            <Button
              size="sm"
              variant="secondary"
              isIconOnly
              aria-label={dark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
              onPress={toggleTheme}
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((item) => (
            <Card key={item.label} className="min-w-0">
              <Card.Content className="space-y-1 p-4">
                <div className="text-xs opacity-70">{item.label}</div>
                <div className="num-tabular text-xl font-bold">{item.value}</div>
                <div className="text-[11px] opacity-70">{item.note}</div>
              </Card.Content>
            </Card>
          ))}
        </section>

        <Tabs defaultSelectedKey="profile" className="w-full space-y-5">
          <Tabs.ListContainer className="overflow-x-auto">
            <Tabs.List aria-label="Các phần trình bày Day 7">
              <Tabs.Tab id="profile" className="shrink-0 whitespace-nowrap px-4">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="size-3.5" />
                  <span>Hồ sơ VinMotion</span>
                </span>
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="opportunities" className="shrink-0 whitespace-nowrap px-4">
                <span className="inline-flex items-center gap-1.5">
                  <Target className="size-3.5" />
                  <span>Kiểm toán và Cơ hội</span>
                </span>
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="discovery" className="shrink-0 whitespace-nowrap px-4">
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardList className="size-3.5" />
                  <span>Câu hỏi và Rủi ro</span>
                </span>
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="workflow" className="shrink-0 whitespace-nowrap px-4">
                <span className="inline-flex items-center gap-1.5">
                  <Workflow className="size-3.5" />
                  <span>Workflow và Bàn giao</span>
                </span>
                <Tabs.Indicator />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>

          <Tabs.Panel id="profile">
            <ProfileEvidenceTab />
          </Tabs.Panel>
          <Tabs.Panel id="opportunities">
            <OpportunityAuditTab />
          </Tabs.Panel>
          <Tabs.Panel id="discovery">
            <DiscoveryGuideTab />
          </Tabs.Panel>
          <Tabs.Panel id="workflow">
            <WorkflowHandoffTab />
          </Tabs.Panel>
        </Tabs>
      </main>

      <footer className="border-t border-black/10 py-4 text-xs opacity-75 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Day 7: Lê Sông Thao (AI Thực chiến VinUni và Vingroup Khóa 5)</span>
          <span>Nguồn: {sourceModeLabel(DAY7_REPORT.upstream_source_mode)}</span>
        </div>
      </footer>
    </div>
  );
}

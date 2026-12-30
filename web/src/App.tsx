import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  ClipboardCheck,
  Cpu,
  Globe,
  Microscope,
} from "lucide-react";
import { Tab1Anatomy } from "./components/tabs/Tab1Anatomy";
import { Tab2ForensicAudit } from "./components/tabs/Tab2ForensicAudit";
import { Tab3DreamAudit } from "./components/tabs/Tab3DreamAudit";
import { Tab4ValueArch } from "./components/tabs/Tab4ValueArch";
import { Tab5PlaybookHandoff } from "./components/tabs/Tab5PlaybookHandoff";
import { LightboxModal, type LightboxImageItem } from "./components/ui/LightboxModal";
import { HANDOFF_TO_DAY8 } from "./data/discoveryHandoff";
import { HERO_KPIS, type HeroKpi } from "./data/vinmotionAnatomy";

type TabKey = "tab1" | "tab2" | "tab3" | "tab4" | "tab5";

interface TabMeta {
  key: TabKey;
  shortTitle: string;
  subLabel: string;
  icon: typeof Cpu;
}

const TABS: TabMeta[] = [
  { key: "tab1", shortTitle: "1. Giải phẫu VinMotion", subLabel: "Cụm 3 công ty, Truth Table, 5 nhu cầu ẩn", icon: Cpu },
  { key: "tab2", shortTitle: "2. Kiểm toán vinmotion.net", subLabel: "8 ảnh thực địa, CES 6 ngày, 5 đối thủ", icon: Globe },
  { key: "tab3", shortTitle: "3. Kiểm toán Vita Dream", subLabel: "10 ảnh C0-D6, 19 kết nối, 9 lỗ hổng", icon: Microscope },
  { key: "tab4", shortTitle: "4. Kiến trúc giá trị", subLabel: "Thác 115k cr, ma trận 8 cơ hội, Top 3", icon: BarChart3 },
  { key: "tab5", shortTitle: "5. Kịch bản và Bàn giao", subLabel: "12 câu hỏi, 6 rủi ro, JSON sang Day 8", icon: ClipboardCheck },
];

const KPI_CLASS: Record<HeroKpi["tone"], string> = {
  red: "neo-box-red",
  main: "neo-box-main",
  green: "neo-box-green",
  yellow: "neo-box-yellow",
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("tab1");
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const baseUrl = import.meta.env.BASE_URL;

  const openLightbox = (items: LightboxImageItem[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  };

  return (
    <div className="min-h-screen text-black">
      <header className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="neo-tag bg-black text-white">Day 7 (Ngày 1/2 độc lập)</span>
                <span className="neo-tag bg-[#5294ff] text-black">
                  Khách hàng D1: VinMotion Product Marketing
                </span>
                <span className="neo-tag bg-[#facc00] text-black">
                  Lê Sông Thao (2A202603534)
                </span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
                Hồ sơ Khám phá VinMotion, Kiểm toán Thực địa và Kiến trúc Giá trị Vita Dream
              </h1>
              <p className="max-w-4xl text-sm font-medium text-slate-800">
                Chứng minh hiểu sâu khách hàng kể cả 5 nhu cầu chưa nói ra và mở khóa tiềm năng từ 0 cr lên 115.000 cr/tháng bằng bằng chứng thực địa ngày 30/12/2026.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={`${baseUrl}day7_discovery_dossier.json`}
                download="day7_discovery_dossier.json"
                className="neo-btn bg-white px-3.5 py-2 text-xs text-black sm:text-sm"
              >
                Tải hồ sơ JSON
              </a>
              <a
                href={HANDOFF_TO_DAY8.day8Url}
                target="_blank"
                rel="noreferrer"
                className="neo-btn bg-[#05e17a] px-3.5 py-2 text-xs text-black sm:text-sm"
              >
                <span>Sang sản phẩm Day 8 (GTM Kit)</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_KPIS.map((kpi) => (
              <div key={kpi.label} className={`${KPI_CLASS[kpi.tone]} p-3.5`}>
                <p
                  className={`text-xs font-bold ${
                    kpi.tone === "red" ? "text-white/95" : "text-black/80"
                  }`}
                >
                  {kpi.label}
                </p>
                <p
                  className={`kpi-num mt-1 text-xl font-extrabold sm:text-2xl ${
                    kpi.tone === "red" ? "text-white" : "text-black"
                  }`}
                >
                  {kpi.value}
                </p>
                <p
                  className={`mt-1.5 text-xs font-medium leading-snug ${
                    kpi.tone === "red" ? "text-white/95" : "text-black/90"
                  }`}
                >
                  {kpi.hint}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <nav
        aria-label="Điều hướng 5 phần hồ sơ Day 7"
        className="sticky top-0 z-30 border-b-2 border-black bg-[#eef4ff]/95 backdrop-blur-xs"
      >
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8 lg:py-3">
          <div
            role="tablist"
            aria-label="Danh sách 5 phần hồ sơ khám phá Day 7"
            className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`neo-btn shrink-0 flex-col items-start justify-start px-3 py-2 text-left ${
                    active ? "bg-black text-white" : "bg-white text-black"
                  }`}
                >
                  <div className="flex w-full items-center gap-1.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap text-xs font-extrabold sm:text-sm">
                      {tab.shortTitle}
                    </span>
                  </div>
                  <span
                    className={`mt-0.5 hidden text-xs font-medium lg:block ${
                      active ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    {tab.subLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeTab === "tab1" ? <Tab1Anatomy /> : null}
        {activeTab === "tab2" ? (
          <Tab2ForensicAudit baseUrl={baseUrl} onOpenLightbox={openLightbox} />
        ) : null}
        {activeTab === "tab3" ? (
          <Tab3DreamAudit baseUrl={baseUrl} onOpenLightbox={openLightbox} />
        ) : null}
        {activeTab === "tab4" ? <Tab4ValueArch /> : null}
        {activeTab === "tab5" ? <Tab5PlaybookHandoff baseUrl={baseUrl} /> : null}
      </main>

      <footer className="mt-10 border-t-2 border-black bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs font-semibold text-slate-800 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Hồ sơ Khám phá Day 7 (Độc lập) của Lê Sông Thao (2A202603534), đối chiếu thực địa vinmotion.net (30/12/2026) và kiểm toán sống Vita Dream (C0 đến Day 6).
          </p>
          <a
            href={HANDOFF_TO_DAY8.day8Url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-extrabold text-black underline underline-offset-4 hover:text-[#1d4ed8]"
          >
            <span>Liên kết sản phẩm Day 8 (GTM Kit)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}

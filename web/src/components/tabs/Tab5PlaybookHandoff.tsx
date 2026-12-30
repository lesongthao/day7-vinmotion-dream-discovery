import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckSquare,
  Download,
  FileJson,
  RotateCcw,
  ShieldCheck,
  Square,
} from "lucide-react";
import {
  DISCOVERY_QUESTIONS,
  HANDOFF_TO_DAY8,
  RISK_MITIGATION_MATRIX,
  type DiscoveryQuestion,
} from "../../data/discoveryHandoff";
import { SectionHeader } from "../ui/SectionHeader";

interface Tab5PlaybookHandoffProps {
  baseUrl: string;
}

type TrackFilter = "Tất cả" | DiscoveryQuestion["track"];

const CHECKLIST_STORAGE_KEY = "day7_vinmotion_discovery_checked_v1";
const DEFAULT_CHECKED_IDS = ["Q01", "Q05", "Q09"];
const VALID_QUESTION_IDS = new Set(DISCOVERY_QUESTIONS.map((q) => q.id));

function loadSavedCheckedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return DEFAULT_CHECKED_IDS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_CHECKED_IDS;
    return parsed.filter(
      (id): id is string => typeof id === "string" && VALID_QUESTION_IDS.has(id)
    );
  } catch {
    return DEFAULT_CHECKED_IDS;
  }
}

export function Tab5PlaybookHandoff({ baseUrl }: Tab5PlaybookHandoffProps) {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("Tất cả");
  const [checkedIds, setCheckedIds] = useState<string[]>(loadSavedCheckedIds);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Bỏ qua lỗi bộ nhớ cục bộ trong chế độ ẩn danh bị khóa ghi.
    }
  }, [checkedIds]);

  const visibleQuestions = useMemo(() => {
    if (trackFilter === "Tất cả") return DISCOVERY_QUESTIONS;
    return DISCOVERY_QUESTIONS.filter((q) => q.track === trackFilter);
  }, [trackFilter]);

  const toggleQuestion = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round((checkedIds.length / DISCOVERY_QUESTIONS.length) * 100);
  const trackOptions: TrackFilter[] = [
    "Tất cả",
    "Product Marketing",
    "Kỹ thuật R&D",
    "Kinh doanh và CES",
  ];

  return (
    <div className="space-y-8">
      <section>
        <SectionHeader
          indexLabel="5.1 Kịch bản phỏng vấn khám phá"
          title="Danh mục 12 câu hỏi thực chiến cho buổi gặp sáng thứ Năm"
          subtitle="Tích chọn từng câu hỏi đã kiểm chứng trong buổi họp để theo dõi tiến độ khóa phạm vi Pilot 30 ngày."
          badgeText={`Đã kiểm chứng ${checkedIds.length} / ${DISCOVERY_QUESTIONS.length} (${progressPct}%)`}
          badgeTone="green"
          rightSlot={
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="neo-btn bg-white px-3 py-1.5 text-xs text-black"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại danh sách
            </button>
          }
        />

        <div className="neo-box mb-4 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {trackOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={trackFilter === opt}
                  onClick={() => setTrackFilter(opt)}
                  className={`neo-btn px-3 py-1.5 text-xs ${
                    trackFilter === opt ? "bg-black text-white" : "bg-white text-black"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="kpi-num text-xs font-extrabold text-black">
              Tiến độ khóa nhu cầu: {progressPct}%
            </div>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden border-2 border-black bg-[#eef4ff]">
            <div
              className="h-full bg-[#05e17a] transition-[width] duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {visibleQuestions.map((q) => {
            const isChecked = checkedIds.includes(q.id);
            return (
              <article
                key={q.id}
                className={`p-4 ${isChecked ? "neo-box bg-[#eef4ff]" : "neo-box bg-white"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleQuestion(q.id)}
                    aria-pressed={isChecked}
                    className="flex flex-1 items-start gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-black"
                  >
                    {isChecked ? (
                      <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-black" />
                    )}
                    <span className="text-sm font-extrabold text-black">
                      {q.id}: {q.question}
                    </span>
                  </button>
                  <span className="neo-tag bg-white text-black">{q.track}</span>
                </div>

                <div className="mt-3 space-y-1.5 pl-7 text-xs">
                  <p className="font-semibold text-slate-800">
                    Mục tiêu ngầm: {q.hiddenIntent}
                  </p>
                  <p className="font-bold text-black">
                    Tín hiệu nhận diện: {q.expectedSignal}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="5.2 Quản trị rủi ro triển khai"
          title="Ma trận 6 rủi ro cốt lõi và phương án phòng ngừa tức thì"
          subtitle="Chủ động nhận diện từ rào cản phủ quyết của R&D tới giới hạn kỹ thuật của Vita Dream trước khi bước vào vòng thương thảo."
          badgeText="6 chốt chặn an toàn"
          badgeTone="yellow"
        />

        <div className="neo-box overflow-x-auto">
          <table className="neo-table">
            <thead>
              <tr>
                <th>Mã và Rủi ro</th>
                <th>Mức độ</th>
                <th>Tín hiệu cảnh báo sớm</th>
                <th>Biện pháp giảm thiểu bắt buộc</th>
              </tr>
            </thead>
            <tbody>
              {RISK_MITIGATION_MATRIX.map((item) => (
                <tr key={item.id} className="bg-white">
                  <td>
                    <span className="neo-tag bg-black text-white">{item.id}</span>
                    <p className="mt-1.5 font-extrabold text-black">{item.risk}</p>
                  </td>
                  <td>
                    <span
                      className={`neo-tag ${
                        item.impact === "Nghiêm trọng"
                          ? "bg-[#ff4d50] text-white"
                          : "bg-[#facc00] text-black"
                      }`}
                    >
                      {item.impact}
                    </span>
                    <p className="mt-1 text-xs font-bold text-slate-700">
                      Xác suất: {item.likelihood}
                    </p>
                  </td>
                  <td className="text-slate-800">{item.earlyWarning}</td>
                  <td className="font-semibold text-black">{item.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="neo-box flex flex-col p-5">
          <div className="flex items-center gap-2">
            <FileJson className="h-5 w-5 text-black" />
            <span className="neo-tag bg-[#facc00] text-black">Tệp dữ liệu cấu trúc</span>
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-black">
            Tải hồ sơ khám phá Day 7 (JSON chuẩn hóa)
          </h3>
          <p className="mt-2 text-sm font-medium text-slate-800">
            Xuất trọn bộ dữ liệu đã xác minh (Cụm 3 công ty Vingroup, bảng sự thật phần cứng Motion 2 và MiniMotion, 5 bài báo IEEE, đơn giá sống Vita Dream và thác nước 115.000 cr/tháng) để nạp thẳng cho bộ công cụ Day 8.
          </p>
          <div className="mt-auto pt-4">
            <a
              href={`${baseUrl}day7_discovery_dossier.json`}
              download="day7_discovery_dossier.json"
              className="neo-btn bg-[#5294ff] px-4 py-2.5 text-sm text-black"
            >
              <Download className="h-4 w-4" />
              Tải day7_discovery_dossier.json
            </a>
          </div>
        </article>

        <article className="neo-box-green flex flex-col p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-black" />
            <span className="neo-tag bg-black text-white">Cầu nối bàn giao sang Day 8</span>
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-black">
            Chuyển tiếp sang Bộ công cụ GTM và Chốt Pilot (Day 8)
          </h3>
          <p className="mt-2 text-sm font-semibold text-black">{HANDOFF_TO_DAY8.summary}</p>
          <ul className="mt-3 space-y-1.5 text-xs font-bold text-black">
            {HANDOFF_TO_DAY8.artifactsTransferred.map((line) => (
              <li key={line}>- {line}</li>
            ))}
          </ul>
          <div className="mt-auto pt-4">
            <a
              href={HANDOFF_TO_DAY8.day8Url}
              target="_blank"
              rel="noreferrer"
              className="neo-btn bg-black px-4 py-2.5 text-sm text-white"
            >
              <span>Mở sản phẩm Day 8 (GTM Kit độc lập)</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </article>
      </section>
    </div>
  );
}

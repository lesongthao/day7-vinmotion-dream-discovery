import { useMemo, useState } from "react";
import { CalendarClock, Expand, Globe, Layers, Timer } from "lucide-react";
import {
  BOTTLENECK_PIPELINE,
  CES_COUNTDOWN,
  COMPETITOR_BENCHMARK,
  VINMOTION_AUDIT_SHOTS,
  type AuditScreenshot,
} from "../../data/forensicAudit";
import type { LightboxImageItem } from "../ui/LightboxModal";
import { SectionHeader } from "../ui/SectionHeader";

interface Tab2ForensicAuditProps {
  baseUrl: string;
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

type SeverityFilter = "Tất cả" | AuditScreenshot["severity"];

function getSeverityStyle(severity: AuditScreenshot["severity"]): string {
  if (severity === "Nghiêm trọng") return "bg-[#ff4d50] text-white";
  if (severity === "Cơ hội gấp") return "bg-[#05e17a] text-black";
  return "bg-[#facc00] text-black";
}

export function Tab2ForensicAudit({
  baseUrl,
  onOpenLightbox,
}: Tab2ForensicAuditProps) {
  const [filter, setFilter] = useState<SeverityFilter>("Tất cả");

  const filteredShots = useMemo(() => {
    if (filter === "Tất cả") return VINMOTION_AUDIT_SHOTS;
    return VINMOTION_AUDIT_SHOTS.filter((item) => item.severity === filter);
  }, [filter]);

  const lightboxItems: LightboxImageItem[] = useMemo(
    () =>
      filteredShots.map((shot) => ({
        id: shot.id,
        src: `${baseUrl}vinmotion_audit/${shot.file}`,
        title: `${shot.id}: ${shot.title}`,
        caption: `${shot.observedFact} Hệ quả: ${shot.businessImpact}`,
        meta: `Kiểm toán thực địa 30/12/2026 | ${shot.route}`,
      })),
    [baseUrl, filteredShots]
  );

  const filterOptions: SeverityFilter[] = ["Tất cả", "Nghiêm trọng", "Cao", "Cơ hội gấp"];

  return (
    <div className="space-y-8">
      <section className="neo-box-red p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="neo-tag bg-black text-white">Cảnh báo hạn chót thực tế</span>
              <span className="neo-tag bg-[#facc00] text-black">
                Công bố ngày {CES_COUNTDOWN.announcedDate}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              CES 2027 tại {CES_COUNTDOWN.venue} ({CES_COUNTDOWN.partner}) chỉ còn {CES_COUNTDOWN.daysRemaining} ngày
            </h2>
            <p className="text-sm font-medium text-white/95">{CES_COUNTDOWN.urgentGap}</p>
          </div>
          <div className="neo-box shrink-0 bg-white px-4 py-3 text-center text-black">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700">
              <CalendarClock className="h-4 w-4" />
              <span>{CES_COUNTDOWN.eventDates}</span>
            </div>
            <p className="kpi-num mt-1 text-2xl font-extrabold text-black">6 ngày</p>
            <p className="text-xs font-bold text-slate-700">Từ sáng thứ Năm tới khai mạc</p>
          </div>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="2.1 Kiểm toán thực địa vinmotion.net"
          title="8 ảnh chụp bằng chứng trực tiếp ngày 30/12/2026"
          subtitle="Bấm vào bất kỳ ảnh chụp màn hình nào để phóng to toàn màn hình (hỗ trợ phím mũi tên và Esc)."
          badgeText="8 ảnh thật 100%"
          badgeTone="main"
          rightSlot={
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((opt) => {
                const count =
                  opt === "Tất cả"
                    ? VINMOTION_AUDIT_SHOTS.length
                    : VINMOTION_AUDIT_SHOTS.filter((item) => item.severity === opt).length;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={filter === opt}
                    onClick={() => setFilter(opt)}
                    className={`neo-btn px-3 py-1.5 text-xs ${
                      filter === opt ? "bg-black text-white" : "bg-white text-black"
                    }`}
                  >
                    {opt} ({count})
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredShots.map((shot, idx) => (
            <article key={shot.id} className="neo-box flex flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-[#eef4ff] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-black" />
                  <span className="truncate text-xs font-bold text-slate-800">{shot.route}</span>
                </div>
                <span className={`neo-tag ${getSeverityStyle(shot.severity)}`}>
                  {shot.severity}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(lightboxItems, idx)}
                className="group relative block w-full overflow-hidden border-b-2 border-black bg-[#0b1220] text-left focus-visible:outline-2 focus-visible:outline-black"
                aria-label={`Phóng to bằng chứng ${shot.id}: ${shot.title}`}
              >
                <img
                  src={`${baseUrl}vinmotion_audit/${shot.file}`}
                  alt={shot.title}
                  className="aspect-video w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="neo-tag absolute right-2.5 bottom-2.5 bg-white text-black">
                  <Expand className="h-3.5 w-3.5" />
                  Phóng to
                </span>
              </button>

              <div className="flex flex-1 flex-col gap-2.5 p-4">
                <h3 className="text-base font-extrabold text-black">
                  {shot.id}: {shot.title}
                </h3>
                <p className="text-sm font-medium text-slate-800">{shot.observedFact}</p>
                <p className="text-sm font-semibold text-black">
                  Tác động kinh doanh: {shot.businessImpact}
                </p>
                <div className="mt-auto border-t-2 border-black/15 pt-2.5 text-xs font-bold text-slate-900">
                  Hướng xử lý bằng Dream: {shot.dreamFix}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="2.2 Đối sánh cạnh tranh 2026"
          title="Vị thế VinMotion so với 4 đối thủ robot hình người toàn cầu"
          subtitle="VinMotion mạnh về tốc độ phần cứng và minh bạch teleop, nhưng đang thua xa về độ trưởng thành của bộ tài sản thương mại B2B."
          badgeText="5 hãng đối chiếu"
          badgeTone="yellow"
        />

        <div className="neo-box overflow-x-auto">
          <table className="neo-table">
            <thead>
              <tr>
                <th>Doanh nghiệp và Sản phẩm</th>
                <th>Bằng chứng triển khai 2026</th>
                <th>Điểm mạnh tiếp thị</th>
                <th>Điểm yếu đối thủ</th>
                <th>Khoảng trống hoặc lợi thế của VinMotion</th>
              </tr>
            </thead>
            <tbody>
              {COMPETITOR_BENCHMARK.map((row) => {
                const isVm = row.company.startsWith("VinMotion");
                return (
                  <tr key={row.company} className={isVm ? "bg-[#eef4ff]" : "bg-white"}>
                    <td>
                      <p className="font-extrabold text-black">{row.company}</p>
                      <p className="text-xs font-semibold text-slate-700">{row.flagship}</p>
                    </td>
                    <td className="font-medium text-slate-900">{row.proofOfDeployment}</td>
                    <td>{row.marketingStrength}</td>
                    <td>{row.vulnerability}</td>
                    <td className="font-bold text-black">{row.vinmotionGapOrEdge}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="2.3 Bản đồ nút thắt hiện trạng"
          title="Từ chu kỳ sản xuất thủ công 14 đến 28 ngày xuống 2 ngày trên Dream"
          subtitle="Chi phí cơ hội lớn nhất không nằm ở giá render ảnh mà nằm ở thời gian chờ chở robot 63 kg và tắc nghẽn phê duyệt R&D."
          badgeText="Giảm 78,0% chu kỳ"
          badgeTone="green"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {BOTTLENECK_PIPELINE.map((step) => (
            <article key={step.phase} className="neo-box p-4">
              <h3 className="text-base font-extrabold text-black">{step.phase}</h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="neo-box-flat bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#b91c1c]">
                    <Timer className="h-3.5 w-3.5" />
                    <span>Hiện trạng: {step.asIsDays}</span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-800">
                    {step.asIsReality}
                  </p>
                </div>
                <div className="neo-box-flat bg-[#eef4ff] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#065f46]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Trên Dream: {step.dreamTime}</span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-black">
                    {step.dreamMechanism}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

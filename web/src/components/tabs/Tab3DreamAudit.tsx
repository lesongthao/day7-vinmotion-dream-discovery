import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Expand, Plug, Wrench } from "lucide-react";
import {
  CAPABILITY_FIT_MATRIX,
  DREAM_CONNECTORS_19,
  DREAM_EVIDENCE_SHOTS,
  MEASURED_UNIT_COSTS,
  REAL_PRODUCT_GAPS,
  type DreamCapabilityFit,
  type DreamShotGroup,
} from "../../data/dreamAudit";
import type { LightboxImageItem } from "../ui/LightboxModal";
import { SectionHeader } from "../ui/SectionHeader";

interface Tab3DreamAuditProps {
  baseUrl: string;
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

type GroupFilter = "Tất cả" | DreamShotGroup;

const GROUP_FILTERS: GroupFilter[] = [
  "Tất cả",
  "Kiến trúc và Sandbox",
  "Thực nghiệm P1 đến P5",
  "An toàn và Phê duyệt",
];

function getFitTone(fit: DreamCapabilityFit["vinmotionFit"]): string {
  if (fit === "Khớp cao") return "bg-[#05e17a] text-black";
  if (fit === "Khớp có điều kiện") return "bg-[#facc00] text-black";
  return "bg-[#ff4d50] text-white";
}

export function Tab3DreamAudit({ baseUrl, onOpenLightbox }: Tab3DreamAuditProps) {
  const [selectedGroup, setSelectedGroup] = useState<GroupFilter>("Tất cả");

  const visibleShots = useMemo(() => {
    if (selectedGroup === "Tất cả") return DREAM_EVIDENCE_SHOTS;
    return DREAM_EVIDENCE_SHOTS.filter((item) => item.group === selectedGroup);
  }, [selectedGroup]);

  const lightboxItems: LightboxImageItem[] = useMemo(
    () =>
      visibleShots.map((shot) => ({
        id: shot.id,
        src: `${baseUrl}dream_audit/${shot.file}`,
        title: `${shot.id}: ${shot.title}`,
        caption: `${shot.finding} Ý nghĩa với VinMotion: ${shot.vinmotionRelevance}`,
        meta: `Kiểm toán sống dream.vita.day | ${shot.tag} | Chi phí đo: ${shot.measuredCost}`,
      })),
    [baseUrl, visibleShots]
  );

  return (
    <div className="space-y-8">
      <section>
        <SectionHeader
          indexLabel="3.1 Bằng chứng kiểm toán sống"
          title="10 ảnh chụp thực nghiệm trực tiếp trên Vita Dream (C0 đến Day 6)"
          subtitle="Mọi kết luận về năng lực, phụ phí ẩn và giới hạn hệ thống đều xuất phát từ thực nghiệm có đối soát credit trên dream.vita.day."
          badgeText="10 bằng chứng xác thực"
          badgeTone="main"
          rightSlot={
            <div className="flex flex-wrap gap-2">
              {GROUP_FILTERS.map((group) => {
                const count =
                  group === "Tất cả"
                    ? DREAM_EVIDENCE_SHOTS.length
                    : DREAM_EVIDENCE_SHOTS.filter((item) => item.group === group).length;
                return (
                  <button
                    key={group}
                    type="button"
                    aria-pressed={selectedGroup === group}
                    onClick={() => setSelectedGroup(group)}
                    className={`neo-btn px-3 py-1.5 text-xs ${
                      selectedGroup === group ? "bg-black text-white" : "bg-white text-black"
                    }`}
                  >
                    {group} ({count})
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleShots.map((shot, idx) => (
            <article key={shot.id} className="neo-box flex flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-[#eef4ff] px-3.5 py-2">
                <span className="text-xs font-extrabold text-black">
                  {shot.id}: {shot.tag}
                </span>
                <span className="neo-tag kpi-num bg-white text-black">{shot.measuredCost}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(lightboxItems, idx)}
                className="group relative block w-full overflow-hidden border-b-2 border-black bg-[#0b1220] text-left focus-visible:outline-2 focus-visible:outline-black"
                aria-label={`Phóng to bằng chứng Dream ${shot.id}`}
              >
                <img
                  src={`${baseUrl}dream_audit/${shot.file}`}
                  alt={shot.title}
                  className="aspect-video w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="neo-tag absolute right-2.5 bottom-2.5 bg-[#facc00] text-black">
                  <Expand className="h-3.5 w-3.5" />
                  Xem rõ
                </span>
              </button>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="text-sm font-extrabold text-black sm:text-base">{shot.title}</h3>
                <p className="text-sm font-medium text-slate-800">{shot.finding}</p>
                <p className="mt-auto border-t-2 border-black/15 pt-2 text-xs font-bold text-black">
                  Ứng dụng cho VinMotion: {shot.vinmotionRelevance}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="3.2 Năng lực thực và độ khớp VinMotion"
          title="Kiểm kê bề mặt sản phẩm và 19 kết nối thật của Vita Dream"
          subtitle="Nói thẳng những gì nền tảng làm tốt và những gì còn thiếu để thiết kế giải pháp thực chiến không bị gãy khi triển khai."
          badgeText="69 model / 11 node / 19 kết nối"
          badgeTone="green"
        />

        <div className="neo-box overflow-x-auto">
          <table className="neo-table">
            <thead>
              <tr>
                <th>Bề mặt Vita Dream</th>
                <th>Thực tế đã xác minh</th>
                <th>Mức độ khớp</th>
                <th>Ý nghĩa với bài toán VinMotion</th>
              </tr>
            </thead>
            <tbody>
              {CAPABILITY_FIT_MATRIX.map((row) => (
                <tr key={row.surface} className="bg-white">
                  <td className="font-extrabold text-black">{row.surface}</td>
                  <td className="text-slate-800">{row.verifiedReality}</td>
                  <td>
                    <span className={`neo-tag ${getFitTone(row.vinmotionFit)}`}>
                      {row.vinmotionFit}
                    </span>
                  </td>
                  <td className="font-medium text-black">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="neo-box mt-4 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Plug className="h-4 w-4 text-black" />
              <h3 className="text-sm font-extrabold text-black">
                Danh sách đầy đủ 19 kết nối thật trên /connectors
              </h3>
            </div>
            <span className="neo-tag bg-[#ff4d50] text-white">
              Không có LinkedIn và YouTube gốc
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {DREAM_CONNECTORS_19.map((conn) => {
              const isBridge = conn === "Zernio" || conn === "Google Drive" || conn === "Canva";
              return (
                <span
                  key={conn}
                  className={`neo-tag ${
                    isBridge ? "bg-[#05e17a] text-black" : "bg-[#eef4ff] text-black"
                  }`}
                >
                  {conn}
                </span>
              );
            })}
          </div>

          <p className="mt-3 text-xs font-bold text-slate-900">
            Lối vòng bắt buộc cho kênh B2B của VinMotion: Xuất gói thành phẩm chuẩn khung hình sang Google Drive và Canva, kết hợp Zernio làm trạm trung chuyển lên lịch phân phối cho LinkedIn và YouTube.
          </p>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="3.3 Kinh tế học đơn vị thực đo"
          title="Giá niêm yết so với chi phí sống và phụ phí ẩn (C0 đến Day 2)"
          subtitle="Nếu chỉ lập dự toán theo giá hiển thị trên UI, khách hàng sẽ đội chi phí từ +21,0% tới 35,8 lần ngay trong tuần đầu sử dụng."
          badgeText="Đối soát từ vita_run_log.json và P1 đến P5"
          badgeTone="yellow"
        />

        <div className="neo-box overflow-x-auto">
          <table className="neo-table">
            <thead>
              <tr>
                <th>Nhóm tác vụ</th>
                <th>Model thực đo</th>
                <th>Giá thô trên UI</th>
                <th>Chi phí thực thu khi chạy</th>
                <th>Độ lệch phụ phí</th>
                <th>Nguyên nhân và Cơ chế khóa trần</th>
              </tr>
            </thead>
            <tbody>
              {MEASURED_UNIT_COSTS.map((row) => (
                <tr key={row.model} className="bg-white">
                  <td className="font-bold text-black">{row.modality}</td>
                  <td className="font-extrabold text-black">{row.model}</td>
                  <td className="kpi-num">{row.quotedCost}</td>
                  <td className="kpi-num font-extrabold text-black">{row.observedLiveCost}</td>
                  <td>
                    <span className="neo-tag bg-[#facc00] text-black">{row.overheadDelta}</span>
                  </td>
                  <td className="text-slate-800">{row.rootCauseAndGuard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="3.4 Lỗ hổng thật và giải pháp đi vòng"
          title="9 giới hạn sản phẩm đã xác minh và cách xử lý tức thì"
          subtitle="Đưa toàn bộ giới hạn này vào kiến trúc Workflow trước buổi gặp sáng thứ Năm giúp tránh 100% sự cố sập run hoặc mất kiểm soát chi phí."
          badgeText="9 điểm nghẽn kỹ thuật"
          badgeTone="red"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REAL_PRODUCT_GAPS.map((item) => (
            <article key={item.id} className="neo-box flex flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="neo-tag bg-black text-white">{item.id}</span>
                <AlertCircle className="h-4 w-4 text-[#ff4d50]" />
              </div>
              <h3 className="mt-2 text-sm font-extrabold text-black">{item.gap}</h3>
              <p className="mt-1.5 text-xs font-medium text-slate-700">
                Bằng chứng: {item.verifiedEvidence}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-900">
                Rủi ro VinMotion: {item.riskToVinMotion}
              </p>
              <div className="mt-auto border-t-2 border-black/15 pt-2.5 text-xs font-bold text-[#065f46]">
                <div className="flex items-start gap-1.5">
                  <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>Lối vòng ngay: {item.immediateWorkaround}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="neo-box-green mt-4 flex items-start gap-3 p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-black" />
          <p className="text-sm font-bold text-black">
            Kết luận kiểm toán Vita Dream: Nền tảng hoàn toàn đủ mạnh cho bài toán Product Marketing công nghệ sâu của VinMotion nếu và chỉ nếu đi kèm lớp bảo vệ 0 credit, tách nhánh foreach dưới 8.000 ký tự, ép chuỗi PASS cho node if và cấp tối thiểu 2 tài khoản duyệt độc lập.
          </p>
        </div>
      </section>
    </div>
  );
}

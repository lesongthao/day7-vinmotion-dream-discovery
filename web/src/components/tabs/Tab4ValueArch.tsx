import { useState } from "react";
import { Compass, Layers, Target, TrendingUp } from "lucide-react";
import {
  OPPORTUNITIES_8,
  TOP_3_WEDGES,
  VALUE_WATERFALL,
} from "../../data/valueOpportunities";
import { OpportunityScatterSvg } from "../charts/OpportunityScatterSvg";
import { ValueWaterfallSvg } from "../charts/ValueWaterfallSvg";
import { SectionHeader } from "../ui/SectionHeader";

function formatCr(value: number): string {
  return value.toLocaleString("vi-VN");
}

export function Tab4ValueArch() {
  const [selectedStageId, setSelectedStageId] = useState<string>("WF-1");
  const [selectedOppId, setSelectedOppId] = useState<string>("opp-1");

  const activeStage =
    VALUE_WATERFALL.find((s) => s.id === selectedStageId) ?? VALUE_WATERFALL[1];
  const activeOpp =
    OPPORTUNITIES_8.find((o) => o.id === selectedOppId) ?? OPPORTUNITIES_8[0];

  return (
    <div className="space-y-8">
      <section>
        <SectionHeader
          indexLabel="4.1 Thác nước giá trị 12 tháng"
          title="Lộ trình mở khóa từ 0 cr lên 28.000 cr Pilot và 115.000 cr/tháng"
          subtitle="Tăng trưởng usage bám sát 4 sóng nghiệp vụ thực tế của VinMotion thay vì ép chỉ tiêu tiêu thụ credit vô nghĩa."
          badgeText="Tiềm năng chưa khai thác"
          badgeTone="green"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="neo-box p-4 lg:col-span-2">
            <ValueWaterfallSvg
              stages={VALUE_WATERFALL}
              selectedId={selectedStageId}
              onSelect={setSelectedStageId}
            />
          </div>

          <aside className="neo-box-main flex flex-col p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="neo-tag bg-black text-white">{activeStage.timeline}</span>
              <TrendingUp className="h-5 w-5 text-black" />
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-black">{activeStage.label}</h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="neo-box-flat bg-white p-2.5">
                <p className="text-xs font-bold text-slate-700">Tăng thêm</p>
                <p className="kpi-num mt-0.5 text-base font-extrabold text-black">
                  +{formatCr(activeStage.deltaCredits)} cr
                </p>
              </div>
              <div className="neo-box-flat bg-white p-2.5">
                <p className="text-xs font-bold text-slate-700">Tổng mức tháng</p>
                <p className="kpi-num mt-0.5 text-base font-extrabold text-black">
                  {formatCr(activeStage.cumulativeCredits)} cr
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-black">
              {activeStage.description}
            </p>
            <p className="mt-auto border-t-2 border-black/25 pt-3 text-xs font-bold text-black">
              Toàn bộ dự toán đã tính theo đơn giá thực đo (Seedream ~420 cr, Veo 4s ~1.210 cr, TTS sạch ~13 cr) để bảo đảm tính khả thi tài chính.
            </p>
          </aside>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="4.2 Ma trận 8 cơ hội"
          title="Đồ thị Tác động thương mại và Tính khả thi trên Vita Dream"
          subtitle="Chọn bất kỳ mã cơ hội OPP-01 đến OPP-08 để kiểm tra chi tiết Job-to-be-Done, bề mặt Dream sử dụng và cơ cấu chi phí 2 lớp."
          badgeText="Tương tác 8 cơ hội"
          badgeTone="main"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="neo-box p-4 lg:col-span-7">
            <OpportunityScatterSvg
              items={OPPORTUNITIES_8}
              selectedId={selectedOppId}
              onSelect={setSelectedOppId}
            />
          </div>

          <aside className="neo-box flex flex-col p-4 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="neo-tag bg-black text-white">{activeOpp.code}</span>
              <span className="neo-tag bg-[#facc00] text-black">{activeOpp.wave}</span>
            </div>

            <h3 className="mt-2.5 text-base font-extrabold text-black">{activeOpp.name}</h3>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="neo-box-flat bg-[#eef4ff] p-2 text-center">
                <p className="text-xs font-bold text-slate-700">Tác động</p>
                <p className="kpi-num text-base font-extrabold text-black">{activeOpp.impact}/100</p>
              </div>
              <div className="neo-box-flat bg-[#eef4ff] p-2 text-center">
                <p className="text-xs font-bold text-slate-700">Khả thi</p>
                <p className="kpi-num text-base font-extrabold text-black">
                  {activeOpp.feasibility}/100
                </p>
              </div>
              <div className="neo-box-flat bg-[#05e17a] p-2 text-center">
                <p className="text-xs font-bold text-black">Ngân sách</p>
                <p className="kpi-num text-sm font-extrabold text-black">
                  {formatCr(activeOpp.monthlyCredits)} cr
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-2.5 text-sm">
              <div>
                <p className="text-xs font-extrabold text-slate-700">Công việc cần giải (Job-to-be-Done)</p>
                <p className="mt-0.5 font-medium text-black">{activeOpp.jobToBeDone}</p>
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-700">Cơ cấu chi phí 2 lớp</p>
                <p className="mt-0.5 text-xs font-bold text-[#065f46]">Lớp 0: {activeOpp.tier0Cost}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-900">
                  Lớp 1: {activeOpp.tier1Budget}
                </p>
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-700">Bề mặt Dream tham gia</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {activeOpp.dreamSurfaces.map((sf) => (
                    <span key={sf} className="neo-tag bg-white text-black">
                      {sf}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-auto border-t-2 border-black/15 pt-3 text-xs font-bold text-slate-900">
              Lý do xếp hạng: {activeOpp.rationale}
            </p>
          </aside>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="4.3 Ba mũi nhọn đột phá"
          title="Phân tích sâu Top 3 Wedge ưu tiên chuyển sang kịch bản Day 8"
          subtitle="Bộ 3 mũi nhọn tạo đủ cả sức bật chốt hợp đồng gấp (CES 6 ngày), giá trị doanh thu trực tiếp (7 ngành) và nhịp giữ chân hàng tuần (IEEE)."
          badgeText="Cốt lõi Expected Outcome #2"
          badgeTone="yellow"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TOP_3_WEDGES.map((wedge, idx) => (
            <article key={wedge.oppCode} className="neo-box flex flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`neo-tag ${
                    idx === 0
                      ? "bg-[#5294ff] text-black"
                      : idx === 1
                        ? "bg-[#ff4d50] text-white"
                        : "bg-[#05e17a] text-black"
                  }`}
                >
                  {wedge.rank}
                </span>
                <span className="neo-tag bg-white text-black">{wedge.oppCode}</span>
              </div>

              <h3 className="mt-2.5 text-base font-extrabold text-black">{wedge.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Target className="h-3.5 w-3.5 shrink-0" />
                <span>Người mua chính: {wedge.targetBuyer}</span>
              </p>

              <p className="mt-2.5 text-sm font-medium text-slate-900">{wedge.jobToBeDone}</p>

              <div className="neo-box-flat mt-3 bg-[#eef4ff] p-2.5 text-xs">
                <p className="flex items-center gap-1 font-extrabold text-black">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Kiến trúc trên Dream</span>
                </p>
                <p className="mt-1 font-medium text-slate-900">{wedge.architecture}</p>
              </div>

              <p className="mt-2.5 text-xs font-extrabold text-[#065f46]">
                Hiệu quả định lượng: {wedge.quantifiedGain}
              </p>

              <div className="mt-auto border-t-2 border-black/15 pt-2.5 text-xs font-bold text-black">
                <div className="flex items-start gap-1.5">
                  <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>Tại sao phải làm ngay: {wedge.whyNow}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

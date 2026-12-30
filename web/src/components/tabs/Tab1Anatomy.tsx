import { useState } from "react";
import { AlertTriangle, Award, Building2, Cpu, ShieldAlert, Users } from "lucide-react";
import {
  COMPANY_PROFILE,
  HARDWARE_TRUTH_TABLE,
  IEEE_PAPERS,
  STAKEHOLDER_MATRIX,
  UNSPOKEN_NEEDS,
  VINGROUP_CLUSTER,
  type HardwareProduct,
} from "../../data/vinmotionAnatomy";
import { SectionHeader } from "../ui/SectionHeader";

function getVetoClass(veto: string): string {
  if (veto === "Phủ quyết tuyệt đối") return "bg-[#ff4d50] text-white";
  if (veto === "Quyết định ngân sách") return "bg-[#facc00] text-black";
  if (veto === "Người dùng chính") return "bg-[#5294ff] text-black";
  return "bg-[#05e17a] text-black";
}

export function Tab1Anatomy() {
  const [selectedModel, setSelectedModel] = useState<HardwareProduct["id"]>("motion2");
  const activeProduct =
    HARDWARE_TRUTH_TABLE.find((item) => item.id === selectedModel) ?? HARDWARE_TRUTH_TABLE[0];

  return (
    <div className="space-y-8">
      <section>
        <SectionHeader
          indexLabel="1.1 Tổng quan doanh nghiệp"
          title="Giải phẫu VinMotion và Cụm Robotics 2.500 tỷ đồng của Vingroup"
          subtitle="Hiểu đúng cấu trúc vốn, ban lãnh đạo học thuật và áp lực thương mại nội bộ trước khi đề xuất bất kỳ giải pháp sáng tạo nào."
          badgeText="Xác minh 30/12/2026"
          badgeTone="main"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {COMPANY_PROFILE.map((item) => (
            <article key={item.label} className="neo-box p-4">
              <p className="text-xs font-bold text-slate-700">{item.label}</p>
              <h3 className="mt-1 text-base font-extrabold text-black">{item.value}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="neo-box mt-4 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-black" />
              <h3 className="text-base font-extrabold text-black">
                Kiến trúc Cụm 3 công ty Robotics Vingroup (khoảng 2.500 tỷ đồng / 95 triệu USD)
              </h3>
            </div>
            <span className="neo-tag bg-[#facc00] text-black">Động lực thương mại chéo</span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {VINGROUP_CLUSTER.map((comp) => (
              <div
                key={comp.name}
                className={`p-4 ${
                  comp.highlight ? "neo-box-main" : "neo-box-flat bg-[#eef4ff]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-extrabold text-black">{comp.name}</h4>
                  <span className="neo-tag bg-white text-black">{comp.founded}</span>
                </div>
                <p className="kpi-num mt-2 text-sm font-extrabold text-black">{comp.capital}</p>
                <p className="mt-2 text-sm font-medium text-black">{comp.focus}</p>
                <p className="mt-2 border-t-2 border-black/20 pt-2 text-xs font-bold text-black">
                  Bằng chứng: {comp.proofPoint}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-900">{comp.roleInCluster}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="1.2 Bảng sự thật phần cứng"
          title="Thông số kỹ thuật khóa cứng cho cổng tiền kiểm 0 credit"
          subtitle="Mọi ấn phẩm sinh trên Vita Dream phải đối chiếu tuyệt đối với bộ thông số gốc dưới đây để vượt qua quyền phủ quyết của kỹ sư R&D."
          badgeText="Truth Table xác thực"
          badgeTone="green"
          rightSlot={
            <div className="flex flex-wrap gap-2">
              {HARDWARE_TRUTH_TABLE.map((product) => {
                const active = product.id === selectedModel;
                return (
                  <button
                    key={product.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedModel(product.id)}
                    className={`neo-btn px-3.5 py-2 text-sm ${
                      active ? "bg-black text-white" : "bg-white text-black"
                    }`}
                  >
                    <Cpu className="h-4 w-4" />
                    {product.name}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="neo-box p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-black pb-3">
            <div>
              <h3 className="text-lg font-extrabold text-black">{activeProduct.name}</h3>
              <p className="text-sm font-bold text-slate-700">{activeProduct.subtitle}</p>
            </div>
            <span className="neo-tag bg-[#05e17a] text-black">{activeProduct.stage}</span>
          </div>

          <p className="mt-3 text-sm font-medium text-slate-800">{activeProduct.summary}</p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeProduct.keySpecs.map((spec) => (
              <div key={spec.label} className="neo-box-flat bg-[#eef4ff] p-3">
                <p className="text-xs font-bold text-slate-700">{spec.label}</p>
                <p className="kpi-num mt-1 text-sm font-extrabold text-black">{spec.value}</p>
              </div>
            ))}
          </div>

          <div className="neo-box-yellow mt-4 flex items-start gap-3 p-3.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-black" />
            <p className="text-sm font-bold text-black">{activeProduct.warningNote}</p>
          </div>

          {activeProduct.tierTable ? (
            <div className="mt-4 overflow-x-auto border-2 border-black">
              <table className="neo-table">
                <thead>
                  <tr>
                    <th>Hạng mục khác biệt</th>
                    <th>M2Basic</th>
                    <th>M2Advanced</th>
                    <th>M2Ultra</th>
                    <th>Quy tắc thông điệp bán hàng</th>
                  </tr>
                </thead>
                <tbody>
                  {activeProduct.tierTable.map((row) => (
                    <tr key={row.metric} className="bg-white">
                      <td className="font-bold text-black">{row.metric}</td>
                      <td>{row.basic}</td>
                      <td>{row.advanced}</td>
                      <td className="bg-[#eef4ff] font-bold text-black">{row.ultra}</td>
                      <td className="text-slate-800">{row.marketingRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="1.3 Uy tín học thuật IEEE 2026"
          title="5 bài báo được chấp nhận tại IEEE-RAS Humanoids 2026"
          subtitle="Phát hiện bài báo số 4 (SAVIOR) giải thích trực tiếp vì sao đội R&D VinMotion không bao giờ chấp nhận công cụ AI tạo video thiếu lớp kiểm chứng."
          badgeText="5 bài báo nguyên văn"
          badgeTone="yellow"
        />

        <div className="space-y-3">
          {IEEE_PAPERS.map((paper) => (
            <article
              key={paper.index}
              className={`p-4 ${paper.isSavior ? "neo-box-yellow" : "neo-box"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-black" />
                  <span className="text-xs font-extrabold text-black">
                    Bài #{paper.index} ({paper.session})
                  </span>
                </div>
                <span
                  className={`neo-tag ${
                    paper.isSavior ? "bg-black text-white" : "bg-[#eef4ff] text-black"
                  }`}
                >
                  {paper.code}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-extrabold text-black sm:text-base">
                {paper.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-slate-900">{paper.marketingAngle}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="1.4 Bản đồ quyền lực"
          title="Ma trận 5 bên liên quan (Quyền phủ quyết và Thước đo thắng)"
          subtitle="Muốn chốt Pilot cho nhóm D1 (Product Marketing), giải pháp phải đồng thời giải tỏa nỗi sợ của CSO/CTO và phục vụ KPI doanh thu của CRO."
          badgeText="5 nhóm ra quyết định"
          badgeTone="main"
        />

        <div className="neo-box overflow-x-auto">
          <table className="neo-table">
            <thead>
              <tr>
                <th>Vai trò và Nhân sự</th>
                <th>Quyền tác động</th>
                <th>Thước đo thành công</th>
                <th>Nỗi sợ cốt lõi</th>
                <th>Điểm chạm bằng Vita Dream</th>
              </tr>
            </thead>
            <tbody>
              {STAKEHOLDER_MATRIX.map((row) => (
                <tr key={row.role} className="bg-white">
                  <td>
                    <div className="flex items-center gap-1.5 font-extrabold text-black">
                      <Users className="h-4 w-4 shrink-0" />
                      <span>{row.role}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-slate-700">
                      {row.personOrUnit}
                    </p>
                  </td>
                  <td>
                    <span className={`neo-tag ${getVetoClass(row.vetoPower)}`}>
                      {row.vetoPower}
                    </span>
                  </td>
                  <td className="font-medium text-slate-900">{row.winMetric}</td>
                  <td className="text-slate-800">{row.coreFear}</td>
                  <td className="font-semibold text-black">{row.dreamHook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionHeader
          indexLabel="1.5 Nhu cầu chưa nói thành lời"
          title="5 nhu cầu ẩn sau đề bài Product Marketing"
          subtitle="Tổng hợp trực tiếp từ dữ liệu kiểm toán thực địa vinmotion.net, danh mục tuyển dụng 35 vị trí và hồ sơ học thuật tháng 12/2026."
          badgeText="Cốt lõi Expected Outcome #1"
          badgeTone="red"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {UNSPOKEN_NEEDS.map((need, idx) => (
            <article
              key={need.id}
              className={`neo-box p-4 ${idx === UNSPOKEN_NEEDS.length - 1 ? "lg:col-span-2" : ""}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="neo-tag bg-black text-white">{need.id}</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Bằng chứng thực địa
                </span>
              </div>
              <h3 className="mt-2 text-base font-extrabold text-black">{need.title}</h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
                <div className="neo-box-flat bg-[#eef4ff] p-2.5">
                  <p className="text-xs font-extrabold text-slate-700">Yêu cầu bề nổi</p>
                  <p className="mt-1 font-medium text-slate-900">{need.surfaceRequest}</p>
                </div>
                <div className="neo-box-flat bg-white p-2.5">
                  <p className="text-xs font-extrabold text-slate-700">Thực tế ẩn bên dưới</p>
                  <p className="mt-1 font-medium text-black">{need.hiddenReality}</p>
                </div>
              </div>
              <p className="mt-2.5 text-xs font-bold text-slate-800">
                Chứng cứ: {need.forensicProof}
              </p>
              <p className="mt-1 text-xs font-extrabold text-black">
                Hệ quả kinh doanh: {need.commercialStakes}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

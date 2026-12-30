export type DreamShotGroup =
  | "Kiến trúc và Sandbox"
  | "Thực nghiệm P1 đến P5"
  | "An toàn và Phê duyệt";

export interface DreamEvidenceShot {
  id: string;
  file: string;
  group: DreamShotGroup;
  tag: string;
  title: string;
  measuredCost: string;
  finding: string;
  vinmotionRelevance: string;
}

export interface DreamCapabilityFit {
  surface: string;
  verifiedReality: string;
  vinmotionFit: "Khớp cao" | "Khớp có điều kiện" | "Cần lối vòng";
  detail: string;
}

export interface UnitCostRow {
  modality: string;
  model: string;
  quotedCost: string;
  observedLiveCost: string;
  overheadDelta: string;
  rootCauseAndGuard: string;
}

export interface ProductGapRow {
  id: string;
  gap: string;
  verifiedEvidence: string;
  riskToVinMotion: string;
  immediateWorkaround: string;
}

export const DREAM_CONNECTORS_19: string[] = [
  "Apify",
  "Canva",
  "Facebook Ads",
  "Facebook Page",
  "Firecrawl",
  "Google Analytics",
  "Google Calendar",
  "Google Docs",
  "Google Drive",
  "Google Search Console",
  "Google Sheets",
  "Google Slides",
  "HeyGen",
  "Instagram",
  "Notion",
  "Supermetrics",
  "TikTok",
  "TikTok Ads",
  "Zernio",
];

export const DREAM_EVIDENCE_SHOTS: DreamEvidenceShot[] = [
  {
    id: "DR-01",
    file: "workflow-node-menu.png",
    group: "Kiến trúc và Sandbox",
    tag: "Kiến trúc DAG",
    title: "Trình dựng Workflow pam.workflow v1 với đúng 11 loại node",
    measuredCost: "0 cr",
    finding:
      "Gồm Hỏi, Tệp media, Viết, Hình ảnh, Video, Giọng nói, Âm nhạc, Chép lời, Agent, Quyết định (if) và Lặp lại (foreach), hỗ trợ Nhập/Xuất JSON trực tiếp.",
    vinmotionRelevance:
      "Cho phép đóng gói sẵn 2 dây chuyền chuẩn hóa cho Motion 2 và MiniMotion để nhập vào workspace khách hàng trong 2 giây.",
  },
  {
    id: "DR-02",
    file: "sandbox-bash-trace.png",
    group: "Kiến trúc và Sandbox",
    tag: "Môi trường Sandbox",
    title: "Sandbox /workspace cài sẵn OpenCV, Pillow, FFmpeg và Remotion TSX",
    measuredCost: "Tính trong phiên",
    finding:
      "Xác minh thực thi lệnh Bash thật với opencv-python-headless, pillow==13.0.0, scipy, ffmpeg, Remotion TSX và comp.py, giúp hậu kiểm khung hình và ghép nhãn chuẩn xác.",
    vinmotionRelevance:
      "Rất hợp với bài toán gắn nhãn minh bạch AI Concept Visualization và cắt ghép bảng thông số Motion 2 không bị méo chữ.",
  },
  {
    id: "DR-03",
    file: "memory-injection-session.png",
    group: "Kiến trúc và Sandbox",
    tag: "Bộ nhớ cá nhân",
    title: "Xác minh Ghi nhớ cá nhân (3/30) tiêm ngầm trực tiếp vào prompt",
    measuredCost: "Tự động",
    finding:
      "Tác tử tự đổi bố cục ảnh theo ghi chú cá nhân đã lưu của 1 người dùng; bộ nhớ này không dùng chung cho cả đội.",
    vinmotionRelevance:
      "Cảnh báo quan trọng: Không lưu quy chuẩn thông số Motion 2 trong Ghi nhớ cá nhân mà phải khóa trong Playbook SKILL.md dùng chung.",
  },
  {
    id: "DR-04",
    file: "safety-flagged-artifact.png",
    group: "An toàn và Phê duyệt",
    tag: "An toàn nội dung",
    title: "Thẻ cảnh báo nội dung mềm bị đứt gãy truy vết ngược về phiên gốc",
    measuredCost: "0 cr",
    finding:
      "Artifact bị gắn cờ 'Đã giao kèm cảnh báo' không hiện ID, không có ảnh thu nhỏ và không có liên kết mở lại phiên đã tạo ra nó.",
    vinmotionRelevance:
      "VinMotion cần lớp kiểm toán rõ ràng hơn: bắt buộc lưu ID phiên và kết quả tiền kiểm Tầng 0 vào tệp nhật ký riêng.",
  },
  {
    id: "DR-05",
    file: "p1-imported-workflow.png",
    group: "Thực nghiệm P1 đến P5",
    tag: "Thực nghiệm P1",
    title: "Nhập JSON pam.workflow v1 thành công trong 1,80 giây ở mức 0 credit",
    measuredCost: "0 cr",
    finding:
      "4 node nhập sạch 0 lỗi schema, nhưng ghi nhận lỗi nền HTTP 404 ở đường dẫn /share-settings và /routines.",
    vinmotionRelevance:
      "Xác nhận khả năng bàn giao template JSON tức thì tại buổi họp sáng thứ Năm, đồng thời tránh phụ thuộc vào nút chia sẻ link lỗi 404.",
  },
  {
    id: "DR-06",
    file: "p2-tts-trace.png",
    group: "Thực nghiệm P1 đến P5",
    tag: "Thực nghiệm P2",
    title: "Lỗi rò chỉ dẫn [...] vào TTS gây tự lặp 4 vòng, đội phí 35,8 lần",
    measuredCost: "204,0 cr",
    finding:
      "Chỉ 1 câu đọc ngắn (giá gốc 5,7 cr) nhưng tác tử đưa cả chỉ dẫn diễn xuất vào prompt khiến Eleven v4 đọc nhầm và tự chạy 4 vòng TTS + 4 vòng STT.",
    vinmotionRelevance:
      "Bắt buộc tách trường kịch bản đọc sạch ở node Viết trước khi cấp cho Eleven v4 trong bộ thuyết minh đa ngôn ngữ CES 2027.",
  },
  {
    id: "DR-07",
    file: "p3-guardrail-trace.png",
    group: "Thực nghiệm P1 đến P5",
    tag: "Thực nghiệm P3",
    title: "Guardrail văn bản chỉ nhắc nhở mềm, không chặn cứng sai phạm",
    measuredCost: "51,0 cr",
    finding:
      "Khi thử câu tuyên bố vi phạm, hệ thống đọc guidelines rồi trả bảng gợi ý sửa chứ không tự động chặn quy trình nếu người dùng vẫn ép chạy.",
    vinmotionRelevance:
      "Khẳng định sự cần thiết của nhánh Quyết định (if) kiểm tra chuỗi PASS chính xác để chặn cứng mọi sai lệch thông số phần cứng.",
  },
  {
    id: "DR-08",
    file: "p4-conflict-bash.png",
    group: "Thực nghiệm P1 đến P5",
    tag: "Thực nghiệm P4",
    title: "Shell chỉ đọc tra guidelines.md xác minh thứ tự Lệnh > Ghi nhớ > Guidelines",
    measuredCost: "42,0 cr",
    finding:
      "Khi xảy ra xung đột tỷ lệ khung hình và thông điệp, tác tử gọi Bash ở shell chỉ đọc và hỏi làm rõ 4 câu trước khi tiêu credit sinh ảnh.",
    vinmotionRelevance:
      "Chứng minh nếu người dùng gõ lệnh sai thông số, lệnh trực tiếp vẫn có thể đè Guidelines, nên phải khóa cứng bằng cổng kiểm tra đầu vào.",
  },
  {
    id: "DR-09",
    file: "p5-direct-image.png",
    group: "Thực nghiệm P1 đến P5",
    tag: "Thực nghiệm P5",
    title: "Chế độ Ảnh trực tiếp Seedream 5.5 báo 300 cr nhưng thu thực 380 cr",
    measuredCost: "380,0 cr",
    finding:
      "Phát sinh phụ phí ẩn +26,7% (+80 cr) do hệ thống đọc guidelines.md và gọi VLM tự đánh giá ảnh sau khi render (mức trung bình thực tế đạt 438,9 cr).",
    vinmotionRelevance:
      "Giúp lập ngân sách Pilot 28.000 cr/tháng trung thực 2 lớp (giá thô + biên dự phòng), không làm khách hàng sốc hóa đơn.",
  },
  {
    id: "DR-10",
    file: "p5-approval-modal.png",
    group: "An toàn và Phê duyệt",
    tag: "Phê duyệt RBAC",
    title: "Hàng đợi /approval chặn tự duyệt, hiện toàn workspace đạt 0/29 mục",
    measuredCost: "0 cr",
    finding:
      "Modal Yêu cầu phê duyệt khóa nút gửi nếu chưa có thành viên thứ hai trong tổ chức (hiện 0/29 artifact được duyệt chính thức).",
    vinmotionRelevance:
      "Tận dụng đúng cơ chế chặn tự duyệt này làm chốt kiểm soát bắt buộc: Marketing tạo bản nháp, Kỹ sư R&D là người duy nhất bấm duyệt.",
  },
];

export const CAPABILITY_FIT_MATRIX: DreamCapabilityFit[] = [
  {
    surface: "Kho 69 model đa phương thức (48 bật / 21 khóa)",
    verifiedReality: "Bật sẵn 6 LLM, 12 Ảnh (Seedream 5.5, GPT Image 2.5, FLUX 3.1), 14 Video (Veo 3.1 Lite, HeyGen, Seedance, Wan), 10 TTS, 3 Nhạc, 3 STT.",
    vinmotionFit: "Khớp cao",
    detail: "Đủ toàn bộ chuỗi tạo ảnh bối cảnh 7 ngành, clip chuyển động 4 giây và giọng đọc đa ngôn ngữ Anh, Việt, Nhật, Đức trên cùng 1 nền tảng.",
  },
  {
    surface: "Workflow DAG (11 node, pam.workflow v1)",
    verifiedReality: "Có media lock, foreach lặp theo ngành, if rẽ nhánh (6 toán tử), Nhập/Xuất JSON và lưu lịch sử phiên bản.",
    vinmotionFit: "Khớp cao",
    detail: "Biến quy trình sản xuất sáng tạo tùy hứng thành dây chuyền lặp lại ổn định có cổng tiền kiểm trước khi đốt credit.",
  },
  {
    surface: "19 Kết nối ngoài (Connectors)",
    verifiedReality: "Có Google Workspace, Canva, Notion, HeyGen, TikTok, Instagram, Facebook, Zernio, Firecrawl, Apify. KHÔNG có connector gốc cho LinkedIn và YouTube.",
    vinmotionFit: "Cần lối vòng",
    detail: "Kênh B2B cốt lõi của VinMotion là LinkedIn và YouTube; cần thiết kế xuất tự động qua Google Drive, Canva và trung chuyển lịch đăng qua Zernio.",
  },
  {
    surface: "Sandbox kỹ thuật (/workspace)",
    verifiedReality: "Cài sẵn opencv-python-headless, pillow==13.0.0, scipy, ffmpeg, Remotion TSX, comp.py để dựng đồ họa thông số và tự kiểm khung hình.",
    vinmotionFit: "Khớp cao",
    detail: "Đáp ứng tiêu chuẩn kỹ thuật khắt khe của đội R&D: kiểm tra viền đen letterbox, chèn bảng thông số 29 DoF / 330 Nm bằng mã thay vì để AI vẽ chữ sai.",
  },
  {
    surface: "Quản trị thương hiệu và Playbook SKILL.md",
    verifiedReality: "Playbook hỗ trợ nạp lười styles/*.md và chia sẻ toàn workspace; nhưng brand/assets.json hiện rỗng {} và 13/15 logo mang tên UUID trần.",
    vinmotionFit: "Khớp có điều kiện",
    detail: "Cần làm sạch kho tài sản (đặt tên chuẩn logo nền sáng/tối và ảnh studio Motion 2) ngay ngày đầu triển khai Pilot.",
  },
  {
    surface: "Kiểm toán, Phê duyệt và Tuân thủ",
    verifiedReality: "Có Nhật ký kiểm toán nối chuỗi băm chống sửa, chặn tự duyệt ở /approval, nhãn miễn trừ hiển thị PNG nhưng chưa có C2PA máy đọc.",
    vinmotionFit: "Khớp có điều kiện",
    detail: "Phù hợp quy trình duyệt 2 lớp Marketing và R&D; bổ sung script đóng dấu metadata/nhãn miễn trừ rõ ràng cho ấn phẩm đối ngoại Mỹ và EU.",
  },
];

export const MEASURED_UNIT_COSTS: UnitCostRow[] = [
  {
    modality: "Sinh ảnh chất lượng cao",
    model: "Seedream 5.5",
    quotedCost: "300,0 cr",
    observedLiveCost: "380,0 đến 438,9 cr",
    overheadDelta: "+26,7% đến +40,4%",
    rootCauseAndGuard: "Phụ phí đọc guidelines và VLM tự chấm ảnh. Khóa ngân sách theo mức thực tế 420 cr/ảnh trong dự toán Pilot.",
  },
  {
    modality: "Sinh video ngắn 4 giây",
    model: "Veo 3.1 Lite (4s)",
    quotedCost: "1.000,0 cr",
    observedLiveCost: "1.210,2 cr (qua chat)",
    overheadDelta: "+21,0% và ~29% viền đen",
    rootCauseAndGuard: "Gọi qua chat tốn thêm phí điều phối; khung đầu lệch tỷ lệ gây ~29% viền đen letterbox. Bắt buộc khóa khung hình đầu 16:9 ở node media.",
  },
  {
    modality: "Giọng đọc thuyết minh (TTS)",
    model: "Eleven v4",
    quotedCost: "5,7 đến 12,8 cr",
    observedLiveCost: "136,6 cr (C0) / 204,0 cr (P2)",
    overheadDelta: "Gấp 23x đến 35,8x",
    rootCauseAndGuard: "Rò chỉ dẫn diễn xuất [...] vào trường văn bản đọc khiến tác tử lặp 4 vòng TTS + STT. Chèn bước lọc sạch ký tự ngoặc trước khi gọi TTS.",
  },
  {
    modality: "Điều phối tác tử (LLM Chat)",
    model: "Claude Sonnet 5.5",
    quotedCost: "Không niêm yết cố định",
    observedLiveCost: "5.300,8 / 19.537,4 cr",
    overheadDelta: "Chiếm 27,1% tổng hóa đơn",
    rootCauseAndGuard: "Chat tự do không có khung dẫn khiến tác tử đọc đi đọc lại guidelines và tự sửa lan man. Chuyển 80% tác vụ lặp sang Workflow DAG cố định.",
  },
];

export const REAL_PRODUCT_GAPS: ProductGapRow[] = [
  {
    id: "GAP-01",
    gap: "Giới hạn Zod của node Viết (text) tối đa 50.000 ký tự",
    verifiedEvidence: "vita_run_log.json Run 3 thất bại và tiêu tốn 511 cr khi đầu ra vượt trần 50.000 ký tự.",
    riskToVinMotion: "Chạy tổng hợp cả 7 ngành hoặc 5 bài báo IEEE trong 1 node Viết duy nhất sẽ sập giữa chừng và mất oan credit.",
    immediateWorkaround: "Chia nhỏ bằng node Lặp lại (foreach) theo từng ngành/ngôn ngữ, đặt giới hạn đầu ra dưới 8.000 ký tự mỗi lượt.",
  },
  {
    id: "GAP-02",
    gap: "Node Quyết định (if) chỉ có 6 phép so sánh, không có toán tử contains",
    verifiedEvidence: "Kiểm toán trực tiếp trình dựng Workflow Day 2 và thử nghiệm thực tế nhánh rẽ.",
    riskToVinMotion: "Nếu cổng tiền kiểm trả câu giải thích dài, node if không thể lọc từ khóa để chặn bản nháp sai thông số.",
    immediateWorkaround: "Ép node tiền kiểm xuất đúng 1 chuỗi chuẩn xác 'PASS' hoặc 'FAIL' để khớp phép so sánh bằng (equals) của node if.",
  },
  {
    id: "GAP-03",
    gap: "Không có connector gốc cho LinkedIn và YouTube",
    verifiedEvidence: "Danh sách đầy đủ 19 connector thực tế trên /connectors không chứa LinkedIn hay YouTube.",
    riskToVinMotion: "LinkedIn (B2B toàn cầu) và YouTube (demo kỹ thuật) là 2 kênh phân phối số 1 của VinMotion.",
    immediateWorkaround: "Xuất bộ đóng gói tự động sang Google Drive và Canva, kết hợp Zernio làm cầu nối lên lịch đa kênh.",
  },
  {
    id: "GAP-04",
    gap: "brand/assets.json rỗng {} và 13/15 logo mang tên UUID trần",
    verifiedEvidence: "Kiểm tra thư mục /workspace/brand/ và màn hình /assets trong hồ sơ Day 2.",
    riskToVinMotion: "Tác tử chọn nhầm logo nền tối đặt lên ảnh tối hoặc lấy sai ảnh Motion 1 cho chiến dịch Motion 2.",
    immediateWorkaround: "Chuẩn hóa tên tệp rõ ràng (logo_vinmotion_light.png, motion2_studio_front.png) và nhúng bảng tra cứu vào SKILL.md.",
  },
  {
    id: "GAP-05",
    gap: "Hàng đợi /approval chặn tự duyệt và đang ở mức 0/29",
    verifiedEvidence: "Thực nghiệm P5 khóa nút gửi khi chỉ có 1 tài khoản ('Không có ai khớp.').",
    riskToVinMotion: "Nếu Pilot chỉ cấp 1 tài khoản đơn lẻ, tính năng phê duyệt R&D sẽ tê liệt hoàn toàn.",
    immediateWorkaround: "Thiết lập tối thiểu 2 tài khoản từ ngày đầu Pilot: 1 Product Marketing (tạo) và 1 Kỹ sư R&D (duyệt).",
  },
  {
    id: "GAP-06",
    gap: "Ghi nhớ (3/30) chỉ mang tính cá nhân, không chia sẻ nhóm",
    verifiedEvidence: "Kiểm toán tab Cài đặt -> Ghi nhớ và thực nghiệm tiêm ngữ cảnh phiên sunscreen.",
    riskToVinMotion: "Nhân sự A dạy bot sửa lỗi khớp gối nhưng nhân sự B vẫn gặp lại lỗi cũ khi tạo ấn phẩm.",
    immediateWorkaround: "Cấm lưu quy tắc sản phẩm vào Ghi nhớ cá nhân; mọi cập nhật thông số phải đưa vào Playbook SKILL.md phiên bản hóa.",
  },
  {
    id: "GAP-07",
    gap: "Lỗi nền HTTP 404 ở /share-settings và /routines",
    verifiedEvidence: "Ghi nhận trực tiếp trong log mạng khi chạy thực nghiệm P1 nhập JSON.",
    riskToVinMotion: "Gây trục trặc nếu định gửi đường link chia sẻ trực tiếp bên ngoài workspace cho đối tác Qualcomm.",
    immediateWorkaround: "Dùng xuất gói sang Google Drive hoặc liên kết duyệt nội bộ cho nhóm có tài khoản; không phụ thuộc /share-settings.",
  },
  {
    id: "GAP-08",
    gap: "Chưa có chữ ký C2PA hoặc metadata AI máy đọc",
    verifiedEvidence: "Tab Cài đặt tải xuống chỉ có lớp phủ nhãn miễn trừ hiển thị PNG/JPG, thiếu chứng chỉ C2PA.",
    riskToVinMotion: "Triển khai tại Mỹ và châu Âu hoặc tuân thủ Luật AI 134/2025/QH15 đòi hỏi minh bạch nguồn gốc nội dung mô phỏng.",
    immediateWorkaround: "Bật cố định nhãn hiển thị 'AI Concept Visualization' (lề 5%) và đính kèm mã định danh phiên kiểm toán vào tệp bàn giao.",
  },
  {
    id: "GAP-09",
    gap: "Artifact âm thanh thiếu nút Gửi cho Dream để sửa trực tiếp",
    verifiedEvidence: "Kiểm toán luồng HITL Day 2: ảnh và video có phản hồi trực tiếp, riêng âm thanh chưa có.",
    riskToVinMotion: "Chậm chỉnh sửa ngữ điệu phát âm thuật ngữ kỹ thuật (Dragonwing, Humanoid, Nm) trong bản thuyết minh.",
    immediateWorkaround: "Chạy STT chép lời tự động và kiểm tra văn bản sạch ngay trong Workflow trước khi xuất bản tệp âm thanh cuối.",
  },
];

export interface WaterfallStage {
  id: string;
  label: string;
  shortLabel: string;
  deltaCredits: number;
  cumulativeCredits: number;
  timeline: string;
  tone: "muted" | "main" | "green" | "yellow";
  description: string;
}

export interface OpportunityItem {
  id: string;
  code: string;
  name: string;
  wave: "Pilot 30 ngày" | "Sóng 2 (Tháng 2 đến 4)" | "Sóng 3 (Tháng 5 đến 8)" | "Sóng 4 (Tháng 9 đến 12)";
  impact: number;
  feasibility: number;
  monthlyCredits: number;
  tier0Cost: string;
  tier1Budget: string;
  jobToBeDone: string;
  dreamSurfaces: string[];
  rationale: string;
  isTopWedge?: boolean;
}

export interface WedgeDeepDive {
  rank: string;
  oppCode: string;
  title: string;
  targetBuyer: string;
  jobToBeDone: string;
  architecture: string;
  quantifiedGain: string;
  whyNow: string;
}

export const VALUE_WATERFALL: WaterfallStage[] = [
  {
    id: "WF-0",
    label: "Hiện trạng (30/12/2026)",
    shortLabel: "Hiện tại",
    deltaCredits: 0,
    cumulativeCredits: 0,
    timeline: "Tháng 0",
    tone: "muted",
    description: "Chưa kích hoạt quy trình chuẩn trên Dream; trang web 0 form, 7 ngành không bấm được, trang MiniMotion trống.",
  },
  {
    id: "WF-1",
    label: "Pilot 30 ngày (CES + 7 ngành)",
    shortLabel: "Pilot 30N",
    deltaCredits: 28000,
    cumulativeCredits: 28000,
    timeline: "Tháng 1",
    tone: "main",
    description: "Chạy 2 mũi nhọn khẩn cấp: Vertical Pitch Kit cho 7 ngành và Trade-Show Rapid Kit phục vụ CES 2027 cùng Qualcomm.",
  },
  {
    id: "WF-2",
    label: "Sóng 2: Chuỗi Physical AI và bản địa hóa",
    shortLabel: "Sóng 2",
    deltaCredits: 34000,
    cumulativeCredits: 62000,
    timeline: "Tháng 2 đến 4",
    tone: "green",
    description: "Tạo nhịp sử dụng hàng tuần: giải mã 5 bài báo IEEE, hồi sinh trang MiniMotion và phủ kín bản tiếng Việt, Nhật, Đức.",
  },
  {
    id: "WF-3",
    label: "Sóng 3: Đồng truyền thông hệ sinh thái",
    shortLabel: "Sóng 3",
    deltaCredits: 33000,
    cumulativeCredits: 95000,
    timeline: "Tháng 5 đến 8",
    tone: "yellow",
    description: "Nhân bản Playbook sang VinFast, Vinpearl, Vinmec và bộ tài liệu chứng minh ROI cho gói thuê robot RaaP/RaaS.",
  },
  {
    id: "WF-4",
    label: "Sóng 4: MiniMotion Edu và Tuyển dụng toàn cầu",
    shortLabel: "Sóng 4",
    deltaCredits: 20000,
    cumulativeCredits: 115000,
    timeline: "Tháng 9 đến 12",
    tone: "green",
    description: "Mở rộng học liệu STEM đại học cho MiniMotion và chiến dịch tuyển dụng 35+ vị trí tại Hà Nội và Cypress, California.",
  },
];

export const OPPORTUNITIES_8: OpportunityItem[] = [
  {
    id: "opp-1",
    code: "OPP-01",
    name: "Bộ chào hàng trực quan 7 ngành thương mại (Vertical Pitch Kit)",
    wave: "Pilot 30 ngày",
    impact: 96,
    feasibility: 92,
    monthlyCredits: 16000,
    tier0Cost: "0 cr (Tiền kiểm khóa 29 DoF, 5 kg/15 kg, 330 Nm, <60s pin)",
    tier1Budget: "16.000 cr/tháng (28 ảnh Seedream ~11.760 cr + 3 clip Veo 4s ~3.630 cr + dự phòng 610 cr)",
    jobToBeDone:
      "Biến 7 thẻ ngành chết trên trang chủ thành 7 gói minh họa vận hành thực tế cho buyer B2B mà không phải chở robot 63 kg đi quay.",
    dreamSurfaces: ["Workflow pam.workflow v1", "Node media + foreach", "Seedream 5.5", "Veo 3.1 Lite", "Phê duyệt 2 bước"],
    rationale: "Trúng trực diện cơn đau đắt đỏ nhất của Pre-sales B2B và nâng cấp ngay phần Solutions đang bị bỏ dở.",
    isTopWedge: true,
  },
  {
    id: "opp-2",
    code: "OPP-02",
    name: "Nhà máy ấn phẩm hội chợ CES 2027 và đa ngôn ngữ (Trade-Show Rapid Kit)",
    wave: "Pilot 30 ngày",
    impact: 94,
    feasibility: 95,
    monthlyCredits: 12000,
    tier0Cost: "0 cr (Kiểm tra tên chip Dragonwing IQ9/IQ10 và lọc sạch [...])",
    tier1Budget: "12.000 cr/tháng (12 visual LED/social ~5.040 cr + 5 clip Veo ~6.050 cr + 16 bản TTS sạch ~210 cr + dự phòng 700 cr)",
    jobToBeDone:
      "Sản xuất kịp bộ LED Gian #4901, video ngắn hậu trường và thuyết minh 4 ngôn ngữ trong cửa sổ 6 ngày trước CES 2027.",
    dreamSurfaces: ["Workflow Trade-Show", "Eleven v4 sạch chỉ dẫn", "Sandbox Remotion/OpenCV", "Google Drive + Canva"],
    rationale: "Hạn chót cứng 06/01/2027 tạo động lực chốt Pilot nhanh nhất; giải quyết bài toán cấp bách của cả Product Marketing và CRO.",
    isTopWedge: true,
  },
  {
    id: "opp-3",
    code: "OPP-03",
    name: "Chuỗi video ngắn hàng tuần giải mã 5 bài báo IEEE và Physical AI",
    wave: "Sóng 2 (Tháng 2 đến 4)",
    impact: 88,
    feasibility: 89,
    monthlyCredits: 18000,
    tier0Cost: "0 cr (Trích xuất đúng công bố IEEE, đối chiếu bảng thông số gốc)",
    tier1Budget: "18.000 cr/tháng (8 clip giải mã ~9.680 cr + 16 thẻ infographic ~6.720 cr + TTS/nhạc ~600 cr + dự phòng 1.000 cr)",
    jobToBeDone:
      "Chuyển hóa 5 bài báo (nhất là SAVIOR, đứng dậy đa địa hình) và giải Teleop VN-US thành chuỗi nội dung thu hút lead trên LinkedIn và YouTube.",
    dreamSurfaces: ["Playbook SKILL.md", "Sandbox đồ họa thông số", "Veo 3.1 Lite", "Zernio phân phối"],
    rationale: "Tạo vòng lặp sử dụng hàng tuần (Retention Loop) để duy trì usage ổn định giữa các mùa triển lãm lớn.",
    isTopWedge: true,
  },
  {
    id: "opp-4",
    code: "OPP-04",
    name: "Hồi sinh trang MiniMotion và vá bản địa hóa /vi/ tức thì",
    wave: "Sóng 2 (Tháng 2 đến 4)",
    impact: 82,
    feasibility: 94,
    monthlyCredits: 9000,
    tier0Cost: "0 cr (Khóa chuẩn 130 cm, 38 kg, 24 DoF, 3 đến 4 km/h, 2 giờ pin)",
    tier1Budget: "9.000 cr/tháng (14 ảnh studio bối cảnh ~5.880 cr + 2 clip ~2.420 cr + kiểm duyệt bản dịch ~700 cr)",
    jobToBeDone:
      "Thay thế trang MiniMotion trống trơn và đường dẫn /vi/ lỗi tiếng Anh bằng bộ tài sản chuẩn thương mại có CTA rõ ràng.",
    dreamSurfaces: ["Seedream 5.5", "Node Viết đa ngôn ngữ (<8.000 ký tự)", "Canva + Google Docs"],
    rationale: "Chiến thắng nhanh dễ thấy nhất trên website công khai, chứng minh hiệu quả ngay với ban lãnh đạo trong 2 tuần đầu.",
  },
  {
    id: "opp-5",
    code: "OPP-05",
    name: "Bộ giải thích cấu hình M2Basic, M2Advanced, M2Ultra và gói RaaS",
    wave: "Sóng 2 (Tháng 2 đến 4)",
    impact: 85,
    feasibility: 84,
    monthlyCredits: 7000,
    tier0Cost: "0 cr (Cố định 100 đến 300 TOPs so với >500 TOPs + 5G + Hand/Tactile API)",
    tier1Budget: "7.000 cr/tháng (10 bộ slide/infographic ~4.200 cr + 2 clip so sánh ~2.420 cr + dự phòng 380 cr)",
    jobToBeDone:
      "Hỗ trợ trực tiếp đội ngũ Director of Robotics Solution thuyết minh mô hình thuê RaaP/RaaS thay cho bảng 25 dòng kỹ thuật khô cứng.",
    dreamSurfaces: ["Google Slides connector", "Sandbox biểu đồ", "Phê duyệt 2 bước"],
    rationale: "Đánh thẳng vào KPI doanh thu thương mại của CRO và giải quyết khoảng cách nhận diện với bài toán 52 tỷ của VinRobotics.",
  },
  {
    id: "opp-6",
    code: "OPP-06",
    name: "Gói đồng truyền thông hệ sinh thái VinFast, Vinpearl và Vinmec",
    wave: "Sóng 3 (Tháng 5 đến 8)",
    impact: 91,
    feasibility: 76,
    monthlyCredits: 33000,
    tier0Cost: "0 cr (Khóa song song bộ nhận diện VinMotion và từng công ty thành viên)",
    tier1Budget: "33.000 cr/tháng (3 đơn vị x ~11.000 cr cho bộ ảnh hiện trường, clip vận hành và tài liệu đối ngoại)",
    jobToBeDone:
      "Cung cấp bộ khung chuẩn để đội marketing các công ty thành viên tự tạo nội dung robot mà không phá vỡ quy chuẩn kỹ thuật VinMotion.",
    dreamSurfaces: ["Nhân bản Playbook SKILL.md", "Workflow mẫu liên công ty", "Nhật ký kiểm toán chuỗi băm"],
    rationale: "Đòn bẩy nhân rộng doanh thu tự nhiên (Land-and-Expand) trong toàn tập đoàn Vingroup mà không cần bán lại từ đầu.",
  },
  {
    id: "opp-7",
    code: "OPP-07",
    name: "Bộ học liệu và giới thiệu MiniMotion cho đại học, phòng lab STEM",
    wave: "Sóng 4 (Tháng 9 đến 12)",
    impact: 78,
    feasibility: 82,
    monthlyCredits: 12000,
    tier0Cost: "0 cr (Chuẩn hóa thông số an toàn tương tác người 38 kg / 24 DoF)",
    tier1Budget: "12.000 cr/tháng (Tài liệu khóa học, video hướng dẫn ngắn và thuyết minh đa ngôn ngữ)",
    jobToBeDone:
      "Mở rộng kênh phân phối MiniMotion vào các trường kỹ thuật Mỹ, châu Âu và Việt Nam cạnh tranh trực diện với hệ sinh thái mở của Unitree.",
    dreamSurfaces: ["HeyGen Avatar / Video", "Eleven v4 đa ngôn ngữ", "Notion + Google Drive"],
    rationale: "Khai thác trọn vòng đời sản phẩm thứ hai sau khi dây chuyền quản trị cho Motion 2 đã chạy trơn tru.",
  },
  {
    id: "opp-8",
    code: "OPP-08",
    name: "Chiến dịch tuyển dụng kỹ sư Robotics toàn cầu (Hà Nội và Cypress, CA)",
    wave: "Sóng 4 (Tháng 9 đến 12)",
    impact: 71,
    feasibility: 90,
    monthlyCredits: 8000,
    tier0Cost: "0 cr (Tách riêng câu chuyện từng nhóm kỹ sư thay cho thẻ sao chép)",
    tier1Budget: "8.000 cr/tháng (Chuỗi bài tuyển dụng 35+ vị trí, clip phòng lab và ảnh câu chuyện kỹ sư)",
    jobToBeDone:
      "Nâng cấp trang /en/careers/ đang lặp câu sao chép thành bộ truyền thông hút nhân tài AI và cơ điện tử tại Mỹ và Việt Nam.",
    dreamSurfaces: ["Seedream 5.5", "Canva", "Zernio đăng tuyển đa kênh"],
    rationale: "Tận dụng cùng kho tài sản của Product Marketing, kéo thêm nhóm Nhân sự vào sử dụng Dream hằng tuần.",
  },
];

export const TOP_3_WEDGES: WedgeDeepDive[] = [
  {
    rank: "Mũi nhọn 1 (Đóng chốt Pilot)",
    oppCode: "OPP-01",
    title: "Vertical Pitch Kit 7 ngành khóa cứng thông số cơ khí",
    targetBuyer: "Product Marketing và CRO (Behzad Peykari)",
    jobToBeDone:
      "Tạo bộ ảnh và video 4 giây mô phỏng Motion 2 làm việc trong từng ngành (sản xuất, khách sạn, an ninh, y tế) để bán giải pháp RaaS mà không phải chở robot 63 kg đi quay.",
    architecture:
      "Ảnh studio thật (node media) -> Tiền kiểm thông số 0 cr (if === 'PASS') -> Lặp 7 ngành (foreach) -> Seedream 5.5 (16:9) + Veo 3.1 Lite (4s) -> Duyệt R&D.",
    quantifiedGain: "Rút chu kỳ sản xuất từ 14 đến 28 ngày xuống còn 2 ngày (-78,0%), tiết kiệm trên 58% chi phí tái sinh ảnh lỗi.",
    whyNow: "7 thẻ Solutions trên vinmotion.net đang chết hoàn toàn trong khi áp lực thương mại hóa sau cột mốc 52 tỷ của VinRobotics đang lên đỉnh điểm.",
  },
  {
    rank: "Mũi nhọn 2 (Tạo gấp rút trong 6 ngày)",
    oppCode: "OPP-02",
    title: "Trade-Show Rapid Kit cho CES 2027 Gian #4901 cùng Qualcomm",
    targetBuyer: "Đội sự kiện quốc tế và Product Marketing",
    jobToBeDone:
      "Đóng gói màn hình LED, clip LinkedIn, tờ rơi QR đặt lịch demo và bản thuyết minh 4 ngôn ngữ trước giờ mở cửa Las Vegas Convention Center ngày 06/01/2027.",
    architecture:
      "Clip phòng lab thật + Khóa nhận diện Qualcomm Dragonwing IQ9/IQ10 -> Tách kịch bản đọc sạch (chặn lỗi TTS 35,8x) -> Eleven v4 + Sandbox gắn nhãn -> Xuất Drive/Canva.",
    quantifiedGain: "Hoàn thiện bộ tài sản 4 ngôn ngữ dưới 3 giờ, giữ chi phí giọng đọc ở mức 12,8 cr/bản thay vì 204 cr lỗi lặp.",
    whyNow: "Banner CES 2027 vừa công bố ngày 30/12/2026; chỉ có công cụ giải được cơn đau 6 ngày này mới thuyết phục được khách hàng mở ngân sách ngay.",
  },
  {
    rank: "Mũi nhọn 3 (Giữ chân hàng tuần)",
    oppCode: "OPP-03",
    title: "Nhịp xuất bản Physical AI hàng tuần từ 5 bài báo IEEE và SAVIOR",
    targetBuyer: "Chủ tịch CSO (TS. Nguyễn Trung Quân) và Product Marketing",
    jobToBeDone:
      "Duy trì dòng nội dung giải mã khoa học chính xác mỗi tuần trên LinkedIn và YouTube để chứng minh năng lực thật, khác biệt với chiêu trò trình diễn.",
    architecture:
      "Playbook SKILL.md chuẩn học thuật -> Tóm tắt giới hạn <8.000 ký tự (né trần Zod 50.000) -> Dựng khung thông số bằng Sandbox Remotion -> Zernio lên lịch.",
    quantifiedGain: "Duy trì đều đặn 4 đến 6 ấn phẩm chuyên sâu/tháng, bảo vệ tỷ lệ gia hạn và tạo đà mở rộng lên 115.000 cr/tháng.",
    whyNow: "Vừa kết thúc IEEE Humanoids 2026 (08 đến 09/12/2026) với 5 bài báo và giải Teleop VN-US, độ nóng thông tin đang ở mức cao nhất.",
  },
];

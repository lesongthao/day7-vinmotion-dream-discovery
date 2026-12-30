export interface HeroKpi {
  label: string;
  value: string;
  hint: string;
  tone: "main" | "green" | "yellow" | "red";
}

export interface ClusterCompany {
  name: string;
  founded: string;
  capital: string;
  focus: string;
  proofPoint: string;
  roleInCluster: string;
  highlight?: boolean;
}

export interface SpecRow {
  metric: string;
  basic: string;
  advanced: string;
  ultra: string;
  marketingRule: string;
}

export interface HardwareProduct {
  id: "motion1" | "motion2" | "minimotion";
  name: string;
  subtitle: string;
  stage: string;
  summary: string;
  keySpecs: { label: string; value: string }[];
  warningNote: string;
  tierTable?: SpecRow[];
}

export interface IeeePaper {
  index: number;
  code: string;
  title: string;
  session: string;
  marketingAngle: string;
  isSavior?: boolean;
}

export interface StakeholderRow {
  role: string;
  personOrUnit: string;
  vetoPower: "Phủ quyết tuyệt đối" | "Quyết định ngân sách" | "Người dùng chính" | "Đồng tài trợ";
  winMetric: string;
  coreFear: string;
  dreamHook: string;
}

export interface UnspokenNeed {
  id: string;
  title: string;
  surfaceRequest: string;
  hiddenReality: string;
  forensicProof: string;
  commercialStakes: string;
}

export const HERO_KPIS: HeroKpi[] = [
  {
    label: "Hạn chót CES 2027 (Gian #4901)",
    value: "Còn 6 ngày",
    hint: "Công bố 30/12/2026, diễn ra 06 đến 09/01/2027 cùng Qualcomm tại Las Vegas",
    tone: "red",
  },
  {
    label: "Cụm Robotics Vingroup",
    value: "2.500 tỷ đồng",
    hint: "Khoảng 95 triệu USD gồm VinRobotics, VinMotion (+12,75 triệu USD Mỹ) và VinDynamics",
    tone: "main",
  },
  {
    label: "Tiềm năng usage sau 12 tháng",
    value: "115.000 cr/tháng",
    hint: "Tăng từ 0 cr hiện tại lên 28.000 cr Pilot và mở rộng 4 sóng ứng dụng",
    tone: "green",
  },
  {
    label: "Rò rỉ chi phí Dream chưa kiểm soát",
    value: "27,1% đến 35,8x",
    hint: "27,1% đốt cho điều phối LLM, tới 35,8x khi rò chỉ dẫn giọng đọc TTS",
    tone: "yellow",
  },
];

export const COMPANY_PROFILE = [
  {
    label: "Pháp nhân và nguồn lực vốn",
    value: "1.000 tỷ đồng (VN) và 12,75 triệu USD (Mỹ)",
    detail:
      "CTCP Nghiên cứu Phát triển và Ứng dụng Người máy đa năng VinMotion thành lập tháng 01/2025 (Vingroup sở hữu 51%), song hành pháp nhân VinMotion USA, Inc. (Delaware, văn phòng Cypress, California).",
  },
  {
    label: "Ban lãnh đạo kỹ thuật cốt lõi",
    value: "TS. Nguyễn Trung Quân (Chủ tịch kiêm CSO)",
    detail:
      "Tiến sĩ Robotics tại CMU, Postdoc tại MIT, cựu giảng viên USC; cùng CTO Yiyu Chen và CRO Behzad Peykari. Văn hóa ra quyết định trọng bằng chứng vật lý và công bố khoa học.",
  },
  {
    label: "Triết lý sản phẩm 3S",
    value: "Self-standing, Self-charging, Stable",
    detail:
      "Tự đứng dậy sau ngã, tự thay pin nóng và tự sạc cho vận hành 24/7, ổn định trên địa hình phức tạp. Mọi ấn phẩm marketing phải giữ đúng tinh thần kỹ thuật thực chiến này.",
  },
  {
    label: "Bản sắc học thuật toàn cầu",
    value: "5 bài báo IEEE Humanoids 2026 và giải Teleoperation",
    detail:
      "Tháng 12/2026 tại Santa Clara (Gian #301), VinMotion thắng giải Best in Class Teleoperation xuyên lục địa Việt Nam sang Mỹ, nhưng website hiện tại chưa chuyển hóa được thành phễu B2B.",
  },
];

export const VINGROUP_CLUSTER: ClusterCompany[] = [
  {
    name: "VinRobotics",
    founded: "Tháng 11/2024",
    capital: "1.000 tỷ đồng",
    focus: "Tự động hóa công nghiệp và cánh tay robot dây chuyền",
    proofPoint: "Đã ký hợp đồng thương mại 52 tỷ đồng (khoảng 2 triệu USD) với VinFast.",
    roleInCluster: "Tạo áp lực chứng minh doanh thu thực địa cho toàn cụm robotics.",
  },
  {
    name: "VinMotion",
    founded: "Tháng 01/2025",
    capital: "1.000 tỷ đồng + 12,75 triệu USD (Mỹ)",
    focus: "Robot hình người đa năng (Motion 1, Motion 2, MiniMotion) và Physical AI",
    proofPoint: "5 bài báo IEEE Humanoids 2026, đồng trưng bày CES 2027 cùng Qualcomm.",
    roleInCluster: "Mũi nhọn thương hiệu công nghệ toàn cầu, cần chuyển hóa năng lực R&D sang đơn hàng RaaS/B2B.",
    highlight: true,
  },
  {
    name: "VinDynamics",
    founded: "Tháng 09/2025",
    capital: "500 tỷ đồng",
    focus: "Robot đa chức năng thế hệ mới và nền tảng vận động liên kết quốc tế",
    proofPoint: "Hợp tác chiến lược với Schaeffler (Đức) và Skild AI (Mỹ).",
    roleInCluster: "Mở rộng chuỗi cung ứng cơ khí chính xác và trí tuệ nền tảng cho toàn cụm.",
  },
];

export const HARDWARE_TRUTH_TABLE: HardwareProduct[] = [
  {
    id: "motion2",
    name: "Motion 2",
    subtitle: "Nền tảng thương mại chủ lực (M2Basic, M2Advanced, M2Ultra)",
    stage: "Thương mại hóa B2B và CES 2027",
    summary:
      "Robot hình người cỡ lớn dùng chip Qualcomm Dragonwing IQ9/IQ10, thiết kế cho nhà máy, kho vận, dịch vụ khách sạn, tuần tra an ninh và điều khiển từ xa xuyên lục địa.",
    keySpecs: [
      { label: "Kích thước đứng", value: "1.632 x 489 x 253 mm" },
      { label: "Kích thước gập", value: "85 x 49 x 47 cm" },
      { label: "Khối lượng tổng", value: "63 ± 1 kg (gồm 2 pin)" },
      { label: "Bậc tự do và tay", value: "29 DoF, bàn tay 5 ngón" },
      { label: "Mô men và tốc độ gối", value: "330 Nm đỉnh, 12 rad/s" },
      { label: "Tải trọng cánh tay", value: "5 kg định mức / 15 kg đỉnh" },
      { label: "Pin và vận hành 24/7", value: "2 giờ đi / 3 giờ đứng, thay pin nóng <60 giây" },
      { label: "Cảm biến và âm thanh", value: "3D LiDAR, 3 Stereo RGB Depth, 2x4-Mic, 2 loa 15W" },
    ],
    warningNote:
      "Quy tắc đỏ: Cấm gộp bài kiểm thử nâng toàn thân 40 kg thành tải trọng định mức cánh tay (5 kg định mức, 15 kg đỉnh). Luôn ghi khớp eo ±165 độ, khớp gối -5 độ đến 162 độ và pin 48V Li-ion 9,6 Ah x 2 (2,7 ± 0,2 kg/viên).",
    tierTable: [
      {
        metric: "CPU nền tảng",
        basic: "CPU 16 nhân hiệu năng cao",
        advanced: "CPU 16 nhân hiệu năng cao",
        ultra: "CPU 16 nhân hiệu năng cao",
        marketingRule: "Giữ đồng nhất cả 3 phiên bản",
      },
      {
        metric: "Năng lực tính toán AI",
        basic: "100 đến 300 TOPs (Dragonwing IQ9/IQ10)",
        advanced: "100 đến 300 TOPs (Dragonwing IQ9/IQ10)",
        ultra: ">500 TOPs xử lý Physical AI tại biên",
        marketingRule: "Nhấn M2Ultra cho khách hàng cần tự chủ tại biên",
      },
      {
        metric: "Open SDK và phát triển thứ cấp (ROS2, Python, C++)",
        basic: "Giới hạn (di chuyển cơ bản và tập hành động cài sẵn)",
        advanced: "Đầy đủ ROS2, Python, C++ và mở truy cập điều khiển động cơ",
        ultra: "Đầy đủ ROS2, Python, C++, điều khiển động cơ + Hand và Tactile API",
        marketingRule: "Tách rõ M2Basic (vận hành mẫu) với M2Advanced (đội tích hợp) và M2Ultra (thao tác tinh)",
      },
      {
        metric: "Kết nối mạng",
        basic: "Wi-Fi 6, Bluetooth 5.3",
        advanced: "Wi-Fi 6, Bluetooth 5.3",
        ultra: "Bổ sung 5G độ trễ thấp",
        marketingRule: "Gắn 5G với kịch bản tuần tra và teleop ngoài trời",
      },
      {
        metric: "Bảo hành và bộ sạc tiêu chuẩn",
        basic: "Bảo hành 12 tháng, sạc 10 A (100 đến 240 VAC)",
        advanced: "Bảo hành 12 tháng, sạc 10 A (100 đến 240 VAC)",
        ultra: "Bảo hành 12 tháng, sạc 10 A (100 đến 240 VAC)",
        marketingRule: "Dùng làm điểm tựa tin cậy khi thuyết minh hợp đồng RaaS 24/7",
      },
    ],
  },
  {
    id: "minimotion",
    name: "MiniMotion",
    subtitle: "Robot cỡ nhỏ năng động cho nghiên cứu, giáo dục và trình diễn",
    stage: "Gây chú ý mạnh tại IEEE Humanoids 2026",
    summary:
      "Phiên bản gọn nhẹ an toàn khi tương tác gần người, nổi bật với màn nhảy Moonwalk, nhào lộn và đối kháng boxing, nhưng trang web chính thức hiện bỏ trống hoàn toàn thông số và nút liên hệ.",
    keySpecs: [
      { label: "Chiều cao", value: "130 cm (1,30 m)" },
      { label: "Khối lượng", value: "38 kg" },
      { label: "Bậc tự do", value: "24 DoF" },
      { label: "Tốc độ di chuyển", value: "3 km/h (tối đa 4 km/h)" },
      { label: "Thời lượng pin", value: "Khoảng 2 giờ vận hành" },
      { label: "Ứng dụng mũi nhọn", value: "Đại học, STEM, Human-in-the-Loop, biểu diễn" },
    ],
    warningNote:
      "Cơ hội sửa gấp: Trang /en/products/minimotion/ hiện chỉ có tiêu đề MiniMotion và 3 clip quay hành lang bằng điện thoại, chưa có bảng thông số 130 cm / 38 kg / 24 DoF và chưa có CTA mua cho trường đại học.",
  },
  {
    id: "motion1",
    name: "Motion 1",
    subtitle: "Nguyên mẫu thế hệ đầu chứng minh tốc độ R&D",
    stage: "Di sản truyền thông 2025",
    summary:
      "Chế tạo từ con số 0 trong đúng 3 tháng, đi bộ thành công tháng 05/2025 và trình diễn đội hình tại lễ kỷ niệm 32 năm Vingroup cùng triển lãm A80 tháng 08/2025.",
    keySpecs: [
      { label: "Tốc độ tạo nguyên mẫu", value: "3 tháng từ con số 0" },
      { label: "Cột mốc đi bộ đầu tiên", value: "Tháng 05/2025" },
      { label: "Trình diễn quy mô lớn", value: "Tháng 08/2025 (32 năm Vingroup và A80)" },
      { label: "Vai trò truyền thông", value: "Bằng chứng tốc độ thực thi kỹ thuật Make in Vietnam" },
    ],
    warningNote:
      "Tách bạch rõ trong bộ tài liệu bán hàng: dùng Motion 1 để kể tốc độ R&D, tuyệt đối không lấy ảnh Motion 1 minh họa cho hợp đồng thương mại của Motion 2.",
  },
];

export const IEEE_PAPERS: IeeePaper[] = [
  {
    index: 1,
    code: "Oral Presentation",
    title: "Robust and Optimized Aggressive Standing-Up Maneuvers for Humanoid Robots across Diverse Terrains",
    session: "Main Hall (Thuyết trình miệng)",
    marketingAngle: "Bằng chứng học thuật trực tiếp cho chữ S đầu tiên (Self-standing) trên nền gạch, dốc và địa hình nhà xưởng.",
  },
  {
    index: 2,
    code: "Poster Session",
    title: "HumanoidVLN: A Physics-Grounded Simulator and Benchmark for Vision-Language Navigation across Diverse Humanoid Embodiments",
    session: "Interactive Poster",
    marketingAngle: "Chứng minh năng lực dẫn đường bằng ngôn ngữ tự nhiên trong không gian khách sạn, bệnh viện và trung tâm thương mại.",
  },
  {
    index: 3,
    code: "Poster Session",
    title: "Whole-Body Planning for Humanoids Navigating Confined Spaces via Self-Collision Avoidance References",
    session: "Interactive Poster",
    marketingAngle: "Giải tỏa lo ngại an toàn khi robot 63 kg di chuyển giữa lối đi hẹp trong dây chuyền sản xuất và kho hàng.",
  },
  {
    index: 4,
    code: "Đòn bẩy cốt lõi cho Dream",
    title: "SAVIOR: State-Guided Augmented Verification for Iterative Observation Rollouts for Long-Horizon Video Generation in Robotic Manipulation",
    session: "Interactive 4 (Poster Area, 09/12/2026)",
    marketingAngle:
      "Phát hiện mang tính quyết định: Chính nhóm R&D của VinMotion công bố nghiên cứu về kiểm chứng sinh video dài cho thao tác robot. Mọi công cụ AI sinh ảnh/video đại trà không có bước tiền kiểm trạng thái vật lý sẽ bị đội kỹ thuật phủ quyết ngay lập tức.",
    isSavior: true,
  },
  {
    index: 5,
    code: "Poster Session",
    title: "OpenBelief-Nav: Evidence-Preserving Object Memory for Open-Vocabulary Language-Guided Navigation",
    session: "Interactive Poster",
    marketingAngle: "Minh họa khả năng ghi nhớ vị trí vật thể thực tế cho kịch bản hỗ trợ y tế, lễ tân và logistics thông minh.",
  },
];

export const STAKEHOLDER_MATRIX: StakeholderRow[] = [
  {
    role: "Chủ tịch kiêm CSO",
    personOrUnit: "TS. Nguyễn Trung Quân",
    vetoPower: "Phủ quyết tuyệt đối",
    winMetric: "Uy tín khoa học toàn cầu, không một sai lệch cơ khí hay thổi phồng thông số nào lọt ra ngoài.",
    coreFear: "Ảnh AI bịa số ngón tay, sai tải trọng 5 kg/15 kg hoặc gây tranh cãi giống sự cố teleop của đối thủ.",
    dreamHook: "Cổng tiền kiểm vật lý 0 credit và nhãn minh bạch AI Concept Visualization tương đồng triết lý bài báo SAVIOR.",
  },
  {
    role: "Giám đốc Doanh thu (CRO) và BD Mỹ",
    personOrUnit: "Behzad Peykari và văn phòng Cypress, CA",
    vetoPower: "Quyết định ngân sách",
    winMetric: "Số lượng cuộc hẹn khách hàng B2B và hợp đồng Pilot RaaS chốt được sau CES 2027.",
    coreFear: "Đứng tại Gian #4901 CES chỉ có 1 bảng spec thô, không có bộ trình chiếu theo ngành cho buyer Mỹ.",
    dreamHook: "Gói Vertical Pitch Kit theo 7 ngành tạo trong 48 giờ, không cần chở robot 63 kg đi quay thực địa.",
  },
  {
    role: "Trưởng nhóm Product Marketing",
    personOrUnit: "Đội ngũ tiếp thị sản phẩm (Khách hàng D1)",
    vetoPower: "Người dùng chính",
    winMetric: "Ra kịp ấn phẩm đa ngôn ngữ cho CES, chuyển hóa 5 bài báo IEEE và 7 ngành thành phễu lead thật.",
    coreFear: "Kẹt giữa hạn chót sự kiện 6 ngày và quy trình chờ duyệt R&D/render 3D kéo dài 2 đến 4 tuần.",
    dreamHook: "2 Workflow pam.workflow v1 cài sẵn (Trade-Show Rapid Kit và Vertical Pitch Kit) kèm hàng đợi duyệt 2 bước.",
  },
  {
    role: "CTO và Kỹ sư trưởng R&D",
    personOrUnit: "Yiyu Chen và khối Phần cứng / Physical AI",
    vetoPower: "Phủ quyết tuyệt đối",
    winMetric: "Kỹ sư không bị làm phiền chở robot đi quay phim mà vẫn kiểm soát 100% tính chuẩn xác kỹ thuật.",
    coreFear: "Tốn hàng trăm giờ kỹ sư hỗ trợ ê kíp quay phim hoặc phải sửa hậu quả truyền thông sai sự thật.",
    dreamHook: "Luồng Yêu cầu phê duyệt 1 chạm trên tài sản đã khóa ảnh studio thật và đã vượt qua kiểm tra thông số tự động.",
  },
  {
    role: "Đối tác đồng trưng bày và Hệ sinh thái",
    personOrUnit: "Qualcomm, VinFast, Vinpearl, Vinmec",
    vetoPower: "Đồng tài trợ",
    winMetric: "Tài liệu đồng thương hiệu đúng chuẩn chip Dragonwing IQ9/IQ10 và bối cảnh vận hành thực tế của công ty con.",
    coreFear: "Sai logo, sai tên chip hoặc chậm tiến độ ra mắt chung tại hội chợ quốc tế.",
    dreamHook: "Playbook SKILL.md khóa cứng quy tắc thương hiệu và nhân bản nhanh sang các đơn vị thành viên Vingroup.",
  },
];

export const UNSPOKEN_NEEDS: UnspokenNeed[] = [
  {
    id: "UN-01",
    title: "Cơn khát bộ công cụ bán hàng tại CES 2027 chỉ còn 6 ngày nữa",
    surfaceRequest: "Chỉ nói chung về nhu cầu trình diễn năng lực robot và ứng dụng thương mại.",
    hiddenReality:
      "Ngày 30/12/2026 website mới đăng banner dự CES 2027 (06 đến 09/01/2027, Gian #4901 cùng Qualcomm). Thời gian chuẩn bị bộ LED, video ngắn, bản địa hóa đa ngôn ngữ và tài liệu cho từng ngành chỉ tính bằng ngày.",
    forensicProof: "Ảnh chụp thực địa banner CES 2027 ngày 30/12/2026 trên vinmotion.net.",
    commercialStakes: "Mất cơ hội chuyển hóa hàng nghìn lượt ghé gian hàng Qualcomm thành hợp đồng thử nghiệm RaaS tại Mỹ.",
  },
  {
    id: "UN-02",
    title: "Áp lực chứng minh mô hình RaaP / RaaS tương xứng cột mốc 52 tỷ đồng của VinRobotics",
    surfaceRequest: "Website không hề nhắc mô hình thuê robot hay gói triển khai doanh nghiệp.",
    hiddenReality:
      "Trong khi VinRobotics đã ký hợp đồng 52 tỷ đồng với VinFast, VinMotion đang âm thầm tuyển Director of Robotics Solution với yêu cầu xây mô hình RaaP / RaaS và phối hợp triển khai cùng VinFast.",
    forensicProof: "Phát hiện trực tiếp trong mô tả công việc trang /en/careers/ (35 vị trí mở: 23 Hà Nội, 12 Cypress, CA).",
    commercialStakes: "Cần bộ tài liệu chứng minh ROI và tổng chi phí sở hữu (TCO) cho người mua doanh nghiệp thay vì chỉ trình diễn kỹ thuật.",
  },
  {
    id: "UN-03",
    title: "Họ đã tự dùng ảnh AI cho 7 ngành nhưng thiếu hoàn toàn lớp kiểm soát và chuyển đổi",
    surfaceRequest: "Tỏ ra dè dặt với AI tạo sinh vì sợ mất uy tín kỹ thuật.",
    hiddenReality:
      "Carousel 7 ngành trên trang chủ đã dùng ảnh concept dựng bằng AI (logo nổi trên bối cảnh bán lẻ, y tế, nhà máy, giáo dục), nhưng không có trang đích, không có thông số thật và 0 biểu mẫu thu lead.",
    forensicProof: "Ảnh chụp khu vực Solutions (7 ngành) và khu vực Contact (contactForms = 0) trên vinmotion.net.",
    commercialStakes: "Chứng minh nhu cầu trực quan hóa AI đã tồn tại sẵn, vấn đề duy nhất là thiếu quy trình kiểm chuẩn và kết nối phễu B2B.",
  },
  {
    id: "UN-04",
    title: "Đội R&D có tiêu chuẩn kiểm chứng video ở tầm bài báo IEEE (SAVIOR)",
    surfaceRequest: "Yêu cầu đơn giản là hình ảnh đẹp và đúng sản phẩm.",
    hiddenReality:
      "Chính VinMotion đã có bài báo SAVIOR tại IEEE Humanoids 2026 về kiểm chứng trạng thái cho video dài trong thao tác robot. Họ sẽ lập tức bác bỏ bất kỳ bài chào hàng nào khoe AI vẽ ảnh không kiểm chứng.",
    forensicProof: "Danh mục 5 bài báo chấp nhận tại IEEE-RAS Humanoids 2026 (Santa Clara, 08 đến 09/12/2026).",
    commercialStakes: "Vita Dream chỉ có thể thắng nếu định vị là dây chuyền sản xuất có cổng tiền kiểm 0 credit và phê duyệt kỹ sư, không phải đồ chơi gõ prompt.",
  },
  {
    id: "UN-05",
    title: "Nợ nội dung nghiêm trọng trên sản phẩm MiniMotion, bản tiếng Việt và tuyển dụng toàn cầu",
    surfaceRequest: "Chưa nhắc tới MiniMotion hay trải nghiệm website nội địa trong brief ban đầu.",
    hiddenReality:
      "Trang /en/products/minimotion/ trống hoàn toàn thông số, trang /vi/ trả mã HTTP 200 nhưng hiển thị 100% tiếng Anh chưa dịch, còn 35 vị trí tuyển dụng lặp nguyên 1 câu giới thiệu sao chép.",
    forensicProof: "Ảnh chụp thực địa /en/products/minimotion/, /vi/ và /en/careers/ ngày 30/12/2026.",
    commercialStakes: "Đây là 3 chiến thắng nhanh (Quick Wins) giúp chứng minh giá trị của Vita Dream ngay trong tuần đầu Pilot.",
  },
];

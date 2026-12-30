export interface AuditScreenshot {
  id: string;
  file: string;
  route: string;
  title: string;
  severity: "Nghiêm trọng" | "Cao" | "Cơ hội gấp";
  observedFact: string;
  businessImpact: string;
  dreamFix: string;
}

export interface CompetitorRow {
  company: string;
  flagship: string;
  proofOfDeployment: string;
  marketingStrength: string;
  vulnerability: string;
  vinmotionGapOrEdge: string;
}

export interface BottleneckStep {
  phase: string;
  asIsDays: string;
  asIsReality: string;
  dreamTime: string;
  dreamMechanism: string;
}

export const CES_COUNTDOWN = {
  announcedDate: "30/12/2026",
  eventDates: "06 đến 09/01/2027",
  venue: "Las Vegas Convention Center, Gian #4901",
  partner: "Đồng trưng bày cùng Qualcomm",
  daysRemaining: 6,
  urgentGap:
    "Chỉ còn 6 ngày từ buổi gặp sáng thứ Năm tới giờ khai mạc CES 2027, nhưng website vẫn chưa có trang đích ngành hàng, chưa có biểu mẫu đặt lịch demo và chưa có gói nội dung đa ngôn ngữ.",
};

export const VINMOTION_AUDIT_SHOTS: AuditScreenshot[] = [
  {
    id: "VM-01",
    file: "ces2027_qualcomm.png",
    route: "https://vinmotion.net/ (Banner trang chủ)",
    title: "Công bố CES 2027 ngay hôm nay (30/12/2026): chỉ còn 6 ngày",
    severity: "Cơ hội gấp",
    observedFact:
      "Banner mới đăng thông báo VinMotion x Qualcomm tại CES 2027 (06 đến 09/01/2027, Las Vegas Convention Center, Gian #4901), nhưng không có nút đặt lịch gặp gian hàng hay bộ tài liệu báo chí.",
    businessImpact:
      "Đội Product Marketing chịu áp lực cực lớn phải có ngay video LED gian hàng, clip LinkedIn và tài liệu theo ngành trong vòng chưa tới 1 tuần.",
    dreamFix:
      "Chạy Workflow Trade-Show Rapid Kit sinh trọn gói visual 16:9, clip 4 giây và thuyết minh 4 ngôn ngữ trong 1 buổi.",
  },
  {
    id: "VM-02",
    file: "humanoids2026_banner.png",
    route: "https://vinmotion.net/ (Slide IEEE Humanoids 2026)",
    title: "Thành tựu IEEE Humanoids 2026 (5 bài báo, giải Teleop) chưa biến thành phễu B2B",
    severity: "Cao",
    observedFact:
      "Banner quảng bá Gian #301 Santa Clara (08 đến 09/12/2026) cùng 5 bài báo IEEE (có SAVIOR) và giải Best in Class Teleoperation VN-US, nhưng nút Explore chỉ dẫn tới bản tin tĩnh.",
    businessImpact:
      "Uy tín khoa học hạng nhất bị đóng khung trong giới học thuật, không chuyển hóa được thành câu chuyện kinh tế cho giám đốc nhà máy và nhà đầu tư.",
    dreamFix:
      "Dùng Playbook giải mã 5 bài báo IEEE và clip Moonwalk thành chuỗi video 15 đến 30 giây định kỳ hàng tuần.",
  },
  {
    id: "VM-03",
    file: "solutions_7_verticals.png",
    route: "https://vinmotion.net/#solutions",
    title: "7 ngành thương mại hoàn toàn không bấm được, 0 số liệu ROI",
    severity: "Nghiêm trọng",
    observedFact:
      "Carousel liệt kê 7 ngành (Khách sạn dịch vụ, Tuần tra an ninh, Hướng dẫn giải trí, Bán lẻ thương mại, Y tế đồng hành, Sản xuất kho vận, Giáo dục nền tảng) với ảnh dựng concept AI nhưng không có trang chi tiết, không có demo theo ngành.",
    businessImpact:
      "Khách hàng doanh nghiệp vào xem không thấy bài toán kinh tế hay kịch bản triển khai thực tế trong ngành của mình nên rời trang ngay.",
    dreamFix:
      "Sinh ngay 7 bộ Vertical Pitch Kit khóa chuẩn cơ khí Motion 2 (29 DoF, 5 kg/15 kg, thay pin <60 giây) kèm bảng ước tính ROI.",
  },
  {
    id: "VM-04",
    file: "contact_zero_forms.png",
    route: "https://vinmotion.net/#contact",
    title: "0 biểu mẫu thu lead dù đứng cạnh đối tác Qualcomm, Amazon, Intel, NVIDIA",
    severity: "Nghiêm trọng",
    observedFact:
      "Dải logo đối tác lớn (Qualcomm, Amazon, Intel, NVIDIA) dẫn xuống phần Contact có contactForms = 0, chỉ để lại địa chỉ mailto:info@vinmotion.net và số điện thoại Mỹ +1(657) 705-7420.",
    businessImpact:
      "Đứt gãy hoàn toàn phễu thu thập khách hàng tiềm năng B2B toàn cầu; không đo được nguồn traffic từ chiến dịch hay triển lãm nào mang lại đơn hàng.",
    dreamFix:
      "Đính kèm mã QR và lời kêu gọi đặt lịch demo theo từng ngành ngay trên mọi ấn phẩm đầu ra của Dream và trang đích sự kiện.",
  },
  {
    id: "VM-05",
    file: "motion2_spec_table.png",
    route: "https://vinmotion.net/en/products/motion-2/",
    title: "Trang Motion 2 nhảy thẳng vào bảng 25 dòng kỹ thuật thô",
    severity: "Cao",
    observedFact:
      "Trang sản phẩm chủ lực đổ ngay 25 hàng thông số phần cứng (M2Basic, M2Advanced, M2Ultra) mà thiếu câu chuyện người mua, thiếu bộ chọn cấu hình theo nhu cầu và thiếu minh họa ứng dụng.",
    businessImpact:
      "Lãnh đạo mua hàng (COO, Giám đốc vận hành) không hiểu sự khác biệt kinh doanh giữa 100 đến 300 TOPs và >500 TOPs + 5G + Hand/Tactile API.",
    dreamFix:
      "Tạo bộ thẻ so sánh trực quan 3 cấu hình gắn đúng kịch bản vận hành (nhà xưởng, tuần tra 5G, lắp ráp tinh) qua hệ thống mẫu Dream.",
  },
  {
    id: "VM-06",
    file: "minimotion_empty_page.png",
    route: "https://vinmotion.net/en/products/minimotion/",
    title: "Trang MiniMotion trống trơn: chỉ có H1 và 3 clip quay hành lang",
    severity: "Nghiêm trọng",
    observedFact:
      "Trang sản phẩm MiniMotion chỉ gồm đúng tiêu đề MiniMotion và 3 video quay thô cảnh đi bộ/đối kháng ngoài hành lang còn dây cáp, 0 dòng thông số (130 cm, 38 kg, 24 DoF), 0 mô tả thương mại và 0 nút CTA.",
    businessImpact:
      "Lãng phí hoàn toàn hiệu ứng lan truyền từ màn nhảy Moonwalk tại IEEE Humanoids 2026 đối với thị trường đại học và viện nghiên cứu quốc tế.",
    dreamFix:
      "Khởi chạy gói nội dung ra mắt MiniMotion Edu Pack (ảnh studio sạch, infographic 24 DoF, video giới thiệu 30 giây) chỉ trong 1 ngày.",
  },
  {
    id: "VM-07",
    file: "careers_raas_clue.png",
    route: "https://vinmotion.net/en/careers/",
    title: "35 vị trí tuyển dụng lặp câu sao chép, giấu chiến lược RaaP / RaaS trong JD",
    severity: "Cao",
    observedFact:
      "Trang tuyển dụng mở 35 vị trí (23 Hà Nội, 12 Cypress, CA) nhưng các thẻ văn hóa lặp nguyên văn câu 'Work with ambitious people on cutting-edge humanoid robotics.' Trong khi đó, JD Director of Robotics Solution lại tiết lộ chiến lược RaaP / RaaS và hợp tác VinFast.",
    businessImpact:
      "Giảm sức hút với kỹ sư Robotics cao cấp tại Mỹ và bỏ lỡ cơ hội truyền thông sớm mô hình thuê robot như dịch vụ (RaaS).",
    dreamFix:
      "Tái sử dụng kho tài sản sản phẩm trên Dream để sinh bộ truyền thông tuyển dụng (Employer Branding) và tài liệu giới thiệu gói RaaS.",
  },
  {
    id: "VM-08",
    file: "vi_broken_locale.png",
    route: "https://vinmotion.net/vi/",
    title: "Bản tiếng Việt /vi/ trả HTTP 200 nhưng hiển thị 100% tiếng Anh",
    severity: "Nghiêm trọng",
    observedFact:
      "Truy cập đường dẫn tiếng Việt /vi/ không báo lỗi mà hiển thị nguyên xi giao diện và câu chữ tiếng Anh chưa bản địa hóa ('Pushing the Next Boundaries of Motion Intelligence').",
    businessImpact:
      "Gây hụt hẫng cho báo chí, đối tác doanh nghiệp trong nước và hệ sinh thái Vingroup khi tìm hiểu sản phẩm Make in Vietnam.",
    dreamFix:
      "Sử dụng quy trình bản địa hóa đa ngôn ngữ Anh, Việt, Nhật, Đức có kiểm duyệt thuật ngữ Physical AI trên Dream để lấp khoảng trống ngay.",
  },
];

export const COMPETITOR_BENCHMARK: CompetitorRow[] = [
  {
    company: "Figure AI",
    flagship: "Figure 02 / Helix",
    proofOfDeployment: "Nhà máy BMW Spartanburg: hơn 1.250 giờ vận hành, 90.000+ linh kiện, 30.000+ xe, độ chính xác >99%.",
    marketingStrength: "Chuẩn vàng kể chuyện bằng số liệu sản xuất thực tế và video quay dây chuyền cực sạch.",
    vulnerability: "Phụ thuộc nặng vào tiến độ công bố của một vài đối tác nhà máy lớn.",
    vinmotionGapOrEdge: "VinMotion có sẵn sân nhà VinFast nhưng chưa công bố chuỗi chỉ số vận hành tương đương.",
  },
  {
    company: "Agility Robotics",
    flagship: "Digit (Nhà máy RoboFab Oregon)",
    proofOfDeployment: "Triển khai thương mại trả phí tại GXO Logistics, Spanx và mở rộng hợp tác Toyota.",
    marketingStrength: "Định vị rõ mô hình RaaS, tập trung tuyệt đối vào ROI kho vận và an toàn lao động.",
    vulnerability: "Thiết kế thiên về logistics thuần túy, ít linh hoạt cho dịch vụ khách sạn hay tương tác đa ngành.",
    vinmotionGapOrEdge: "VinMotion đang tuyển vị trí xây RaaP/RaaS nhưng website chưa hề có bộ tài liệu chứng minh ROI.",
  },
  {
    company: "Tesla",
    flagship: "Optimus Gen 2/3",
    proofOfDeployment: "Hơn 1.000 robot thử nghiệm nội bộ (dogfooding) trong nhà máy của chính Tesla.",
    marketingStrength: "Sức hút truyền thông đại chúng áp đảo nhờ hệ sinh thái và tốc độ cập nhật liên tục.",
    vulnerability: "Từng bị cộng đồng chỉ trích gay gắt vì thiếu minh bạch khi dùng điều khiển từ xa (teleop) tại sự kiện.",
    vinmotionGapOrEdge: "VinMotion đã biến minh bạch thành lợi thế khi thắng giải Best in Class Teleoperation VN-US công khai.",
  },
  {
    company: "Unitree Robotics",
    flagship: "G1 / H1 / H2",
    proofOfDeployment: "Phủ rộng phòng lab đại học và nhà phát triển nhờ giá cạnh tranh và SDK mở.",
    marketingStrength: "Video phô diễn võ thuật, nhào lộn lan truyền cực nhanh với chi phí sản xuất thấp.",
    vulnerability: "Niềm tin triển khai doanh nghiệp 24/7 và dịch vụ hậu mãi công nghiệp còn yếu.",
    vinmotionGapOrEdge: "MiniMotion cạnh tranh trực diện về độ linh hoạt, còn Motion 2 vượt trội ở pin thay nóng <60 giây 24/7.",
  },
  {
    company: "VinMotion (Hiện trạng 30/12/2026)",
    flagship: "Motion 2 và MiniMotion",
    proofOfDeployment: "5 bài báo IEEE 2026, giải Teleop VN-US, đồng trưng bày Qualcomm CES 2027, hậu thuẫn Vingroup.",
    marketingStrength: "Tốc độ R&D thần tốc, câu chuyện 3S vững chắc và hệ sinh thái thử nghiệm VinFast/Vinpearl/Vinmec.",
    vulnerability: "Trang web 0 biểu mẫu, 7 ngành không bấm được, trang MiniMotion trống, bản /vi/ lỗi ngôn ngữ.",
    vinmotionGapOrEdge: "Khoảng trống nằm ở năng lực đóng gói và xuất bản tài sản Product Marketing, không phải ở phần cứng.",
  },
];

export const BOTTLENECK_PIPELINE: BottleneckStep[] = [
  {
    phase: "1. Chốt kịch bản và kiểm tra thông số kỹ thuật",
    asIsDays: "3 đến 5 ngày",
    asIsReality: "Marketing gửi tài liệu qua lại bằng chat/email chờ kỹ sư R&D rà tay từng thông số DoF, tải trọng và bối cảnh an toàn.",
    dreamTime: "15 phút (0 credit)",
    dreamMechanism: "Cổng tiền kiểm vật lý Tầng 0 tự động đối chiếu Truth Table (29 DoF, 5 kg/15 kg, 330 Nm) trước khi gọi model sinh ảnh.",
  },
  {
    phase: "2. Chuyển robot đi quay hoặc dựng 3D/CAD bối cảnh ngành",
    asIsDays: "7 đến 14 ngày",
    asIsReality: "Chở robot 63 kg kèm kỹ sư an toàn tới nhà máy/khách sạn hoặc xếp hàng chờ nhóm 3D nội bộ render từng góc máy.",
    dreamTime: "2 đến 4 giờ",
    dreamMechanism: "Khóa ảnh studio Motion 2 ở node media, lặp theo 7 ngành sinh ảnh 16:9 bằng Seedream 5.5 và clip 4 giây bằng Veo 3.1 Lite.",
  },
  {
    phase: "3. Bản địa hóa đa ngôn ngữ và thu âm thuyết minh",
    asIsDays: "2 đến 5 ngày",
    asIsReality: "Thuê biên dịch và phòng thu bên ngoài cho bản Anh, Việt, Nhật, Đức; dễ sai thuật ngữ Physical AI và tốn công chỉnh lại.",
    dreamTime: "45 phút",
    dreamMechanism: "Lọc sạch chỉ dẫn diễn xuất [...] trước khi đưa vào Eleven v4 (giữ chi phí 5,7 đến 12,8 cr/bản thay vì đội 35,8x).",
  },
  {
    phase: "4. Phê duyệt liên phòng ban và đóng gói xuất bản",
    asIsDays: "2 đến 4 ngày",
    asIsReality: "Gửi tệp video nặng qua nhiều nhóm chat, mất dấu phiên bản đã được R&D duyệt và thiếu nhật ký kiểm toán tuân thủ.",
    dreamTime: "Trong ngày",
    dreamMechanism: "Đẩy qua luồng Yêu cầu phê duyệt 2 vai trò, xuất bộ đóng gói sẵn cho Drive, Canva, Zernio kèm nhật ký chuỗi băm.",
  },
];

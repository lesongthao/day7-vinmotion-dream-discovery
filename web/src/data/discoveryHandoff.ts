export interface DiscoveryQuestion {
  id: string;
  track: "Product Marketing" | "Kỹ thuật R&D" | "Kinh doanh và CES";
  question: string;
  hiddenIntent: string;
  expectedSignal: string;
}

export interface RiskItem {
  id: string;
  risk: string;
  likelihood: "Cao" | "Trung bình";
  impact: "Nghiêm trọng" | "Cao";
  earlyWarning: string;
  mitigation: string;
}

export const DISCOVERY_QUESTIONS: DiscoveryQuestion[] = [
  {
    id: "Q01",
    track: "Product Marketing",
    question: "Với Gian #4901 tại CES 2027 chỉ còn 6 ngày, hạng mục tài sản nào hiện đang bị trễ hoặc phải làm tay vất vả nhất?",
    hiddenIntent: "Chốt ngay đầu việc khẩn cấp nhất để chứng minh giá trị của Dream trong 48 giờ đầu.",
    expectedSignal: "Họ nhắc tới video LED, bản địa hóa đa ngôn ngữ hoặc tài liệu giải thích ứng dụng theo ngành cho khách Mỹ.",
  },
  {
    id: "Q02",
    track: "Product Marketing",
    question: "7 ảnh ngành trong mục Solutions trên trang chủ hiện do nhóm nào dựng và vì sao chưa mở thành 7 trang chi tiết kèm form đặt lịch?",
    hiddenIntent: "Xác nhận họ đã dùng AI tạo ảnh concept nhưng bị tắc ở khâu duyệt nội dung kỹ thuật và triển khai web.",
    expectedSignal: "Thừa nhận thiếu người đóng gói case study và sợ R&D bác bỏ nếu đưa số liệu không kiểm chứng.",
  },
  {
    id: "Q03",
    track: "Product Marketing",
    question: "Một bộ tài liệu chào hàng cho 1 ngành mới (ví dụ khách sạn hoặc an ninh) hiện mất bao nhiêu ngày từ lúc lên brief tới khi R&D duyệt xong?",
    hiddenIntent: "Định lượng chính xác đường cơ sở thời gian (14 đến 28 ngày) để làm thước đo ROI cho giai đoạn Pilot 30 ngày.",
    expectedSignal: "Xác nhận nút thắt lớn nhất nằm ở chờ quay robot 63 kg hoặc chờ render 3D và sửa đi sửa lại thông số.",
  },
  {
    id: "Q04",
    track: "Product Marketing",
    question: "Kế hoạch cập nhật trang MiniMotion (hiện mới có 3 clip hành lang) và bản tiếng Việt /vi/ đang nằm ở mức ưu tiên nào trong quý 1/2027?",
    hiddenIntent: "Đưa ra 2 chiến thắng nhanh (Quick Wins) ít rủi ro kỹ thuật để làm nóng đội ngũ dùng Dream ngay tuần 1.",
    expectedSignal: "Đội marketing cần làm gấp nhưng thiếu nhân lực sản xuất đồng thời với nhịp CES.",
  },
  {
    id: "Q05",
    track: "Kỹ thuật R&D",
    question: "Ba lỗi sai vật lý hoặc cơ khí nào khiến đội R&D từng phải bác bỏ bản nháp truyền thông nhiều nhất thời gian qua?",
    hiddenIntent: "Thu thập bộ quy tắc đỏ (ngoài 29 DoF, 5 kg/15 kg, 330 Nm, khớp eo/gối) để nạp thẳng vào cổng tiền kiểm Tầng 0.",
    expectedSignal: "Liệt kê chi tiết hình dáng bàn tay 5 ngón, tỷ lệ khớp, cáp kết nối hoặc nhầm tải nâng toàn thân 40 kg.",
  },
  {
    id: "Q06",
    track: "Kỹ thuật R&D",
    question: "Với tinh thần kiểm chứng trạng thái như bài báo SAVIOR tại IEEE 2026, đội R&D cần điều kiện tối thiểu nào để chấp nhận 1 ấn phẩm minh họa bằng AI?",
    hiddenIntent: "Chuyển R&D từ vị thế phản đối sang đồng thiết kế tiêu chuẩn kiểm duyệt trên Dream.",
    expectedSignal: "Yêu cầu khóa ảnh chụp studio thật, gắn nhãn minh bạch 'AI Concept Visualization' và tách rõ clip thực nghiệm với clip mô phỏng.",
  },
  {
    id: "Q07",
    track: "Kỹ thuật R&D",
    question: "Ai sẽ là kỹ sư đầu mối giữ quyền bấm Phê duyệt trên Dream để bảo đảm cơ chế kiểm soát 2 người độc lập vận hành thông suốt?",
    hiddenIntent: "Giải quyết triệt để điểm giới hạn của /approval (chặn tự duyệt) ngay trước ngày khởi chạy Pilot.",
    expectedSignal: "Chốt được tối thiểu 1 kỹ sư đại diện khối Phần cứng hoặc Physical AI tham gia danh sách phê duyệt.",
  },
  {
    id: "Q08",
    track: "Kỹ thuật R&D",
    question: "Kho ảnh studio sạch của Motion 2 (3 cấu hình) và MiniMotion hiện lưu ở đâu, có đủ góc mặt trước, nghiêng, lưng để khóa node media không?",
    hiddenIntent: "Kiểm tra nguyên liệu đầu vào cho kho /assets (tránh tình trạng brand/assets.json rỗng và tên UUID trần).",
    expectedSignal: "Xác nhận có bộ ảnh CAD/studio sạch để bàn giao nạp vào Playbook SKILL.md ngày đầu Pilot.",
  },
  {
    id: "Q09",
    track: "Kinh doanh và CES",
    question: "Trong 7 ngành trên website, 2 ngành nào đội BD và văn phòng Cypress, CA đang kỳ vọng chốt hợp đồng thử nghiệm sớm nhất trong 6 tháng tới?",
    hiddenIntent: "Thu hẹp phạm vi Pilot 30 ngày vào đúng 2 ngành có giá trị đơn hàng cao nhất thay vì làm dàn trải.",
    expectedSignal: "Thường tập trung vào Sản xuất/Kho vận (VinFast mở đường) và Dịch vụ khách sạn hoặc Tuần tra an ninh.",
  },
  {
    id: "Q10",
    track: "Kinh doanh và CES",
    question: "Khách hàng doanh nghiệp khi hỏi về mô hình RaaP/RaaS hoặc 3 bản M2Basic, M2Advanced, M2Ultra thường vướng câu hỏi kinh tế nào nhất?",
    hiddenIntent: "Kết nối manh mối từ JD Director of Robotics Solution với bộ tài liệu giải thích ROI và khác biệt cấu hình.",
    expectedSignal: "Khách hỏi về thời gian vận hành 24/7 (thay pin <60 giây), chi phí thay thế nhân công và lý do nâng cấp lên M2Ultra >500 TOPs.",
  },
  {
    id: "Q11",
    track: "Kinh doanh và CES",
    question: "Quy trình phân phối nội dung sang LinkedIn và YouTube hiện đi qua công cụ lên lịch nào, đội ngũ có dùng Google Drive và Canva làm trạm trung chuyển không?",
    hiddenIntent: "Xác nhận lối vòng thực tế cho việc Dream chưa có connector gốc LinkedIn và YouTube (dùng Drive, Canva, Zernio).",
    expectedSignal: "Xác nhận đội ngũ đã quen dùng Google Drive/Canva, sẵn sàng nhận gói xuất tự động mà không vướng rào cản kỹ thuật.",
  },
  {
    id: "Q12",
    track: "Kinh doanh và CES",
    question: "Sau khi chứng minh hiệu quả tại VinMotion, đơn vị nào trong hệ sinh thái (VinFast, Vinpearl, Vinmec) sẽ phối hợp truyền thông chung đầu tiên?",
    hiddenIntent: "Đặt nền móng sớm cho Sóng 3 (mở rộng từ 28.000 cr lên 95.000 đến 115.000 cr/tháng).",
    expectedSignal: "Xác nhận lộ trình đồng truyền thông cùng VinFast tại nhà máy và Vinpearl cho kịch bản lễ tân/dịch vụ.",
  },
];

export const RISK_MITIGATION_MATRIX: RiskItem[] = [
  {
    id: "RSK-01",
    risk: "Kỹ sư R&D phủ quyết toàn bộ ấn phẩm AI vì sai chi tiết cơ khí (bàn tay 5 ngón, tải 5 kg/15 kg)",
    likelihood: "Cao",
    impact: "Nghiêm trọng",
    earlyWarning: "Bản nháp bị trả về quá 2 lần hoặc kỹ sư từ chối ký duyệt trên hàng đợi /approval.",
    mitigation: "Khóa ảnh studio thật ở node media, ép cổng tiền kiểm Tầng 0 (0 cr) xuất PASS trước khi render và gắn cố định nhãn AI Concept Visualization.",
  },
  {
    id: "RSK-02",
    risk: "Vỡ ngân sách credit do lỗi lặp TTS (35,8x) hoặc điều phối chat tự do (27,1%)",
    likelihood: "Cao",
    impact: "Cao",
    earlyWarning: "Chi phí trung bình vượt 500 cr/ảnh hoặc hóa đơn tuần 1 chạm quá 40% hạn mức Pilot 28.000 cr.",
    mitigation: "Chuyển 80% sản lượng sang Workflow DAG cố định, chèn bước lọc sạch ký tự [...] trước Eleven v4 và lập dự toán theo giá sống thực đo.",
  },
  {
    id: "RSK-03",
    risk: "Hụt trải nghiệm đăng bài vì Dream thiếu connector gốc LinkedIn và YouTube",
    likelihood: "Trung bình",
    impact: "Cao",
    earlyWarning: "Đội marketing phản ánh phải tải tay từng tệp rồi đổi kích thước lại trước khi đăng B2B.",
    mitigation: "Thiết lập sẵn luồng xuất tự động theo đúng khung hình 16:9 / 9:16 sang Google Drive, Canva và cấu hình cầu nối Zernio ngay ngày 1.",
  },
  {
    id: "RSK-04",
    risk: "Sập Workflow giữa chừng do chạm trần Zod 50.000 ký tự hoặc lỗi nhánh if",
    likelihood: "Trung bình",
    impact: "Cao",
    earlyWarning: "Node Viết báo lỗi schema khi xử lý cùng lúc nhiều ngành hoặc cổng if luôn rẽ nhánh Không.",
    mitigation: "Dùng foreach tách từng ngành (<8.000 ký tự/lượt) và khóa đầu ra cổng tiền kiểm đúng duy nhất 1 từ PASS.",
  },
  {
    id: "RSK-05",
    risk: "Khủng hoảng niềm tin thị trường nếu nhầm lẫn giữa video thật và video minh họa AI",
    likelihood: "Trung bình",
    impact: "Nghiêm trọng",
    earlyWarning: "Đối tác hoặc cộng đồng Robotics Mỹ đặt nghi vấn về tính xác thực của cảnh quay tại CES 2027.",
    mitigation: "Tách bạch 2 kho tài sản: chỉ dùng video quay thật cho bằng chứng kỹ thuật/teleop; mọi tài sản Dream đều gắn nhãn minh họa rõ ràng (lề 5%) kèm nhật ký kiểm toán.",
  },
  {
    id: "RSK-06",
    risk: "Tê liệt phê duyệt hoặc trôi quy chuẩn vì chỉ cấp 1 tài khoản và lưu vào Ghi nhớ cá nhân",
    likelihood: "Trung bình",
    impact: "Cao",
    earlyWarning: "Tỷ lệ duyệt giữ nguyên 0% giống hiện trạng workspace gốc hoặc đầu ra giữa các nhân sự không đồng nhất.",
    mitigation: "Cấp tối thiểu 2 tài khoản độc lập (Marketing tạo, R&D duyệt), làm sạch kho /assets và đưa 100% quy chuẩn vào Playbook SKILL.md dùng chung.",
  },
];

export const HANDOFF_TO_DAY8 = {
  day8Url: "https://lesongthao.github.io/day8-vinmotion-dream-gtm-kit/",
  summary:
    "Toàn bộ bằng chứng kiểm toán thực địa vinmotion.net (8 ảnh), kiểm toán sống Vita Dream (10 ảnh + đơn giá thực), Truth Table phần cứng và Top 3 mũi nhọn giá trị của Day 7 là đầu vào trực tiếp cho Bộ công cụ Chốt Pilot Day 8.",
  artifactsTransferred: [
    "Hồ sơ 5 nhu cầu ẩn và ma trận 5 bên liên quan (quyền phủ quyết R&D)",
    "Bảng sự thật phần cứng Motion 1, Motion 2 (3 cấu hình) và MiniMotion khóa cho cổng tiền kiểm 0 cr",
    "Mô hình kinh tế 2 lớp thực đo (28.000 cr Pilot lên 115.000 cr/tháng sau 12 tháng)",
    "Danh sách 9 lỗ hổng thật của Dream kèm giải pháp đi vòng ngay lập tức để không lộ điểm yếu khi demo",
  ],
};

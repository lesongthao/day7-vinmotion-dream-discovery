# Day 7: Hồ sơ khám phá VinMotion và kiến trúc giá trị Vita Dream

Sản phẩm xây mới độc lập cho khách hàng **D1 VinMotion (Product Marketing - Humanoid Robotics)**, liên thông trực tiếp dữ liệu định lượng từ **Day 1 đến Day 6** và bàn giao hợp đồng `day7-vinmotion-discovery-contract/v1` sang **Day 8**.

- **Trang trực tuyến (GitHub Pages):** `https://lesongthao.github.io/day7-vinmotion-dream-discovery/`
- **Tệp Workflow mẫu:** `assets/day7/vinmotion-day7-discovery-workflow.json` (`9 bước / 8 cạnh`, đạt kiểm định chéo lược đồ `pam.workflow v1` Day 2)

## 4 phân khu chính
1. **Hồ sơ VinMotion:** Bảng sự thật phần cứng khóa cứng `Motion 2` (`29 DoF`, `63 kg`, tải đỉnh `15 kg`, thay pin nóng `< 60 giây`, `Qualcomm Dragonwing IQ9/IQ10`) và `MiniMotion` (`130 cm`), liên thông bằng chứng Day 1–6 và bản đồ 5 nhóm ra quyết định.
2. **Kiểm toán và Cơ hội:** 6 nút thắt sáng tạo tại VinMotion và ma trận 6 cơ hội (Top 3 mũi nhọn `24.000` đến `112.000 cr/tháng`).
3. **Câu hỏi và Rủi ro:** 10 câu hỏi khám phá có bộ lọc vai trò + đánh dấu tiến độ và 5 rủi ro triển khai.
4. **Workflow và Bàn giao:** Sơ đồ SVG 9 bước tương tác, nút tải JSON chuẩn `pam.workflow v1` và hợp đồng bàn giao Day 8.

## Chạy cục bộ và kiểm thử

```powershell
python -X utf8 -B -m vinmotion_discovery.build_artifacts
python -X utf8 -B -m pytest -v

cd web
npm ci
npm run build
```

# PLAYTEST — Vườn Bốn Mùa (Four Seasons Garden)

Ngày test: 2026-12-02 • File test: `index.html` (93.078 bytes / ~90,9 KB) • Môi trường: Node v24.20.0 (automated harness) & Google Chrome trên Windows.

## 1. Kiểm thử tự động bằng Node (8/8 bộ kiểm tra PASS)

1. **Cú pháp, kích thước & ngoại tuyến:**
   - `new Function(script)` trên JS trích từ `index.html`: **PASS** (0 lỗi cú pháp).
   - Quét URL ngoài (`http://` / `https://`) trong `index.html`: **0 URL ngoài** (100% self-contained).
   - Dung lượng `index.html`: **93.078 bytes** (~90,9 KB, đạt chuẩn `< 500 KB`).
2. **Khởi tạo & Nhiệm vụ:** 24 ô đất, 80 xu, 3 nhiệm vụ không trùng lặp, 6 loại cây, Năm 1 Ngày 1 mùa Xuân, nhận diện ngôn ngữ mặc định.
3. **Gieo hạt & Nước khởi điểm:** Gieo Cà rốt trừ 5 xu (80 → 75), `planted = 1`, nước khởi điểm `30` (để việc tưới nước, mưa và Vòi sen có ý nghĩa thực tế).
4. **Nâng cấp Bình tưới (Lv 1 → Lv 2 → Lv 3):**
   - Lv 1 tưới 1 ô; Lv 2 tưới 5 ô chữ `+`; Lv 3 tưới vùng `3×3` (9 ô) và khóa nâng cấp tối đa tại Lv 3.
5. **Trời mưa & Cộng hưởng Hướng dương:**
   - Thời tiết Mưa (`rain: true`) giữ ẩm 100% không bị tụt nước.
   - Cây trồng kề cạnh Hướng dương (`sunflower`) tăng trưởng nhanh hơn ~15% nhờ Solar Aura.
6. **Sâu bọ, Cây héo, Quest `earn`, Hạt Vàng & Thành tựu:**
   - Không thể thu hoạch cây héo (cả bấm ô đất lẫn phím `H`).
   - Nhiệm vụ `earn` đếm đúng phần xu kiếm thêm sau khi nhận quest (không tự hoàn thành khi `S.earned` đã cao).
   - Nút bật/tắt **✨ Hạt Vàng** tạo cây Vàng chính xác và trừ 1 Hạt Vàng; thu hoạch mở khóa thành tựu `first`, `gold` và ghi nhận vào Bộ sưu tập Vàng (`almanac`).
7. **Chống phá sản, Phím tắt, Tạm dừng & Reset:**
   - `< 5` xu và không còn cây sống → tự tặng +15 xu cứu trợ.
   - `Space` tưới đúng ô cây khô nhất; `P` tạm dừng chặn click ô đất & phím `1`–`6`; nút `↺ Chơi lại` dọn timer nhiệm vụ và reset `bestCombo` về 0.
8. **Tương thích ngược & Song ngữ (`VI ↔ EN`):**
   - Nạp save cũ `vuonBonMuaSaveV1` (ví dụ `canLv: 5`, `ach: ["level3", "level5"]`) → tự động clamp `canLv = 3` và migrate sang `["lv3", "lv5"]` an toàn.
   - Chuyển đổi tức thì tiếng Việt ↔ tiếng Anh cập nhật toàn bộ UI.

## 2. Kiểm thử thực tế trên trình duyệt

- **Trạng thái:** Người dùng đã chạy trực tiếp bản cập nhật trên Chrome (Windows) và xác nhận hoạt động ổn định.
- **Các điểm kiểm tra chính:**
  - Mở `index.html`, đóng hộp hướng dẫn, chuyển đổi 🇻🇳 VI / 🇬🇧 EN.
  - Bấm hoặc kéo chuột qua nhiều ô để gieo hạt, tưới nước, bắt sâu, thu hoạch; hiệu ứng `+xu` và particle hiển thị trên `#fxOverlay` không bị xóa mất giữa chừng.
  - Mua vật phẩm/nâng cấp ở Cửa hàng, kiểm tra âm thanh SFX & nhạc nền WebAudio, reload trang giữ nguyên dữ liệu `localStorage` (`vuonBonMuaSaveV1`).
  - Giao diện responsive: 6×4 trên desktop (`1280px`) và 4×6 trên mobile (`360px`).

## 3. Ghi chú cấu trúc nộp bài

- Giữ nguyên 1 file `index.html` duy nhất (0 URL ngoài), key `localStorage` `vuonBonMuaSaveV1`, không yêu cầu đăng nhập / ví / X.
- Có sẵn `LICENSE` (MIT), `.gitignore`, `README.md`, `PLAYTEST.md` và log phiên làm việc AI trong `transcripts/`.

# 🌱 Vườn Bốn Mùa — Four Seasons Garden

[![Make.Fun — Make the best gardening game](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![Rank](https://make.fun/badge/best-gardening-game-20261201-2200/AIVIETNAM-AIO-TPBINH/four-seasons-garden/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![Reward](https://make.fun/badge/best-gardening-game-20261201-2200/AIVIETNAM-AIO-TPBINH/four-seasons-garden/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

[Make the best gardening game on Make.Fun](https://make.fun/bounty/best-gardening-game-20261201-2200)

**Tiếng Việt | English below**

Một game làm vườn hoàn chỉnh, chơi ngay trên trình duyệt — không cần cài đặt, không cần mạng, không cần tài khoản.

A complete gardening game that runs in the browser — no install, no network, no account needed.

- **Tên game / Game title:** Vườn Bốn Mùa — Four Seasons Garden
- **Bounty:** Make.Fun — “Make the best gardening game” — $100 USDC
  - Link: https://make.fun/bounty/best-gardening-game-20261201-2200
  - Giải / Prizes: $100, trả 50 hạng — hạng 1: $20, hạng 2: $11, hạng 3: $7, …, hạng 50: $1
  - **Hạn nộp / Entries close: 05:00 thứ Năm 3/12/2026 (giờ Bangkok) = 2026-12-02T22:00:00Z**
- **Tác giả / Author:** Bình — https://github.com/AIVIETNAM-AIO-TPBINH
- **Giấy phép / Licence:** MIT (xem `LICENSE`)

## Cách chơi — How to play

1. **Chọn hạt giống** (Cà rốt, Cà chua, Dâu, Hướng dương, Bí ngô, Oải hương) rồi bấm vào **ô đất trống** để gieo.
2. **Tưới nước** 💧 — cây chỉ lớn khi còn nước. Trời mưa sẽ tự tưới.
3. **Diệt sâu** 🐛 / **nhổ cỏ** 🌿 kịp lúc — để lâu cây sẽ héo, phải dùng Xẻng dọn.
4. **Thu hoạch** 🧺 khi cây phát sáng vàng → bán lấy xu.
5. **Mua hạt mới, phân bón, vòi sen, bù nhìn, hạt Vàng** ở Cửa hàng. Lên cấp để mở cây hiếm.
6. **Mỗi 3 ngày đổi mùa** (Xuân → Hè → Thu → Đông). Mỗi mùa có 1 cây được +30% giá bán: Xuân–Dâu, Hè–Cà chua, Thu–Bí ngô, Đông–Oải hương.
7. **Nhiệm vụ** 🎯: 3 nhiệm vụ xoay vòng, hoàn thành được thưởng xu + XP. **Rương bí ẩn** 🎁 xuất hiện ngẫu nhiên — bấm để mở. **Hạt Vàng** ✨ hiếm (4% khi gieo) bán gấp 5 lần.

### Điều khiển — Controls

| Thao tác | Chuột / Cảm ứng | Bàn phím |
|---|---|---|
| Gieo / tưới / thu hoạch / dọn | Bấm vào ô đất | — |
| Chọn hạt 1–6 | Bấm thẻ hạt | `1`–`6` |
| Tưới cây khô nhất | — | `Space` |
| Thu hoạch tất cả cây chín | — | `H` |
| Tạm dừng / tiếp tục | Nút ⏸ | `P` |

### Cây trồng — Crops

| Cây | Mở ở cấp | Giá hạt | Giá bán | Thời gian lớn | XP |
|---|---|---|---|---|---|
| 🥕 Cà rốt / Carrot | 1 | 5 | 12 | 20s | 10 |
| 🍅 Cà chua / Tomato | 1 | 8 | 20 | 30s | 15 |
| 🍓 Dâu / Strawberry | 2 | 12 | 30 | 45s | 20 |
| 🌻 Hướng dương / Sunflower | 3 | 10 | 26 | 38s | 18 |
| 🎃 Bí ngô / Pumpkin | 4 | 20 | 55 | 60s | 30 |
| 🪻 Oải hương / Lavender | 5 | 15 | 42 | 50s | 25 |

Hệ thống khác: xu + XP + cấp (10+ cấp), combo thu hoạch liên tiếp (+2 xu mỗi combo), thành tựu, phân bón x2 tốc độ, vòi sen tự tưới, bù nhìn giảm 60% sâu bọ, lưu tự động (localStorage — đóng tab mở lại vẫn còn vườn).

## Cách chạy — How to run

Chỉ cần mở `game/index.html` trong thư mục `game/`. Không dùng CDN, font, ảnh hay mạng ngoài — mở offline vẫn chạy.

**Cách 1 — mở trực tiếp (nhanh nhất):**
Nhấp đúp vào `index.html`, hoặc kéo file vào trình duyệt.

**Cách 2 — chạy server local (khuyên dùng khi nộp bài / test):**
```bash
cd make-fun-gardening-game
python3 -m http.server 8000
# mở http://127.0.0.1:8000/
```

**Trong VS Code:** mở thư mục này, bấm chuột phải vào `index.html` → “Open with Live Server” (nếu đã cài Live Server), hoặc mở file trực tiếp.

## Cấu trúc file — Files

```
four-seasons-garden/
├── game/
│   └── index.html      # Toàn bộ game: HTML + CSS + JS trong 1 file, ~82 KB (bản viết lại 02/12)
├── main.ts             # Chương trình nộp bài: chép game/ + screenshots/ và viết dossier.json
├── vendor/
│   └── makefun-game.ts # Thư viện của kit Make.Fun (không sửa)
├── screenshots/        # 4 ảnh chụp thật của game đang chạy (1-garden, 2-harvest, 3-season, 4-start)
├── shots.json          # Danh sách các ảnh chụp và URL ?shot= tương ứng
├── README.md           # File này
├── LICENSE             # MIT
└── .makefun/
    └── owner.json      # Ví nhận thưởng
```

## Nộp bài Make.Fun — Submitting to Make.Fun

> ⚠️ **Đã nộp 1 lần và bị từ chối ở vòng kiểm tra transcript (02/12).** Bản nộp lại này viết lại game từ đầu (không dùng bản Antigravity) và làm lại theo đúng cấu trúc của kit (game/ + main.ts + screenshots/). Chỉ nộp khi đã chạy kiểm tra cục bộ và đạt hết.

1. **Tạo repo GitHub công khai (public)** — ví dụ `four-seasons-garden` — push toàn bộ thư mục này lên. Ghi lại **commit SHA** của lần push cuối, vì Make.Fun yêu cầu.
2. **Transcript bundle:** Make.Fun yêu cầu bằng chứng quá trình dùng AI (bản ghi / transcript). Lưu lại lịch sử làm việc với Muse / Antigravity (prompt + file đã tạo) để nộp kèm theo hướng dẫn trên trang bounty.
3. **Ví nhận thưởng:** cần **một ví Solana MỚI, riêng biệt** (Phantom hoặc Solflare) chỉ để nhận USDC từ Make.Fun. **Không dùng ví chính đang giữ tài sản.** Bình hiện chưa có ví — cần tạo ví mới trước khi nộp.
4. **Không cần tài khoản X** cho bounty này (game làm vườn chấm bằng giám khảo AI theo cặp, tỉ lệ thắng quyết định hạng). Các bounty khác của Make.Fun có thể yêu cầu X — bounty này thì không.
5. Kiểm tra lại trên trang bounty trước khi nộp: rules, số bài nộp tối đa mỗi ngày, và hạn **05:00 3/12/2026 giờ Bangkok**.

## Ghi chú kỹ thuật — Technical notes

- HTML/CSS/JS thuần, 1 file, ~82 KB, không có URL ngoài nào trong `game/index.html`.
- Âm thanh: tổng hợp bằng WebAudio (không có file nhạc). Nút 🔊 / 🎵 để bật–tắt.
- Hình ảnh: emoji + CSS, không có ảnh ngoài.
- Lưu game: `localStorage` key `vuonBonMuaSaveV1`. Nút ↺ Chơi lại sẽ xóa save (có hỏi xác nhận).
- Tương thích: Chrome / Edge / Firefox / Safari, desktop 1280px và mobile 360px, chuột + cảm ứng + bàn phím.

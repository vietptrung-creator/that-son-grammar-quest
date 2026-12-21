# BÀN GIAO DỰ ÁN · Back to Roots: Thất Sơn Grammar Quest

Bàn giao ngày 21/12/2026. Chủ dự án: **Lu** (thầy Phạm Trung Việt, THPT Ba Chúc, An Giang). Lu không rành kỹ thuật: hãy trả lời bằng tiếng Việt, gọi là "Lu", làm trực tiếp, giải thích bằng lời thường.

## 1. Đường link và tài khoản

| Thứ | Ở đâu |
|---|---|
| Game (link gửi học sinh) | https://vietptrung-creator.github.io/that-son-grammar-quest/ |
| Kho mã GitHub | https://github.com/vietptrung-creator/that-son-grammar-quest (nhánh `main`, GitHub Pages bật từ `main` / root) |
| Sheet **Ngân hàng câu hỏi** (ai có link đều xem được) | https://docs.google.com/spreadsheets/d/1xivI9aygEDow5zCeB4LUbK0wMstoAfaBnxA5RiStlgk/edit |
| Sheet **Kết quả học sinh** (riêng tư, chỉ Lu) | https://docs.google.com/spreadsheets/d/1QZM5iDx_Wr3M5AIHmPYNUfbeAaCsRHUYbsdVR2fdJ3c/edit |
| Apps Script nhận kết quả (gắn với Sheet kết quả) | https://script.google.com/home/projects/1RUAw44a1oWODZJk-e0W2BZA15y_8TAQzIIgxZt34e9aAaT1iLB7XS13V/edit |
| Link ứng dụng web Apps Script (đã ghi trong `config.js`) | https://script.google.com/macros/s/AKfycby11xPDiS9llKMsILDtW5y5PiegiYbC2MiHDs19l372YOCwrD9coPrEer6EN0c7vf_a/exec |

- Tài khoản GitHub: `vietptrung-creator`. Tài khoản Google sở hữu 2 Sheet và Apps Script: `viet.ptrung@gmail.com`.
- Tài khoản Claude mới cần **kết nối GitHub** (thêm kho `vietptrung-creator/that-son-grammar-quest`) và **kết nối Google Drive / Google Sheets** bằng đúng tài khoản Google trên thì mới sửa được mã và câu hỏi.
- Bản sao dự phòng: file `that-son-grammar-quest.zip` chứa toàn bộ mã, bộ câu hỏi dự phòng và mã Apps Script.

## 2. Game đang có gì (đều chạy thật)

1. **Màn chào**: HS chỉ nhập họ tên (đã bỏ ô Lớp và môn phái).
2. **Bản đồ 10 màn** (Ba Chúc → Núi Cấm): mới chơi được **màn 1 · Rừng tràm Trà Sư** (to be, quái Cò Trắng); màn 2–10 còn khóa.
3. **Chuỗi thử thách 15 ải**: Đồng A01–05 (30s/câu), Bạc A06–10 (40s), Vàng A11–15 (45s); 6 câu/lượt, 3 mạng, bí kíp trước mỗi ải.
4. **Phó bản** (thay "Vượt ải" cũ): ngữ pháp hỗn hợp, 100% trắc nghiệm, 15 câu/lượt bốc ngẫu nhiên:
   - câu 1–5 cơ bản (chọn đáp án), 6–10 trung cấp (bốc 2–3 câu tìm lỗi sai, còn lại chọn đáp án), 11–15 nâng cao (chọn mệnh đề hoàn thành câu);
   - 120s/câu, HS 5 tim, trùm 15 máu, đúng 3 câu liên tiếp tung Hổ Gầm;
   - mọi phó bản có câu đều mở sẵn, HS chọn tự do;
   - **bảng xếp hạng từng phó bản** (điểm cao nhất mỗi tên, bằng điểm thì ai nhanh hơn xếp trên).
   - Đã có câu: **PB1 Đồi Tức Dụp** (Dơi Hang Tức Dụp), **PB2 Cánh đồng thốt nốt** (Bù Nhìn Thốt Nốt), **PB3 Chợ nổi Long Xuyên** (Ghe Ma Chợ Nổi), **PB4 Búng Bình Thiên** (Cá Lóc Khổng Lồ). Mỗi phó bản 16 câu (5 co, 6 trung gồm 3 mc + 3 err, 5 cao).
   - Chưa có câu: PB5 Núi Ba Thê – Óc Eo (Tượng Đá Óc Eo), PB6 Cù lao Ông Hổ (Bóng Hổ Thử Thách). Đủ câu trong Sheet là tự mở.
5. **Đại chiến Vồ Bồ Hong** (trước gọi Vòng Extra, mã nhóm EX): mở khi thắng 3 phó bản; 15 câu dạng đề thi (p1 chọn đáp án, p2 tìm lỗi sai, p3 câu gần nghĩa khó); 60s/câu; đúng ≥12/15 nhận Đôi cánh Núi Cấm.
6. **Gửi kết quả tự động**: xong mỗi lượt, kết quả thành một dòng trong Sheet Kết quả (Thời điểm, Họ tên, Lớp (trống), Chế độ, Nhóm, Điểm, Tổng, Chi tiết, Thời gian, XP, Mã). Mất mạng thì lưu trên máy và gửi lại sau. Đã bỏ ô "mã kết quả" khỏi màn hình HS.
7. Phụ: Sổ săn quái, Quái quay lại (ôn cá nhân hóa màn 1), thẻ địa danh "An Giang in English", tiến hóa hổ (Hổ Con → … → Hổ Có Cánh), chuỗi ngày, XP.

## 3. Kiến trúc kỹ thuật

- Web tĩnh trên GitHub Pages, không build, không thư viện.
- `index.html`: CSS + khung giao diện. `js/game.js`: toàn bộ luật chơi, bọc trong `startGame(D)`. `js/data.js`: `loadData()` đọc Google Sheet qua gviz CSV (tab `CauHoi`, `BiKip`); nhóm nào thiếu hoặc lỗi thì dùng `data/cauhoi.json`, `data/bikip.json`.
- `config.js`: `SHEET_ID` và `SCRIPT_URL`.
- `apps-script/Code.gs`: `doPost` ghi kết quả vào tab `KetQua`; `doGet?bxh=PBn` trả bảng xếp hạng JSON. Sửa Code.gs thì phải **Triển khai → Quản lý tùy chọn triển khai → sửa → Phiên bản mới** để giữ nguyên link.
- Tiến độ HS lưu `localStorage` khóa `tsgq-v1`; hàng đợi kết quả: `tsgq-outbox`.
- **Mỗi lần sửa `js/*.js` hoặc `config.js`: đổi số `?v=` trên 3 thẻ script trong `index.html`** (hiện là `20261220i`), nếu không máy HS dùng bản cũ đến 10 phút.
- HS không gọi AI trực tiếp (điều khoản nhà cung cấp AI cấm người dưới 18 tuổi). AI chỉ dùng phía giáo viên.

## 4. Ngân hàng câu hỏi (Sheet tab CauHoi)

Cột: `ma | nhom | dang | cau_hoi | dap_an_dung | giai_thich | sai_1 | phan_hoi_1 | ma_loi_1 | sai_2 | phan_hoi_2 | ma_loi_2 | sai_3 | phan_hoi_3 | ma_loi_3 | vong`

- `nhom`: M1, A01–A15, EX, PB1–PB6. `dang`: `mc` (trắc nghiệm) hoặc `err` (tìm lỗi sai).
- `cau_hoi`: chỗ trống viết `___`. Dạng `err`: đúng 4 cụm trong `[ngoặc vuông]`; `dap_an_dung` là chữ A–D; `sai_1` ghi cách sửa.
- `vong`: M1 `luyen`/`trum`; EX `p1`/`p2`/`p3`; PB `co`/`trung`/`cao`.
- Tối thiểu: M1 10 luyện + 5 trùm; mỗi ải 6 câu; EX mỗi phần 5 câu; mỗi PB 5 `co` (mc) + `trung` (≥2 mc, ≥2 err, tổng ≥5) + 5 `cao` (mc).
- Hiện có: dòng 2–121 (M1, A01–A15, EX), 122–153 (PB1–PB2), 154–185 (PB3–PB4). Thêm câu mới thì ghi vào dòng trống tiếp theo, đồng thời cập nhật `data/cauhoi.json` để bộ dự phòng khớp.
- Tab BiKip: `nhom | bac | ten | cong_thuc (dòng cách bằng ||, **đậm**) | vi_du`. Tab HuongDan: hướng dẫn cho Lu.
- Mỗi phương án sai phải có lời giải thích riêng, tiếng Việt, ngắn, nói rõ vì sao sai. Không trùng câu với các nhóm khác.

## 5. Quyết định Lu đã chốt (đừng đổi nếu Lu không yêu cầu)

- Tên game "Back to Roots: Thất Sơn Grammar Quest"; Ông Hổ dẫn đường; HS là Hổ Con.
- 10 màn = Rừng tràm Trà Sư, Hồ Tà Pạ, Núi Tượng, Núi Két, Núi Nước, Núi Dài Năm Giếng, Núi Dài, Núi Cô Tô, Núi Sam (quái là **con sam biển**), Núi Cấm. Màn 1 quái là **cò trắng**.
- Phó bản: ngữ pháp **hỗn hợp** (không xoáy chủ đề, để không trùng 15 ải); 120s/câu; mở sẵn tất cả.
- Màn chào chỉ hỏi họ tên. Không hiện mã kết quả cho HS.
- Giao diện tối, núi đêm, pixel art, ưu tiên điện thoại; font Baloo 2 + Be Vietnam Pro.
- Lu muốn duyệt nội dung câu hỏi trong chat (hoặc trong Sheet) trước khi đưa vào game.

## 6. Việc còn dang dở / gợi ý tiếp theo

1. Soạn câu cho **PB5 Núi Ba Thê – Óc Eo** và **PB6 Cù lao Ông Hổ** (16 câu mỗi phó bản, đúng khuôn mục 4), vẽ hình trùm pixel 16×16 (thêm vào `SPR` trong `js/game.js`, sửa `spr` trong `PBS`).
2. Nội dung **màn 2–10** trên bản đồ (khuôn màn 1: thẻ lý thuyết, 6 mã lỗi, 10 câu luyện + 5 câu trùm, thẻ địa danh).
3. **Trang giáo viên** ("Đài quan sát Núi Cấm"): tổng hợp Sheet kết quả theo HS, điểm mạnh/yếu, AI nhận xét phía giáo viên.
4. Có thể thêm lại ô Lớp, hoặc thi đua theo nhóm, khi Lu muốn.

## 7. Câu mở đầu để dán vào tài khoản Claude mới

> Mình là Lu, giáo viên tiếng Anh THPT Ba Chúc. Mình đang làm game "Back to Roots: Thất Sơn Grammar Quest". Hãy đọc file BAN-GIAO.md và CLAUDE.md trong kho GitHub vietptrung-creator/that-son-grammar-quest (hoặc trong file zip mình gửi kèm) để nắm toàn bộ dự án, rồi tóm tắt lại cho mình trong 5 dòng. Sau đó mình muốn làm tiếp: [ghi việc muốn làm].

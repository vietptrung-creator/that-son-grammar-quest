# BÀN GIAO DỰ ÁN · Back to Roots: Thất Sơn Grammar Quest

Cập nhật ngày 22/12/2026 (đã có đủ 6 phó bản trên mạng). Chủ dự án: **Lu** (thầy Phạm Trung Việt, THPT Ba Chúc, An Giang). Lu không rành kỹ thuật: hãy trả lời bằng tiếng Việt, gọi là "Lu", làm trực tiếp giúp Lu chứ đừng bảo Lu tự làm, giải thích bằng lời thường.

## 0. ĐỌC TRƯỚC: việc đang dở dang

**Mã đã lên GitHub ngày 22/12/2026, phó bản 5 và 6 đã chơi được thật** (đã mở game kiểm tra: cả 6 phó bản đều hiện "Sẵn sàng", đúng tên và đúng hình trùm).

**Đã dựng lại đủ 15 ải** (12 câu mỗi ải). Ải 1–5 Lu đã duyệt; ải 6–15 đưa lên không qua duyệt theo ý Lu, Lu sẽ tự chơi rồi báo chỗ cần sửa.

Lưu ý chung cho về sau: game đọc Sheet trước, chỉ nhóm nào Sheet thiếu mới lấy từ `data/cauhoi.json`. Vậy nên khi thêm phó bản hay màn mới, **đẩy mã lên GitHub trước, chép câu vào Sheet sau** — làm ngược thì học sinh sẽ thấy nội dung mới với tên và hình của bản cũ.

## 1. Đường link và tài khoản

| Thứ | Ở đâu |
|---|---|
| Game (link gửi học sinh) | https://vietptrung-creator.github.io/that-son-grammar-quest/ |
| Kho mã GitHub | https://github.com/vietptrung-creator/that-son-grammar-quest (nhánh `main`, GitHub Pages bật từ `main` / root) |
| Sheet **Ngân hàng câu hỏi** (ai có link đều xem được) | https://docs.google.com/spreadsheets/d/1xivI9aygEDow5zCeB4LUbK0wMstoAfaBnxA5RiStlgk/edit |
| Sheet **Kết quả học sinh** (riêng tư, chỉ Lu) | https://docs.google.com/spreadsheets/d/1QZM5iDx_Wr3M5AIHmPYNUfbeAaCsRHUYbsdVR2fdJ3c/edit |
| Apps Script nhận kết quả (gắn với Sheet kết quả) | https://script.google.com/home/projects/1RUAw44a1oWODZJk-e0W2BZA15y_8TAQzIIgxZt34e9aAaT1iLB7XS13V/edit |
| Link ứng dụng web Apps Script (đã ghi trong `config.js`) | https://script.google.com/macros/s/AKfycby11xPDiS9llKMsILDtW5y5PiegiYbC2MiHDs19l372YOCwrD9coPrEer6EN0c7vf_a/exec |
| Bản sao dự phòng (zip) | Google Drive của `viet.ptrung@gmail.com`, file `that-son-grammar-quest-21-12-2026.zip` (bản 21/12, file bàn giao bên trong đã cũ) |

- Tài khoản GitHub: `vietptrung-creator`. Tài khoản Google sở hữu 2 Sheet, Apps Script và file zip: `viet.ptrung@gmail.com`.
- Tài khoản Claude mới cần **kết nối GitHub** (thêm kho `vietptrung-creator/that-son-grammar-quest`, nhớ tick đúng kho này ở trang GitHub hỏi chọn kho) và **kết nối Google Drive / Google Sheets** bằng đúng tài khoản Google trên.

### Lu đang dùng hai tài khoản Claude Pro

Hai tài khoản Claude **không nối với nhau được**: không chung trí nhớ, không chung lịch sử trò chuyện, không chung lượt dùng. Muốn hai bên hiểu nhau thì đi qua ba chỗ chung này:

- **Kho GitHub** giữ mã mới nhất.
- **File BAN-GIAO.md này** giữ hiện trạng. Làm xong việc gì thì cập nhật nó rồi đẩy lên GitHub.
- **Google Drive và 2 Sheet** giữ câu hỏi, kết quả và bản zip.

## 2. Game đang có gì

1. **Màn chào**: HS chỉ nhập họ tên (đã bỏ ô Lớp và môn phái).
2. **Bản đồ 10 màn** (Ba Chúc → Núi Cấm), mở sẵn cả 10, mỗi màn là một nhóm lỗi hay gặp trong đề THPT và V-ACT: thẻ lý thuyết + 6 lỗi, 10 câu luyện, 5 câu trùm (đúng 4/5 thì thắng), thẻ địa danh, nút sang ải tương ứng. Màn → ải: 1→3, 2→1, 3→2, 4→5, 5→4, 6→6+8, 7→7+10, 8→9+11, 9→12+13, 10→14+15.
3. **Chuỗi thử thách 15 ải**: Cơ bản A01–05 (30s/câu), Trung cấp A06–10 (40s), Cao cấp A11–15 (45s); 6 câu/lượt, 3 mạng, bí kíp trước mỗi ải, mở sẵn cả 15 ải (Lu bỏ khóa ngày 22/12/2026).
4. **Phó bản** (thay "Vượt ải" cũ): ngữ pháp hỗn hợp, 100% trắc nghiệm, 15 câu/lượt bốc ngẫu nhiên:
   - câu 1–5 cơ bản (chọn đáp án), 6–10 trung cấp (bốc 2–3 câu tìm lỗi sai, còn lại chọn đáp án), 11–15 nâng cao (chọn mệnh đề hoàn thành câu);
   - 120s/câu, HS 5 tim, trùm 15 máu, đúng 3 câu liên tiếp tung Hổ Gầm;
   - mọi phó bản có câu đều mở sẵn, HS chọn tự do;
   - **bảng xếp hạng từng phó bản** (điểm cao nhất mỗi tên, bằng điểm thì ai nhanh hơn xếp trên), lấy từ `doGet?bxh=PBn`, không phải sửa Apps Script khi thêm phó bản.
   - Đủ 6 phó bản, mỗi phó bản 16 câu (5 `co`, 6 `trung` gồm 3 mc + 3 err, 5 `cao`): **PB1 Đồi Tức Dụp** (Dơi Hang Tức Dụp), **PB2 Cánh đồng thốt nốt** (Bù Nhìn Thốt Nốt), **PB3 Chợ nổi Long Xuyên** (Ghe Ma Chợ Nổi), **PB4 Búng Bình Thiên** (Cá Lóc Khổng Lồ), **PB5 Núi Ba Thê – Óc Eo** (Tượng Đá Óc Eo), **PB6 Ngã ba sông Vàm Nao** (Cá Sấu 5 Chân).
5. **Đại chiến Vồ Bồ Hong** (trước gọi Vòng Extra, mã nhóm EX): mở sẵn (Lu bỏ khóa 22/12/2026); 15 câu dạng đề thi (p1 chọn đáp án, p2 tìm lỗi sai, p3 câu gần nghĩa khó); 60s/câu; đúng ≥12/15 nhận Đôi cánh Núi Cấm.
6. **Gửi kết quả tự động**: xong mỗi lượt, kết quả thành một dòng trong Sheet Kết quả (Thời điểm, Họ tên, Lớp (trống), Chế độ, Nhóm, Điểm, Tổng, Chi tiết, Thời gian, XP, Mã). Mất mạng thì lưu trên máy và gửi lại sau. Đã bỏ ô "mã kết quả" khỏi màn hình HS.
7. Phụ: Sổ săn quái, Quái quay lại (ôn cá nhân hóa màn 1), thẻ địa danh "An Giang in English", tiến hóa hổ (Hổ Con → … → Hổ Có Cánh), chuỗi ngày, XP.

## 3. Kiến trúc kỹ thuật

- Web tĩnh trên GitHub Pages, không build, không thư viện.
- `index.html`: CSS + khung giao diện. `js/game.js`: toàn bộ luật chơi, bọc trong `startGame(D)`. `js/data.js`: `loadData()` đọc Google Sheet qua gviz CSV (tab `CauHoi`, `BiKip`); nhóm nào thiếu hoặc lỗi thì dùng `data/cauhoi.json`, `data/bikip.json`.
- `config.js`: `SHEET_ID` và `SCRIPT_URL`.
- `apps-script/Code.gs`: `doPost` ghi kết quả vào tab `KetQua`; `doGet?bxh=PBn` trả bảng xếp hạng JSON. Sửa Code.gs thì phải **Triển khai → Quản lý tùy chọn triển khai → sửa → Phiên bản mới** để giữ nguyên link.
- Hình pixel 16×16 nằm trong `SPR` ở đầu `js/game.js`; mỗi phó bản trỏ tới một hình qua `spr` trong mảng `PBS`. Hình của PB5 là `statue`, PB6 là `croc` (đếm được 5 chân).
- Tiến độ HS lưu `localStorage` khóa `tsgq-v1`; hàng đợi kết quả: `tsgq-outbox`.
- `js/levels.js`: tên 10 màn, quái, 6 lỗi mỗi màn, thẻ địa danh. Hình quái nằm trong `SPR` ở `js/game.js`. Lỗi của HS lưu dạng `màn.lỗi` (ví dụ `3.4`).
- Khi mở, game tự so số `?v=` với bản trên mạng, thấy mới thì tự tải lại.
- **Mỗi lần sửa `js/*.js` hoặc `config.js`: đổi số `?v=` trên 4 thẻ script trong `index.html`** (hiện là `20261222f`), nếu không máy HS dùng bản cũ đến 10 phút.
- HS không gọi AI trực tiếp (điều khoản nhà cung cấp AI cấm người dưới 18 tuổi). AI chỉ dùng phía giáo viên.

## 4. Ngân hàng câu hỏi (Sheet tab CauHoi)

Cột: `ma | nhom | dang | cau_hoi | dap_an_dung | giai_thich | sai_1 | phan_hoi_1 | ma_loi_1 | sai_2 | phan_hoi_2 | ma_loi_2 | sai_3 | phan_hoi_3 | ma_loi_3 | vong`

- `nhom`: M1–M10, A01–A15, EX, PB1–PB6. `dang`: `mc` (trắc nghiệm) hoặc `err` (tìm lỗi sai).
- `cau_hoi`: chỗ trống viết `___`. Dạng `err`: đúng 4 cụm trong `[ngoặc vuông]`; `dap_an_dung` là chữ A–D; `sai_1` ghi cách sửa.
- `vong`: M1–M10 `luyen`/`trum`; EX `p1`/`p2`/`p3`; PB `co`/`trung`/`cao`.
- Tối thiểu: mỗi màn 10 luyện + 5 trùm (mc hoặc err), `ma_loi` B1–B6 là 6 lỗi của riêng màn đó; mỗi ải 6 câu; EX mỗi phần 5 câu; mỗi PB 5 `co` (mc) + `trung` (≥2 mc, ≥2 err, tổng ≥5) + 5 `cao` (mc).
- **Sheet khớp với `data/cauhoi.json`**: 441 câu ở dòng 2–442. Dòng 2–151 là M1–M10 (15 câu mỗi màn), 152–331 là 15 ải, 332–346 EX, 347–442 PB1–PB6. Tab BiKip: dòng 2–16 là 15 ải, 17–26 là thẻ lý thuyết M1–M10.
- Thêm câu mới thì ghi vào dòng trống tiếp theo, đồng thời cập nhật `data/cauhoi.json` để bộ dự phòng khớp.
- Tab BiKip: `nhom | bac | ten | cong_thuc (dòng cách bằng ||, **đậm**) | vi_du`. Tab HuongDan: hướng dẫn cho Lu.
- Mỗi phương án sai phải có lời giải thích riêng, tiếng Việt, ngắn, nói rõ vì sao sai. Không trùng câu với các nhóm khác.

## 5. Quyết định Lu đã chốt (đừng đổi nếu Lu không yêu cầu)

- Tên game "Back to Roots: Thất Sơn Grammar Quest"; Ông Hổ dẫn đường; HS là Hổ Con.
- 10 màn = Rừng tràm Trà Sư, Hồ Tà Pạ, Núi Tượng, Núi Két, Núi Nước, Núi Dài Năm Giếng, Núi Dài, Núi Cô Tô, Núi Sam (quái là **con sam biển**), Núi Cấm. Màn 1 quái là **cò trắng**. Quái các màn khác: rắn, voi, két, thủy quái, ma giếng, rồng, phượng, sam biển, Đại Vương Lỗi (Lu duyệt 22/12/2026).
- Phó bản 6 là **Ngã ba sông Vàm Nao**, trùm **Cá Sấu 5 Chân** (Lu đổi ngày 21/12/2026, thay cho "Cù lao Ông Hổ – Bóng Hổ Thử Thách").
- Phó bản: ngữ pháp **hỗn hợp** (không xoáy chủ đề, để không trùng 15 ải); 120s/câu; mở sẵn tất cả.
- Màn chào chỉ hỏi họ tên. Không hiện mã kết quả cho HS.
- Giao diện tối, núi đêm, pixel art, ưu tiên điện thoại; font Baloo 2 + Be Vietnam Pro.
- Lu muốn duyệt nội dung câu hỏi trong chat (hoặc trong Sheet) trước khi đưa vào game.

## 6. Việc còn dang dở / gợi ý tiếp theo

1. **Chỉnh 15 ải theo góp ý của Lu.** 15 điểm: 1 Thì đơn & tiếp diễn; 2 Thì hoàn thành & phối hợp thì; 3 Hòa hợp chủ–vị; 4 Mạo từ, lượng từ, đại từ; 5 Giới từ & cụm động từ; 6 Từ loại; 7 V-ing, to V, V nguyên mẫu; 8 Trật tự từ; 9 So sánh; 10 Bị động; 11 Liên từ, từ nối; 12 Mệnh đề quan hệ; 13 Rút gọn mệnh đề; 14 Câu điều kiện; 15 Tường thuật & viết lại câu.
2. Chỉnh 10 màn trên bản đồ theo góp ý của Lu (đã dựng đủ, đưa lên không qua duyệt từng câu).
4. Đài quan sát đã có (nhận xét tự động theo luật có sẵn, chưa dùng AI). Có thể thêm nhận xét bằng AI ở phía giáo viên khi Lu muốn.
5. Có thể thêm lại ô Lớp, hoặc thi đua theo nhóm, khi Lu muốn.

## 7. Câu mở đầu để dán vào tài khoản Claude mới

> Mình là Lu, giáo viên tiếng Anh THPT Ba Chúc. Mình đang làm game "Back to Roots: Thất Sơn Grammar Quest". Hãy đọc file BAN-GIAO.md và CLAUDE.md trong kho GitHub vietptrung-creator/that-son-grammar-quest (hoặc trong file zip mình gửi kèm, cũng có trên Google Drive của mình) để nắm toàn bộ dự án, rồi tóm tắt lại cho mình trong 5 dòng. Nhớ đọc kỹ mục 0 xem việc gì đang dở. Sau đó mình muốn làm tiếp: [ghi việc muốn làm].

## 8. Nhật ký phiên làm việc

- **21/12/2026** — Soạn 32 câu cho PB5 Núi Ba Thê – Óc Eo và PB6 Ngã ba sông Vàm Nao (16 câu mỗi phó bản, đúng khuôn mục 4, không trùng câu cũ). Vẽ 2 hình trùm pixel `statue` và `croc`. Đổi tên, trùm và mô tả PB6 trong `PBS`. Ghi 32 câu vào `data/cauhoi.json`, đổi `?v=` thành `20261221a`. Lu đã duyệt bộ câu. Chưa đẩy lên GitHub vì tài khoản Claude chưa nối được GitHub. Chép bản zip lên Google Drive.
- **22/12/2026** — Viết lại file bàn giao này cho khớp hiện trạng.
- **22/12/2026** — Viết lại file bàn giao. Nối được GitHub, đẩy 5 file lên nhánh `main`. Mở game thật kiểm tra: PB5 Núi Ba Thê – Óc Eo và PB6 Ngã ba sông Vàm Nao đã hiện "Sẵn sàng", hình trùm hiện đúng. Chưa chép 32 câu vào Sheet.
- **22/12/2026** — Đổi tên bậc thành Cơ bản, Trung cấp, Cao cấp (Lu đã thử tên tu tiên rồi bỏ). Sửa PB5-07, PB6-06. Dựng lại ải 1–5 (60 câu, 5 bí kíp), Lu đã duyệt. Đồng bộ Sheet, chép PB5–PB6 vào Sheet.
- **22/12/2026** — Dựng lại ải 6–15 (120 câu, 10 bí kíp), đưa lên thẳng theo yêu cầu của Lu.
- **22/12/2026** — Dựng đủ 10 màn bản đồ (150 câu, 9 quái mới, 10 thẻ địa danh), nối với 15 ải. Mở sẵn Đại chiến Vồ Bồ Hong. Thêm tự cập nhật bản mới.
- **22/12/2026** — Thêm Anh Hùng Bảng, Đài quan sát Núi Cấm (`giaovien.html`) và lưu tiến độ người chơi vào tab `NguoiChoi` của Sheet kết quả. `Code.gs` lên phiên bản triển khai 4, link giữ nguyên. Thêm tab `CaiDat` (tài khoản, mật khẩu, tên ẩn khỏi bảng). Chi tiết kỹ thuật ở `CLAUDE.md`.

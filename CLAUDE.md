# Back to Roots: Thất Sơn Grammar Quest

Game luyện ngữ pháp cho HS THPT Ba Chúc, An Giang. Chủ dự án: Lu (thầy Phạm Trung Việt), không rành kỹ thuật. Trả lời bằng tiếng Việt, gọi là "Lu".

## Kiến trúc
- Web tĩnh trên GitHub Pages, không build, không thư viện.
- `index.html`: CSS + markup. `js/game.js`: toàn bộ logic, bọc trong `startGame(D)`. `js/levels.js`: 10 màn bản đồ (quái, 6 lỗi, thẻ địa danh). `js/data.js`: `loadData()` đọc Google Sheet (gviz CSV, tab `CauHoi` và `BiKip`), từng nhóm thiếu câu thì dùng `data/*.json`.
- `config.js`: `SHEET_ID` (ngân hàng câu hỏi, chia sẻ ai có link đều xem) và `SCRIPT_URL` (Apps Script nhận kết quả, ghi vào Sheet kết quả riêng tư).
- Màn chào: HS chỉ nhập họ tên (Lu đã bỏ ô Lớp và môn phái; có thể thêm lại sau).
- Tiến độ HS lưu `localStorage` khóa `tsgq-v1`; hàng đợi kết quả chưa gửi: `tsgq-outbox`.
- Lưu tiến độ về Drive: mỗi máy có một **Mã Hổ** (`S.maho`, dạng `HO-XXXXXXXX`). `snapshot()` đi kèm mọi `report()` và khi HS rời trang; `Code.gs` ghi vào tab `NguoiChoi` (một dòng mỗi mã, XP thấp hơn không đè XP cao hơn). HS nhập Mã Hổ ở trang đầu để chơi tiếp trên máy khác.
- Anh Hùng Bảng (màn `s-ah`): `doGet?ah=tuan|tong`, máy chủ tự tính từ tab `KetQua` = tổng số câu đúng cao nhất ở từng màn/ải/phó bản/Đại chiến. Chỉ trả họ tên và điểm, KHÔNG BAO GIỜ trả Mã Hổ.
- Đài quan sát của thầy: `giaovien.html` + `js/giaovien.js`. Đăng nhập kiểm tra ở `Code.gs`; tài khoản, mật khẩu nằm ở tab `CaiDat` của Sheet kết quả (riêng tư). Kho này công khai: KHÔNG ghi mật khẩu, bản băm mật khẩu hay tên/điểm HS thật vào kho.
- Mọi chữ lấy từ Sheet kết quả là do người chơi gõ: luôn qua `esc()` trước khi đưa vào trang.
- HS không gọi AI trực tiếp (điều khoản nhà cung cấp AI cấm người dưới 18 tuổi).

## Ngân hàng câu hỏi (Sheet tab CauHoi)
Cột: ma, nhom (M1–M10 / A01–A15 / EX / PB1–PB6), dang (mc / err), cau_hoi (___ là chỗ trống; err dùng 4 cụm [ngoặc vuông]), dap_an_dung (err: chữ A–D), giai_thich, sai_1/phan_hoi_1/ma_loi_1 … sai_3, vong (M1–M10: luyen/trum; EX: p1/p2/p3; PB: co/trung/cao).
Tối thiểu: mỗi màn M1–M10 10 luyện + 5 trùm (mc/err, ma_loi B1–B6); mỗi ải 6 câu; EX mỗi phần 5 câu; mỗi PB 5 co (mc) + trung (≥2 mc, ≥2 err, tổng ≥5) + 5 cao (mc, chọn mệnh đề). Tab BiKip: nhom, bac, ten, cong_thuc (dòng cách bằng ||, **đậm**), vi_du.

## Bàn giao
Xem BAN-GIAO.md: đường link, tài khoản, hiện trạng và việc còn dang dở.

## Thiết kế đã chốt
- 10 màn = 10 địa danh: Trà Sư, Hồ Tà Pạ, Núi Tượng, Núi Két, Núi Nước, Núi Dài Năm Giếng, Núi Dài, Núi Cô Tô, Núi Sam (quái: con sam biển), Núi Cấm. Màn 1 quái Cò Trắng.
- Ông Hổ dẫn đường; HS tiến hóa Hổ Con → Hổ Tơ → Hổ Săn → Hổ Chiến → Chúa Sơn Lâm → Hổ Có Cánh.
- 15 ải: Cơ bản (A01–05, 30s), Trung cấp (A06–10, 40s), Cao cấp (A11–15, 45s); 6 câu/lượt (bốc từ 12 câu), 3 mạng, mở sẵn cả 15 ải.
- Đại chiến Vồ Bồ Hong (trước gọi Vòng Extra, mã nhóm EX): mở sẵn; 5 câu mỗi phần p1 chọn đáp án, p2 tìm lỗi sai, p3 câu gần nghĩa (khó, cả 4 phương án đúng ngữ pháp); 60s/câu; ≥12/15 nhận Đôi cánh.
- Phó bản (thay Vượt ải, code VA cũ còn nhưng không có lối vào): 6 phó bản trong PBS (js/game.js): PB1 Đồi Tức Dụp (Dơi Hang Tức Dụp), PB2 Cánh đồng thốt nốt (Bù Nhìn Thốt Nốt), PB3 Chợ nổi Long Xuyên, PB4 Búng Bình Thiên, PB5 Núi Ba Thê – Óc Eo (Tượng Đá Óc Eo, sprite `statue`), PB6 Ngã ba sông Vàm Nao (Cá Sấu 5 Chân, sprite `croc`). Cả 6 phó bản đã đủ 16 câu.
  Ngữ pháp hỗn hợp, 100% trắc nghiệm: câu 1–5 cơ bản chọn đáp án; 6–10 trung cấp, mỗi lượt bốc 2–3 câu tìm lỗi sai, còn lại chọn đáp án; 11–15 nâng cao chọn mệnh đề hoàn thành câu. 120s/câu, 5 tim, trùm 15 máu, Hổ Gầm khi đúng 3 câu liên tiếp. Mọi phó bản đã có câu đều mở sẵn, HS chọn tự do.
  Bảng xếp hạng mỗi phó bản: Apps Script doGet ?bxh=PBn trả điểm cao nhất mỗi tên (bằng điểm thì ít giây hơn xếp trên).
- Giao diện: tối, núi đêm, pixel art; font Baloo 2 + Be Vietnam Pro; ưu tiên điện thoại.
- Sau mỗi lần sửa config.js hoặc js/*.js, đổi số `?v=` trên các thẻ script trong index.html để trình duyệt HS không dùng bản cũ.

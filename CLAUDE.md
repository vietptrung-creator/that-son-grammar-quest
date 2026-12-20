# Back to Roots: Thất Sơn Grammar Quest

Game luyện ngữ pháp cho HS THPT Ba Chúc, An Giang. Chủ dự án: Lu (thầy Phạm Trung Việt), không rành kỹ thuật. Trả lời bằng tiếng Việt, gọi là "Lu".

## Kiến trúc
- Web tĩnh trên GitHub Pages, không build, không thư viện.
- `index.html`: CSS + markup. `js/game.js`: toàn bộ logic, bọc trong `startGame(D)`. `js/data.js`: `loadData()` đọc Google Sheet (gviz CSV, tab `CauHoi` và `BiKip`), từng nhóm thiếu câu thì dùng `data/*.json`.
- `config.js`: `SHEET_ID` (ngân hàng câu hỏi, chia sẻ ai có link đều xem) và `SCRIPT_URL` (Apps Script nhận kết quả, ghi vào Sheet kết quả riêng tư).
- Màn chào: HS nhập họ tên và chọn 1 trong 5 môn phái (Thất Sơn Phái, Tràm Xanh Môn, Thốt Nốt Môn, Hậu Giang Bang, Óc Eo Phái); lưu ở S.cls, gửi trong trường `lop`, cột "Môn phái" ở Sheet kết quả.
- Tiến độ HS lưu `localStorage` khóa `tsgq-v1`; hàng đợi kết quả chưa gửi: `tsgq-outbox`.
- HS không gọi AI trực tiếp (điều khoản nhà cung cấp AI cấm người dưới 18 tuổi).

## Ngân hàng câu hỏi (Sheet tab CauHoi)
Cột: ma, nhom (M1 / A01–A15 / EX), dang (mc / err), cau_hoi (___ là chỗ trống; err dùng 4 cụm [ngoặc vuông]), dap_an_dung (err: chữ A–D), giai_thich, sai_1/phan_hoi_1/ma_loi_1 … sai_3, vong (M1: luyen/trum; EX: p1/p2/p3).
Tối thiểu: M1 10 luyện + 5 trùm; mỗi ải 6 câu; EX mỗi phần 5 câu. Tab BiKip: nhom, bac, ten, cong_thuc (dòng cách bằng ||, **đậm**), vi_du.

## Thiết kế đã chốt
- 10 màn = 10 địa danh: Trà Sư, Hồ Tà Pạ, Núi Tượng, Núi Két, Núi Nước, Núi Dài Năm Giếng, Núi Dài, Núi Cô Tô, Núi Sam (quái: con sam biển), Núi Cấm. Màn 1 quái Cò Trắng.
- Ông Hổ dẫn đường; HS tiến hóa Hổ Con → Hổ Tơ → Hổ Săn → Hổ Chiến → Chúa Sơn Lâm → Hổ Có Cánh.
- 15 ải: Đồng (A01–05, 30s), Bạc (A06–10, 40s), Vàng (A11–15, 45s); 6 câu/lượt, 3 mạng.
- Vòng Extra: mở sau khi vượt ải (≥10/15); 5 câu mỗi phần p1 chọn đáp án, p2 tìm lỗi sai, p3 câu gần nghĩa (khó, cả 4 phương án đúng ngữ pháp); 60s/câu; ≥12/15 nhận Đôi cánh.
- Kế hoạch: đổi "Vượt ải" thành "Phó bản": nhiều địa danh phụ, mỗi phó bản một trùm, 15 câu cơ bản → nâng cao, nhiều dạng câu hỏi.
- Giao diện: tối, núi đêm, pixel art; font Baloo 2 + Be Vietnam Pro; ưu tiên điện thoại.
- Sau mỗi lần sửa config.js hoặc js/*.js, đổi số `?v=` trên các thẻ script trong index.html để trình duyệt HS không dùng bản cũ.

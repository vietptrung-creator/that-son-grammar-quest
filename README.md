# Back to Roots: Thất Sơn Grammar Quest

Game luyện ngữ pháp tiếng Anh cho học sinh THPT Ba Chúc (An Giang). Học sinh hóa thân Hổ Con, đi qua các địa danh An Giang, hạ quái lỗi để lên Núi Cấm.

## Các phần của game
- **Màn 1 · Rừng tràm Trà Sư**: to be và trật tự câu (màn 2–10 đang xây dựng)
- **Chuỗi thử thách 15 ải**: Luyện Khí (cơ bản), Trúc Cơ (trung cấp), Kim Đan (nâng cao)
- **Vượt ải**: 15 câu, mỗi ải 1 câu
- **Vòng Extra · Thử lửa Núi Cấm**: 15 câu dạng đề thi

## Sửa câu hỏi
Câu hỏi nằm trong Google Sheet **"Thất Sơn Grammar Quest – Ngân hàng câu hỏi"** (mã ghi trong `config.js`). Xem trang **HuongDan** trong Sheet. Sửa xong, học sinh tải lại trang là thấy câu mới. Nếu Sheet lỗi, game dùng bộ câu mặc định trong thư mục `data/`.

## Nhận kết quả học sinh
Dán `apps-script/Code.gs` vào Apps Script của Sheet kết quả, triển khai thành ứng dụng web, rồi dán link vào `SCRIPT_URL` trong `config.js`.

## Cấu trúc
| File | Nội dung |
|---|---|
| `index.html` | Giao diện, màu sắc |
| `js/game.js` | Luật chơi |
| `js/data.js` | Đọc câu hỏi từ Google Sheet |
| `config.js` | Mã Sheet và link nhận kết quả |
| `data/` | Bộ câu hỏi dự phòng |
| `apps-script/Code.gs` | Mã nhận kết quả |

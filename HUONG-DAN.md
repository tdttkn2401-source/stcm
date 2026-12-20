# Cách thêm nội dung

Trang không cần build: chỉ thêm/sửa file rồi `git push`, GitHub Pages tự cập nhật sau 1–2 phút.

## Thêm một bài viết

1. Viết nội dung bằng Markdown vào `bai-viet/<ten-bai>.md` (tên file không dấu, nối bằng gạch ngang).
   Ảnh để trong `bai-viet/anh/` và chèn bằng `![mô tả](anh/ten-anh.jpg)`.
2. Thêm một dòng vào `du-lieu/bai-viet.json`:

```json
{"bai":[
  {"slug":"ten-bai","tieu_de":"Tiêu đề bài","ngay":"2026-12-21","tuan":17,"the":["AI","Tin học"],"tom_tat":"Một hai câu giới thiệu."}
]}
```

- `slug` trùng với tên file `.md` (không có đuôi).
- `ngay` theo dạng năm-tháng-ngày. `tuan`, `the`, `tom_tat` có thể bỏ.

## Thêm lịch chuyên môn một tuần

Thêm một tuần vào `du-lieu/lich-chuyen-mon.json`:

```json
{"tuan":[
  {"so":17,"tu":"2026-12-21","den":"2026-12-27","ghi_chu":"(không bắt buộc)",
   "muc":[
     {"ngay":"2026-12-23","gio":"14h00","noi_dung":"Sinh hoạt tổ chuyên môn","thanh_phan":"Toàn tổ","dia_diem":"Phòng họp"}
   ]}
]}
```

- `thanh_phan`, `dia_diem`, `ghi_chu` có thể bỏ (hiện ở cột Ghi chú).
- `nguoi`: danh sách người phụ trách, hiện thành nhãn màu, ví dụ `["Thầy Tuấn","Cô Hương"]`.
- `lien_ket`: link cho chữ ở cột Công việc, tính từ gốc trang, ví dụ `"ai/"` hoặc `"bai-viet/xem.html?b=ten-bai"`.
- Tuần không có số (tuần kiểm tra, nghỉ Tết): thêm `"ten":"Tuần kiểm tra cuối kì I"`.
- Các mục cùng một ngày giữ đúng thứ tự trong file (viết sáng trước, chiều sau).
- Lịch tuần hiển thị dạng bảng: Ngày | Buổi | Công việc | Phụ trách | Ghi chú.
- Trang chủ tự hiện tuần đang diễn ra (hoặc tuần sắp tới gần nhất).

## Lịch dạy AI

Dữ liệu nằm trong `ai/lich.js` (mảng `DATA` và tên bài `BAI`).

## Khi sửa chung.css / chung.js

Tăng số `?v=` trong các thẻ `<link>`/`<script>` ở mọi trang để trình duyệt không dùng bản cũ.

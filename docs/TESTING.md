# Checklist kiểm thử trước khi nộp

Trạng thái bàn giao: cú pháp JS/JSX đã kiểm tra; kiểm thử end-to-end chưa chạy (không có MongoDB Server hoặc kết nối npm trong môi trường tạo file).

| ID | Thao tác | Kết quả mong đợi |
|---|---|---|
| TC01 | Đăng ký email mới, mật khẩu >=8 ký tự | Student được tạo, vào dashboard |
| TC02 | Đăng ký trùng email / sai mật khẩu login | 409 / 401, hiển thị lỗi |
| TC03 | Student gọi POST /courses | 403 |
| TC04 | Teacher tạo, sửa, xóa lớp thử | Danh sách cập nhật |
| TC05 | Teacher thêm PDF, video, bài đọc | Hiện đúng loại; video mở tab mới |
| TC06 | Student chưa ghi danh mở chi tiết bằng API | 403 |
| TC07 | Ghi danh hai lần | Một enrollment |
| TC08 | Student tải PDF và đánh dấu đã học | File tải được, tiến độ tăng |
| TC09 | Student nộp text/file, nộp lần hai | Bài lưu; lần hai bị từ chối |
| TC10 | Teacher chấm 9/10, Student xem điểm | Hiển thị 9/10 và nhận xét |
| TC11 | Chấm 11/10 hoặc nộp quá hạn | 400 |
| TC12 | Admin khóa/mở tài khoản | Tài khoản bị chặn, sau mở truy cập lại |
| TC13 | Admin CRUD danh mục, xóa danh mục đang dùng | CRUD thành công; đang dùng trả 409 |
| TC14 | Teacher khác truy cập lớp/bài nộp | 403 |
| TC15 | Reload dashboard, thử viewport 390 px | Phiên duy trì; giao diện thích ứng |

Thực hiện `npm test`, `npm run build` và kiểm tra giao diện trên trình duyệt. Chụp lại màn hình thực tế theo các bước trong README rồi thay ảnh minh họa offline trong báo cáo Word trước khi xuất PDF nộp.

# REST API — /api

Header: `Authorization: Bearer <JWT>` cho mọi route trừ health/login/register. JSON mặc định; upload dùng `multipart/form-data` (field file). Admin/Teacher/Student viết tắt A/T/S. Teacher chỉ quản lý lớp mình; Student phải ghi danh trước khi đọc nội dung, tải tài liệu hoặc nộp bài.

| Method | Endpoint | Quyền | Body chính / kết quả |
|---|---|---|---|
| GET | /health | Public | status |
| POST | /auth/register | Public | name, email, password → token, user (Student) |
| POST | /auth/login | Public | email, password → token, user |
| GET | /auth/me | A/T/S | user hiện tại |
| GET | /categories | A/T/S | danh mục |
| POST | /categories | A | name, description |
| PUT | /categories/:id | A | name, description |
| DELETE | /categories/:id | A | chỉ nếu chưa dùng |
| GET | /users | A | danh sách tài khoản |
| PATCH | /users/:id | A | locked boolean hoặc role teacher/student |
| GET | /courses | A/T/S | danh sách theo vai trò |
| POST | /courses | T | title, description, category (ObjectId), status |
| GET | /courses/:id | A/T/S | course, materials, assignments, enrollment, submissions |
| PUT | /courses/:id | T | title, description, category, status |
| DELETE | /courses/:id | T | xóa lớp và dữ liệu liên quan |
| POST | /courses/:id/enroll | S | ghi danh lớp đang mở |
| GET | /courses/:id/students | T | danh sách ghi danh |
| POST | /courses/:id/materials/:mid/complete | S | đánh dấu đã học |
| POST | /courses/:id/materials | T | multipart: title, type=pdf/video/reading, content hoặc file |
| GET | /materials/:mid/download | A/T/S | tệp PDF, kiểm tra quyền lớp |
| POST | /courses/:id/assignments | T | title, description, dueDate ISO, maxScore |
| POST | /assignments/:aid/submissions | S | multipart: text và/hoặc file |
| GET | /assignments/:aid/submissions | T | danh sách bài nộp |
| PATCH | /submissions/:sid/grade | T | score (number), feedback |
| GET | /submissions/:sid/download | T/S | file bài nộp theo quyền |

HTTP: 200 thành công; 201 tạo mới; 400 dữ liệu không hợp lệ; 401 JWT sai hoặc thiếu; 403 không đủ quyền/tài khoản khóa; 404 không tồn tại; 409 trùng dữ liệu; 429 quá nhiều yêu cầu xác thực; 500 lỗi máy chủ. Lỗi JSON `{ "message": "..." }`.

# Online Classroom — MERN Stack

Đồ án cuối kỳ Lập trình Web: hệ thống lớp học trực tuyến bằng MongoDB, Express 5, React 18 (Vite), Node.js. Giao diện tiếng Việt, responsive, React Context và Hooks. API phân quyền JWT, bcrypt, Mongoose, Multer.

## 1. Chuẩn bị (Windows / macOS / Linux)

- Node.js 22 LTS hoặc 20.19+, npm, Git, VS Code.
- MongoDB Community Server chạy local cổng 27017, hoặc MongoDB Atlas với URI hợp lệ. MongoDB Compass chỉ là giao diện, không thay thế MongoDB Server.
- Mở **thư mục online-classroom** (chứa package.json) trong VS Code. Mở Terminal tại thư mục đó.

## 2. Cài đặt và chạy

```bash
npm install
```

Tạo file `backend/.env` từ `backend/.env.example`:

PowerShell:
```powershell
Copy-Item backend/.env.example backend/.env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

macOS/Linux: `cp backend/.env.example backend/.env` và chạy lệnh node tương tự. Mở `backend/.env`, thay `JWT_SECRET` bằng chuỗi vừa tạo. `MONGO_URI` mặc định là `mongodb://127.0.0.1:27017/online_classroom`; nếu dùng Atlas hãy thay URI, cấp quyền IP và tạo database user. Không chia sẻ URI có mật khẩu.

```bash
npm run seed
npm run dev
```

Mở http://localhost:5173. API: http://localhost:5000/api/health (trả `{"status":"ok"}`). Giữ terminal chạy. `Ctrl+C` để dừng. Nếu PowerShell chặn npm.ps1, dùng `npm.cmd` thay `npm` hoặc đổi Terminal sang Command Prompt.

### Tài khoản mẫu (chỉ dùng local, không dùng trên máy chủ công khai)

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Admin | admin@demo.vn | Demo@12345 |
| Teacher | teacher@demo.vn | Demo@12345 |
| Student | student@demo.vn | Demo@12345 |

Seed tạo 3 lớp, 2 danh mục, 2 tài liệu, 1 bài tập, 1 ghi danh và bài đã chấm mẫu. Chạy lại seed không ghi đè tài khoản hiện có hoặc dữ liệu đã chỉnh sửa. Đăng ký công khai chỉ tạo Student; Admin đổi vai trò của tài khoản chưa có lớp/ghi danh thành Teacher. Không thể khóa hoặc đổi vai trò Admin. Không đưa tài khoản demo lên môi trường công khai.

### Chạy bản build
```bash
npm run build
npm start
```
Truy cập http://localhost:5000. Dữ liệu và tệp tải lên lưu tại MongoDB và `backend/uploads/` tương ứng. Đổi `CLIENT_ORIGIN` khi triển khai khác origin; mặc định dev dùng Vite proxy.

## 3. Tính năng và kịch bản thuyết trình

1. Admin đăng nhập, tạo danh mục, xem tài khoản, khóa/mở khóa; đăng ký một sinh viên mới và cấp vai trò Teacher nếu cần.
2. Teacher đăng nhập, tạo lớp mới, sửa lớp, thêm bài đọc/PDF/video link, tạo bài tập có hạn nộp trong tương lai, xem danh sách ghi danh. Thử xóa một lớp thử không chứa dữ liệu quan trọng.
3. Student đăng ký hoặc đăng nhập, tìm lớp, ghi danh, vào lớp, tải PDF, đọc tài liệu và đánh dấu đã học; tiến độ = tài liệu đã học / tổng tài liệu. Nộp văn bản hoặc file cho bài mới.
4. Teacher mở bài tập, xem bài nộp, chấm điểm và nhận xét. Student đăng nhập lại, vào tab Bài tập để xem điểm. Bài nộp chỉ một lần; không nộp sau hạn.
5. Admin khóa sinh viên thử; kiểm tra tài khoản bị từ chối đăng nhập/API, sau đó mở khóa.

## 4. Kiến trúc và API

- `backend/routes`: định tuyến; `controllers`: nghiệp vụ; `models`: 7 Mongoose schema; `middleware`: xác thực, phân quyền, upload.
- `frontend/src/context`: phiên đăng nhập; `components`: giao diện; `services`: gọi REST API; `App.jsx`: điều phối nghiệp vụ.
- `docs/API.md`: danh sách endpoint và dữ liệu. `docs/TESTING.md`: kịch bản kiểm thử. `docs/screenshots/`: ảnh render component bằng dữ liệu minh họa offline, **không phải kết quả chạy MERN**.
- Upload tối đa 10 MB; PDF cho tài liệu; PDF, TXT, DOCX, ZIP cho bài nộp. Link video HTTP/HTTPS. Tệp được tải qua API có xác thực; không public uploads.

## 5. Kiểm thử

```bash
npm test
```
Cần MongoDB chạy local. Test tự tạo database tên `oc_test_...`, chạy luồng API và xóa database test khi kết thúc; không đụng database chính. Có thể đặt `TEST_MONGO_URI` để dùng server khác. `npm run build` kiểm tra build frontend. Tại thời điểm bàn giao: kiểm tra cú pháp Node và JSX đã qua; npm registry không truy cập được và MongoDB Server không có trong môi trường tạo file, vì vậy chưa chạy npm install/build/test hay xác nhận API thực tế. Hãy chạy trên máy trước khi nộp.

## 6. Đưa lên GitHub

Tạo repository `online-classroom` trên GitHub (không khởi tạo README nếu đã có ở local), sau đó trong thư mục gốc:

```bash
git init
git add .
git status --short
git commit -m "Initial MERN Online Classroom project"
git branch -M main
git remote add origin https://github.com/TEN_GITHUB/online-classroom.git
git push -u origin main
```
Thay `TEN_GITHUB` bằng username thật. Đảm bảo không xuất hiện `.env`, `node_modules`, `backend/uploads` trong danh sách staged. `git check-ignore backend/.env backend/uploads/example.pdf node_modules/example` để xác nhận. Nếu repo private, mời giảng viên qua Settings → Collaborators. Dán link repo thật vào báo cáo rồi xuất PDF.

## 7. Xử lý lỗi phổ biến

- `ECONNREFUSED 127.0.0.1:27017`: khởi động MongoDB Server hoặc sửa URI. Compass không tự chạy server.
- `EADDRINUSE`: đóng ứng dụng dùng cổng 5000/5173; nếu đổi cổng API, sửa Vite proxy tương ứng.
- `Cannot find module`: chạy `npm install` tại thư mục gốc; kiểm tra Node và Internet.
- JWT lỗi: tạo secret đủ dài, kiểm tra `.env` ở backend, khởi động lại rồi đăng nhập.
- Seed chạy nhưng login sai: email đã tồn tại từ trước, seed không reset mật khẩu. Dùng database mới nếu cần demo sạch.

## 8. Giới hạn và hướng phát triển

Bản đồ án chạy local; không có livestream, quên mật khẩu, email, chat hay lưu trữ cloud. Xóa khóa học xóa dữ liệu liên quan theo nhiều thao tác, chưa dùng MongoDB transaction; không xóa dữ liệu thật khi đang có người dùng đồng thời. MIME/extension kiểm tra cơ bản, chưa có antivirus. Khi triển khai công khai cần HTTPS, quản lý phiên an toàn hơn, quét tệp, sao lưu, rate limit diện rộng và thay tài khoản mẫu. Không có yêu cầu Bootstrap bắt buộc: dùng CSS responsive tự viết để giảm phụ thuộc.

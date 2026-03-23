# Kids Learning App

Ứng dụng web HTML/CSS/JS thuần giúp trẻ em (lớp chuẩn bị vào lớp 1 hoặc tiểu học) học Tiếng Việt và Toán Cơ Bản một cách dễ dàng, trực quan.

## Tính năng

1. **Học bảng chữ cái**: Click để nghe phát âm Tiếng Việt
2. **Ghép từ**: Tìm chữ cái còn thiếu khớp với hình ảnh
3. **Toán cộng trừ**: Các phép toán ngẫu nhiên phạm vi < 20
4. **Tập đếm**: Đếm hình (táo, ô tô, sao...) và nhấn đáp án
5. Mượt mà, có hiệu ứng pháo hoa khi bé làm đúng, Responsive tốt (điện thoại, iPad, PC).

## Quản lý mã nguồn lên GitHub

Để đưa trang web này lên mạng Internet (đăng lên trình duyệt với một đường link cho phép bất kỳ ai cũng có thể vào), bạn có thể dùng **GitHub Pages**.

### Cách 1: PUSH BẰNG GIT TERMINAL
1. Mở Terminal (Command Prompt hoặc PowerShell).
2. Di chuyển vào thư mục code này: `cd C:\Users\Admin\.gemini\antigravity\scratch\kids-learning-app`
3. Chạy các lệnh sau:
   ```bash
   git init
   git add .
   git commit -m "Khoi tao du an web hoc tap cho be"
   ```
4. Đăng nhập https://github.com và tạo một Repository mới (ví dụ tên là `kids-learning`).
5. Kết nối Repo và push code:
   ```bash
   git branch -M main
   git remote add origin https://github.com/TÊN_TÀI_KHOẢN_CỦA_BẠN/kids-learning.git
   git push -u origin main
   ```
6. Vào Settings > Pages của repo trên Github, chọn Deploy từ nhánh `main`.

### Cách 2: UPLOAD TRỰC TIẾP LÊN GITHUB
1. Đăng ký tài khoản GitHub tại [github.com](https://github.com) (nếu chưa có).
2. Ấn nút `+` góc trên bên phải trang chủ Github, chọn `New repository`. Đặt tên (ví dụ: `be-hoc-vui`), ấn nút `Create`.
3. Nhấp vào `uploading an existing file` trên màn hình trang kho chứa bạn vừa tạo.
4. Chọn và kéo thả tất cả các file trong thư mục này (gồm `index.html`, thư mục `css`, thư mục `js` và file này) vào ô tải lên. Ghi chút mô tả và ấn `Commit changes`.
5. Tạo trang chạy online:
   - Trong giao diện repo, bấm qua tab **Settings**.
   - Kéo xuống bảng bên trái, tìm chữ **Pages**.
   - Dưới mục **Build and deployment**, chọn thanh xổ xuống (Source) thành `Deploy from a branch`. Dưới ô Branch cài lại từ `None` thành `main` (hoặc `master`).
   - Nhấn Save. Sau tầm 1-2 phút, bạn có thể xem trang web trên Internet!

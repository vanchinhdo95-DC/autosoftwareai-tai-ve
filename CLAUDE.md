# Web Auto Software AI

Web: https://autosoftwareai.pages.dev. Đẩy lên `main` là web tự đăng (Actions "Đăng web", khoảng một phút). Trả lời và viết nội dung bằng tiếng Việt.

## Khi có bản mới của một phần mềm
1. Bộ cài: đưa file .exe vào Releases, thẻ `bo-cai`. Tên file phải có tên phần mềm và số phiên bản (`Cai dat RobotCAD AI 6.3.exe`). Web tự đổi số phiên bản, dung lượng và nút Tải sang bản cao nhất.
2. Nội dung: sửa khối của phần mềm trong `web/products.js` (`short`, `features`, `images`, `version`, `size`, `download`), thay ảnh trong `web/anh/`, video và ảnh bìa trong `web/video/` nếu có.

## Khi có phần mềm mới
Thêm một khối vào `web/products.js` cùng logo, ảnh, video. Trang chủ, mục Sản phẩm và trang riêng tự hiện ra. Rà lại câu giới thiệu và ba ví dụ `FLOW` trong `web/index.html`.

## Quy tắc của Chính
- Không ghi "dùng thử" hay "90 ngày" ở nơi khách thấy. Ghi "Cấp phép theo máy". Không gọi phần mềm là miễn phí.
- Không nhắc tính năng lấy hoặc ghép con dấu của PDF Auto AI.
- Kho này công khai: không đưa mã nguồn phần mềm, khoá, mật khẩu, danh sách khách hay phần quản lý bản quyền vào đây.
- Chỉ ghi tính năng phần mềm thật sự có. Mỗi file tối đa 25 MB.

Kiểm tra trước khi đẩy: `node .github/scripts/kiem-tra.js`.

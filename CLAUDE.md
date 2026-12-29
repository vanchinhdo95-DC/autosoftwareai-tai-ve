# Web Auto Software AI

Web: https://autosoftwareai.pages.dev. Đẩy lên `main` là web tự đăng (Actions "Đăng web", khoảng một phút). Trả lời và viết nội dung bằng tiếng Việt.

## Khi có bản mới của một phần mềm
1. Bộ cài nằm ở kho cập nhật của phần mềm (`robotcad-capnhat`, `projectautoai-capnhat`, `pdfautoai-capnhat`), thẻ `v<phiên bản>`, file `CaiDat-<Tên>-<phiên bản>.exe`. Web tự đổi số phiên bản, dung lượng và nút Tải theo bản mới nhất. Chỉ đọc các kho đó, không sửa.
2. Nội dung: sửa khối của phần mềm trong `web/products.js` (`short`, `features`, `images`, `repo`, `version`, `size`, `download`), thay ảnh trong `web/anh/`, video và ảnh bìa trong `web/video/` nếu có.

## Khi có phần mềm mới
Thêm một khối vào `web/products.js` cùng logo, ảnh, video. Trang chủ, mục Sản phẩm và trang riêng tự hiện ra. Rà lại câu giới thiệu và ba ví dụ `FLOW` trong `web/index.html`.

## Quy tắc của Chính
- Không ghi "dùng thử" hay "90 ngày" ở nơi khách thấy. Ghi "Cấp phép theo máy". Không gọi phần mềm là miễn phí.
- Không nhắc tính năng lấy hoặc ghép con dấu của PDF Auto AI.
- Kho này công khai: không đưa mã nguồn phần mềm, khoá, mật khẩu, danh sách khách hay phần quản lý bản quyền vào đây.
- Chỉ ghi tính năng phần mềm thật sự có. Mỗi file tối đa 25 MB.

## Xem có bản mới
`git ls-remote --tags https://github.com/vanchinhdo95-DC/<kho>` cho biết phiên bản. Mô tả bản phát hành: chạy Actions "Xem bản mới" (`xem-ban-moi.yml`, workflow_dispatch) rồi đọc nhật ký. So với `version` trong `web/products.js`.

Kiểm tra trước khi đẩy: `node .github/scripts/kiem-tra.js`.

# Web Auto Software AI

Web: https://autosoftwareai.pages.dev. Đẩy lên `main` là web tự đăng (Actions "Đăng web", khoảng một phút). Trả lời và viết nội dung bằng tiếng Việt.

## Khi có bản mới của một phần mềm
1. Bộ cài nằm ở kho cập nhật của phần mềm (`robotcad-capnhat`, `projectautoai-capnhat`, `pdfautoai-capnhat`), thẻ `v<phiên bản>`, file `CaiDat-<Tên>-<phiên bản>.exe`. **Chỉ đưa bản mới lên web sau khi Chính thử ổn và bấm "Gửi bản cập nhật"** trong phần mềm quản lý bản quyền. Nút đó ghi `capnhat.json` trong kho; web đọc `ver`, `bo.url`, `bo.size` ở file đó rồi tự đổi số phiên bản, dung lượng và nút Tải. Có thẻ hay bản phát hành mới mà `capnhat.json` chưa đổi thì chưa được đưa lên. Trang phần mềm tự hiện mục "Điểm mới nổi bật" từ mô tả của tối đa 3 bản phát hành gần nhất tính đến `ver` (mỗi dòng một ý, web chỉ hiện 2 dòng đầu mỗi bản). Chính muốn mục này chỉ nêu điểm nổi bật, nên web tự bỏ dòng sửa lỗi, đổi tên, bản quyền. Chỉ đọc các kho đó, không sửa.
2. Nội dung: sửa khối của phần mềm trong `web/products.js` (`short`, `features`, `images`, `repo`, `version`, `size`, `download`), thay ảnh trong `web/anh/`, video và ảnh bìa trong `web/video/` nếu có.

## Khi có phần mềm mới
Thêm một khối vào `web/products.js` cùng logo, ảnh, video. Trang chủ, mục Sản phẩm và trang riêng tự hiện ra. Rà lại câu giới thiệu và ba ví dụ `FLOW` trong `web/index.html`.

## Hướng dẫn sử dụng
Nội dung ở `web/huong-dan.js` (khoá là `id` của phần mềm), video và ảnh bìa ở `web/video/huong-dan/` (RobotCAD AI) và `web/video/huong-dan-project/` (Project Auto AI). Có khối cho phần mềm nào thì nút "Hướng dẫn sử dụng" và trang `#huong-dan-<id>` của phần mềm đó tự hiện. Mỗi bài có tiêu đề, nội dung, các bước và video; `giay` phải đúng thời lượng vì mốc nhảy trong video toàn bộ được cộng từ đó. Video toàn bộ phải nén dưới 25 MB. File cho khách tải (ví dụ bảng phím tắt Excel) để ở `web/tai-ve/`, khai trong `taiVe`; đọc hết nội dung file trước khi đưa lên.

Cloudflare Pages không trả từng đoạn file, nên lúc đăng `chia-video.js` chia mọi `.mp4` thành mảnh 1 MB và `functions/video/[[path]].js` trả đúng đoạn trình duyệt xin. Thiếu phần này thì video không tua được.

## Quy tắc của Chính
- Không ghi "dùng thử" hay "90 ngày" ở nơi khách thấy. Ghi "Cấp phép theo máy". Không gọi phần mềm là miễn phí.
- Không nhắc tính năng lấy hoặc ghép con dấu của PDF Auto AI.
- Kho này công khai: không đưa mã nguồn phần mềm, khoá, mật khẩu, danh sách khách hay phần quản lý bản quyền vào đây.
- Tính năng nổi bật: đúng 6 mục lớn mỗi phần mềm, tên ngắn kiểu "Shop thép tự động", mỗi mục một câu ngắn. Đầy đủ mà gói gọn, không liệt kê dài. Cái hút khách nhất đặt trước (5 mục đầu hiện ở trang chủ).
- Không ghi "không gửi dữ liệu ra ngoài": từ RobotCAD 6.6, Project 1.2, PDF 2.4.2 phần mềm có gửi thông tin cấp phép. Mỗi phần mềm nói rõ ở trường `data`.
- Chỉ ghi tính năng phần mềm thật sự có. Mỗi file tối đa 25 MB.

## Xem có bản mới
Lấy từng kho cập nhật bằng `git clone --depth 1`, đọc `ver` và `note` trong trường `d` của `capnhat.json`. Kho chưa có file này là chưa gửi bản cập nhật nào. Mô tả bản phát hành: chạy Actions "Xem bản mới" (`xem-ban-moi.yml`, workflow_dispatch) rồi đọc nhật ký. So với `version` trong `web/products.js`.

Kiểm tra trước khi đẩy: `node .github/scripts/kiem-tra.js`.

## Lượt tải
`web/luot-tai.html` (không có liên kết từ trang chủ, không cho Google ghi nhận) cộng `download_count` của các file `CaiDat-*.exe` trong ba kho cập nhật, tự có phần mềm mới theo `products.js`. Xem bằng Actions: chạy "Xem bản mới". Xoá một bản phát hành là mất số lượt tải của bản đó.

// Danh sách phần mềm. Muốn thêm phần mềm mới: chép một khối { ... }, sửa nội dung, lưu lại.
// Trang chủ, menu và trang riêng của phần mềm đó tự hiện ra.
// Mục nào chưa có thông tin thì để null (images để []), trang sẽ ghi "Đang cập nhật".
//   id       chữ thường không dấu, nối bằng gạch ngang; là địa chỉ trang riêng (#robotcad-ai)
//   color    "navy", "green" hoặc "peach"
//   images   [đường dẫn, chú thích]; ảnh đầu là ảnh chính
//   video    đường dẫn file .mp4; ảnh bìa là file .jpg cùng tên, cùng chỗ
//   download đường dẫn bộ cài; size là dung lượng
//   repo     kho cập nhật của phần mềm trên GitHub; version, size, download tự đổi theo capnhat.json ở đó, sau khi Chính bấm "Gửi bản cập nhật"
window.PRODUCTS = [
  {
    id: "robotcad-ai",
    name: "RobotCAD AI",
    color: "navy",
    logo: "anh/logo-robotcad-ai.png",
    short: "Phần mềm CAD cho kỹ sư xây dựng, gõ lệnh như AutoCAD và không cần cài AutoCAD.",
    images: [
      ["anh/robotcad-2d-ra-3d.webp", "Dựng mô hình 3D từ mặt bằng 2D"],
      ["anh/robotcad-xem-3d.webp", "Xem mô hình 3D và khối lượng từng loại cấu kiện"],
      ["anh/robotcad-thong-ke-thep.webp", "Bảng thống kê thép"]
    ],
    features: [
      ["Mặt bằng 2D thành 3D", "Quét mặt bằng để dựng mô hình 3D nhiều tầng, lấy mặt cắt và bảng khối lượng, xuất IFC, STL, OBJ."],
      ["Shop thép, cắt thép tối ưu", "Tự chọn chỗ nối theo tiêu chuẩn, xuất bản shop, bảng thống kê và bảng cắt thép."],
      ["Biện pháp thi công", "Đào đất, cừ Larsen, giàn giáo, chống sàn, ván khuôn: ra bản vẽ kèm bảng khối lượng, vật tư."],
      ["Quét bản vẽ ra khối lượng", "Cọc, móng, đào đất, cột, dầm, sàn, xây, trát: quét mặt bằng là có bảng, xuất được Excel."],
      ["Ra lệnh bằng tiếng Việt", "Gõ yêu cầu để AI vẽ giúp. Cần tài khoản Claude trả phí; các chức năng khác không cần."],
      ["Nhập số liệu, ra bản vẽ", "Chi tiết dầm, cột, vách, móng, đài cọc, cầu thang, lanh tô, có thép và mặt cắt."],
      ["Vẽ dầm hàng loạt", "Khai thép ngay trên mặt bằng, rồi vẽ chi tiết tất cả các dầm trong một lượt."],
      ["Thép sàn", "Rải thanh, vùng rải và số hiệu; thống kê riêng thép sàn, dầm, cột."],
      ["Kiểm tra lỗi thép", "Tìm số hiệu trùng, ký hiệu sai hoặc thiếu; đánh lại số hiệu và gộp thanh giống nhau."],
      ["Đào đất và cừ Larsen", "Mặt bằng, mặt cắt hố đào, văng chống, hướng đào, máy thi công và khối lượng đất."],
      ["Giàn giáo và chống sàn", "Rải chân giáo H, nêm, ringlock cho cả tầng; giàn giáo bao che đủ mặt bằng, mặt đứng, mặt cắt."],
      ["Ván khuôn từng cấu kiện", "Cột, vách, móng, đài cọc, đà kiềng, cầu thang: sườn, gông, ty, cây chống và vật tư."],
      ["PDF và ảnh thành CAD", "Chuyển ngay trên máy, không cần mạng."],
      ["Soát bản vẽ trước khi gửi", "Kiểm tra lỗi, chính tả tiếng Việt, so sánh hai bản vẽ và khoanh chỗ khác nhau."],
      ["In ra giấy hoặc PDF", "Ctrl+P để xem trước, chọn khổ giấy, tỉ lệ, bảng nét; in hàng loạt nhiều khung, nhiều bản vẽ."],
      ["Mở và lưu DWG, DXF", "Gõ lệnh quen thuộc như AutoCAD, nạp được AutoLISP."],
      ["Block và layer", "Block động, lấy block từ file khác, đếm block, gom và chuẩn hoá layer."],
      ["Ghi lại thao tác", "Ghi một chuỗi thao tác rồi phát lại cho những lần sau."]
    ],
    note: "Bản vẽ và khối lượng lập theo số liệu bạn nhập hoặc quét. Phần mềm không tính chịu lực; biện pháp thi công cần được kỹ sư tính toán, kiểm tra trước khi dùng.",
    repo: "robotcad-capnhat",
    version: "6.5",
    system: "Windows 10, 11 (64 bit)",
    license: "Cấp phép theo máy",
    video: "video/robotcad-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/robotcad-capnhat/releases/download/v6.5/CaiDat-RobotCAD-6.5.exe",
    size: "158 MB"
  },
  {
    id: "project-auto-ai",
    name: "Project Auto AI",
    color: "green",
    logo: "anh/logo-project-auto-ai.png",
    short: "Phần mềm lập tiến độ thi công, mở và lưu thẳng file .mpp của Microsoft Project.",
    images: [
      ["anh/project-gantt.webp", "Biểu đồ Gantt với đường găng màu đỏ"],
      ["anh/project-noi-thong-minh.webp", "Đề xuất nối công việc, xem lại rồi mới nối"],
      ["anh/project-bao-cao.webp", "Báo cáo tổng quan và đường cong S"],
      ["anh/project-in.webp", "In bảng tiến độ có phần ký tên"]
    ],
    features: [
      ["Mở và lưu file .mpp", "Nhập, xuất được cả Excel và Project XML."],
      ["Lập nhanh từ mẫu công trình", "Có sẵn mẫu nhà xưởng, nhà phố, kè và đường giao thông."],
      ["Nối công việc thông minh", "Tự đề xuất việc trước kèm lý do, bạn xem lại rồi mới nối."],
      ["Rút ngắn tiến độ", "Chọn ngày cần xong, phần mềm tìm cách đưa tiến độ về ngày đích."],
      ["Cảnh báo việc trễ", "Thấy ngay đường găng, việc trễ và ngày hoàn thành dự báo."],
      ["Ô lệnh tiếng Việt", "Gõ “việc 4 xong 50%” là cập nhật. Chạy trên máy, không gửi dữ liệu ra ngoài."],
      ["Nhân lực và tài nguyên", "Biểu đồ nhân lực và cân bằng tài nguyên."],
      ["Lịch và ngày lễ Việt Nam", "Tính ngày theo lịch làm việc và ngày lễ trong nước."],
      ["Báo cáo và in ấn", "Báo cáo tuần, sơ đồ mạng, đường cong S, in PDF có phần ký tên."]
    ],
    repo: "projectautoai-capnhat",
    version: "1.1",
    system: "Windows",
    license: "Cấp phép theo máy",
    video: "video/project-auto-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/projectautoai-capnhat/releases/download/v1.1/CaiDat-ProjectAutoAI-1.1.exe",
    size: "35 MB"
  },
  {
    id: "pdf-auto-ai",
    name: "PDF Auto AI",
    color: "peach",
    logo: "anh/logo-pdf-auto-ai.png",
    short: "Sửa chữ ngay trên PDF, chuyển PDF và file scan ra Word, Excel.",
    images: [
      ["anh/pdf-sua-chu.webp", "Sửa chữ ngay trên trang PDF"],
      ["anh/pdf-ra-word.webp", "File scan mẫu sau khi chuyển ra Word"],
      ["anh/pdf-ra-excel.webp", "File scan mẫu sau khi chuyển ra Excel"]
    ],
    features: [
      ["Sửa chữ, giữ nguyên font", "Đổi cỡ, đổi màu, dời chữ ngay trên trang PDF."],
      ["PDF ra Word và Excel", "File mới nằm cạnh file gốc, mở ra sửa tiếp được."],
      ["Đọc file scan và ảnh chụp", "Nhận chữ và bảng ngay trên máy, không cần mạng. Nên dò lại số liệu quan trọng."],
      ["Tìm và thay cả file", "Sửa một tên hay một con số ở mọi trang trong một lần."],
      ["Ghép, tách, xoay trang", "Sắp xếp lại hồ sơ, xoá trang thừa."],
      ["Nén và đặt mật khẩu", "File nhẹ hơn để gửi, có mật khẩu để giữ kín."],
      ["Điền biểu mẫu", "Điền thẳng vào biểu mẫu PDF."],
      ["Ghi chú, tô sáng", "Đánh dấu và ghi chú trên trang khi soát hồ sơ."],
      ["Nhờ Claude đọc và sửa", "Gõ yêu cầu bằng tiếng Việt. Cần ứng dụng Claude hoặc API key."]
    ],
    repo: "pdfautoai-capnhat",
    version: "2.4.1",
    system: "Windows",
    license: "Cấp phép theo máy",
    video: "video/pdf-auto-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/pdfautoai-capnhat/releases/download/v2.4.1/CaiDat-PDFAutoAI-2.4.1.exe",
    size: "147 MB"
  }
];

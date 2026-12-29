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
      ["Mặt bằng 2D thành 3D", "Quét mặt bằng để dựng mô hình 3D và bảng khối lượng, xuất IFC, STL, OBJ."],
      ["Nhập số liệu, ra bản vẽ", "Vẽ chi tiết dầm, cột, vách, móng, đài cọc, cầu thang, có thép và mặt cắt."],
      ["Thống kê thép tự động", "Lập bảng thống kê, tính cắt thép và xuất ra Excel."],
      ["PDF và ảnh thành CAD", "Chuyển ngay trên máy, không cần mạng."],
      ["Mở và lưu DWG, DXF", "Nạp được AutoLISP, in hàng loạt nhiều khung và nhiều bản vẽ."],
      ["In ra giấy hoặc PDF", "Nhấn Ctrl+P để xem trước trang in, chọn khổ giấy, tỉ lệ, bảng nét và in theo cửa sổ, khung tên hay cả bản vẽ."],
      ["Ra lệnh bằng tiếng Việt", "Gõ yêu cầu để Claude vẽ giúp. Cần tài khoản Claude trả phí; các chức năng khác không cần."]
    ],
    repo: "robotcad-capnhat",
    version: "6.3",
    system: "Windows 10, 11 (64 bit)",
    license: "Cấp phép theo máy",
    video: "video/robotcad-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/robotcad-capnhat/releases/download/v6.3/CaiDat-RobotCAD-6.3.exe",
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
      ["Cảnh báo việc trễ", "Dự báo ngày hoàn thành và rút ngắn tiến độ về ngày bạn cần."],
      ["Ô lệnh tiếng Việt", "Gõ “việc 4 xong 50%” là cập nhật. Chạy trên máy, không gửi dữ liệu ra ngoài."],
      ["Báo cáo và in ấn", "Báo cáo tuần, biểu đồ nhân lực, đường cong S, in PDF có phần ký tên."]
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
      ["Sửa chữ, giữ nguyên font", "Đổi cỡ, đổi màu, dời chữ; tìm và thay trong cả file."],
      ["PDF ra Word và Excel", "File mới nằm cạnh file gốc."],
      ["Đọc file scan và ảnh chụp", "Nhận chữ và bảng ngay trên máy, không cần mạng. Nên dò lại số liệu quan trọng."],
      ["Sắp xếp trang", "Ghép, tách, xoay, xoá trang; nén file và đặt mật khẩu."],
      ["Ghi chú và biểu mẫu", "Tô sáng, ghi chú và điền biểu mẫu PDF."],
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

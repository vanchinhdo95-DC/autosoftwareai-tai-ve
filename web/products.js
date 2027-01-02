// Danh sách phần mềm. Muốn thêm phần mềm mới: chép một khối { ... }, sửa nội dung, lưu lại.
// Trang chủ, menu và trang riêng của phần mềm đó tự hiện ra.
// Mục nào chưa có thông tin thì để null (images để []), trang sẽ ghi "Đang cập nhật".
//   id       chữ thường không dấu, nối bằng gạch ngang; là địa chỉ trang riêng (#robotcad-ai)
//   color    "navy", "green" hoặc "peach"
//   images   [đường dẫn, chú thích]; ảnh đầu là ảnh chính
//   video    đường dẫn file .mp4; ảnh bìa là file .jpg cùng tên, cùng chỗ
//   download đường dẫn bộ cài; size là dung lượng
//   data     phần mềm gửi gì ra ngoài; phải đúng thật, đổi khi phần mềm đổi
//   repo     kho cập nhật của phần mềm trên GitHub; version, size, download tự đổi theo capnhat.json ở đó, sau khi Chính bấm "Gửi bản cập nhật"
window.PRODUCTS = [
  {
    id: "robotcad-ai",
    name: "RobotCAD AI",
    color: "navy",
    logo: "anh/logo-robotcad-ai.png",
    short: "Phần mềm CAD cho kỹ sư xây dựng: gõ lệnh như AutoCAD, mở và in DWG, có thư viện hơn 500 block, không cần cài AutoCAD.",
    images: [
      ["anh/robotcad-2d-ra-3d.webp", "Dựng mô hình 3D từ mặt bằng 2D"],
      ["anh/robotcad-shop-thep.webp", "Shop thép dầm, bóc riêng từng thanh"],
      ["anh/robotcad-dao-dat.webp", "Biện pháp đào đất kèm bảng khối lượng"],
      ["anh/robotcad-gian-giao.webp", "Giàn giáo chống sàn: mặt bằng, xà gồ, mặt cắt"],
      ["anh/robotcad-cu-larsen.webp", "Biện pháp cừ Larsen kèm bảng khối lượng"],
      ["anh/robotcad-xem-3d.webp", "Xem mô hình 3D và khối lượng từng loại cấu kiện"],
      ["anh/robotcad-thong-ke-thep.webp", "Bảng thống kê thép"]
    ],
    features: [
      ["Bản vẽ nhà xưởng tự động", "Nhập nhịp, bước cột, chiều cao là ra bộ bản vẽ kết cấu."],
      ["Shop thép tự động", "Vẽ chi tiết, thống kê và cắt thép tối ưu."],
      ["Biện pháp thi công tự động", "Đào đất, cừ Larsen, giàn giáo, ván khuôn."],
      ["2D sang 3D", "Quét mặt bằng, dựng mô hình 3D và ảnh phối cảnh."],
      ["Tính khối lượng tự động", "Bóc khối lượng, tính đào đắp san lấp, xuất Excel."],
      ["Ra lệnh vẽ bằng tiếng Việt", "Gõ yêu cầu, AI vẽ giúp. Dùng ChatGPT, Claude hoặc AI khác bạn có."]
    ],
    note: "Phần mềm không tính chịu lực. Bản vẽ kết cấu và biện pháp thi công cần kỹ sư kiểm tra trước khi dùng.",
    data: "Khi bạn bấm Tiếp tục ở lần mở đầu, phần mềm gửi cho tác giả thông tin để cấp phép: mã máy, phiên bản, ngày cài, cùng tên, đơn vị, điện thoại nếu bạn điền. Bản vẽ của bạn không nằm trong đó. Khi bạn ra lệnh qua AI, nội dung cần cho yêu cầu đó được gửi tới AI bạn chọn.",
    repo: "robotcad-capnhat",
    version: "8.2",
    system: "Windows 10, 11 (64 bit)",
    license: "Cấp phép theo máy",
    video: "video/robotcad-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/robotcad-capnhat/releases/download/v8.2/CaiDat-RobotCAD-8.2.exe",
    size: "159 MB"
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
      ["Lập tiến độ tự động", "Có mẫu nhà xưởng, nhà phố, kè và đường."],
      ["Nối công việc thông minh", "Tự đề xuất việc trước, phát hiện chỗ sai, bạn duyệt rồi mới nối."],
      ["Rút ngắn tiến độ", "Đưa tiến độ về đúng ngày bạn cần."],
      ["Ra lệnh bằng tiếng Việt", "Gõ “việc 4 xong 50%” là cập nhật."],
      ["Mở và lưu file .mpp", "Dùng chung file với Microsoft Project, xuất Excel."],
      ["Báo cáo tự động", "Báo cáo tuần, nhân lực, đường cong S, in PDF."]
    ],
    data: "Khi bạn bấm Tiếp tục ở lần mở đầu, phần mềm gửi cho tác giả thông tin để cấp phép: mã máy, phiên bản, ngày cài, cùng tên, đơn vị, điện thoại nếu bạn điền. File tiến độ của bạn không bị gửi đi.",
    repo: "projectautoai-capnhat",
    version: "1.3",
    system: "Windows",
    license: "Cấp phép theo máy",
    video: "video/project-auto-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/projectautoai-capnhat/releases/download/v1.3/CaiDat-ProjectAutoAI-1.3.exe",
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
      ["Sửa chữ ngay trên PDF", "Giữ nguyên font, tìm và thay cả file."],
      ["PDF ra Word, Excel", "Chuyển nhanh cả chữ lẫn bảng."],
      ["Đọc file scan, ảnh chụp", "Nhận chữ trên máy, không cần mạng. Nên dò lại số liệu."],
      ["Ra lệnh bằng tiếng Việt", "Nhờ Claude đọc và sửa. Cần ứng dụng Claude hoặc API key."],
      ["Sắp xếp hồ sơ", "Ghép, tách, xoay, nén, đặt mật khẩu."],
      ["Ghi chú và biểu mẫu", "Tô sáng, ghi chú, điền biểu mẫu."]
    ],
    data: "Khi bạn bấm Tiếp tục ở lần mở đầu, phần mềm gửi cho tác giả thông tin để cấp phép: mã máy, phiên bản, ngày cài, cùng tên, đơn vị, điện thoại nếu bạn điền. File của bạn không nằm trong đó. Khi bạn ra lệnh qua Claude, nội dung cần cho yêu cầu đó được gửi tới Claude.",
    repo: "pdfautoai-capnhat",
    version: "2.4.3",
    system: "Windows",
    license: "Cấp phép theo máy",
    video: "video/pdf-auto-ai.mp4",
    download: "https://github.com/vanchinhdo95-DC/pdfautoai-capnhat/releases/download/v2.4.3/CaiDat-PDFAutoAI-2.4.3.exe",
    size: "147 MB"
  }
];

// Trang "Hướng dẫn sử dụng" của từng phần mềm: khoá là id trong products.js, địa chỉ là #huong-dan-<id>.
//   toan   video ghép cả bộ; tieuDe là tiêu đề, noiDung là câu giới thiệu
//   taiVe  file cho khách tải về: file, ten, noiDung, nut (chữ trên nút)
//   bai    file (.mp4, ảnh bìa .jpg cùng tên), giay là thời lượng, ten là tiêu đề, noiDung là một câu, buoc là các bước làm theo
window.GUIDES = {
  "robotcad-ai": {
    taiVe: [{ file: "tai-ve/Lenh-RobotCAD-AI-7.7.xlsx", ten: "Bảng phím tắt và lệnh RobotCAD AI", noiDung: "File Excel gồm lệnh hay dùng, phím và chuột, cùng danh sách 663 lệnh kèm giải thích. In ra để cạnh máy cho tiện.", nut: "Tải bảng lệnh (Excel)" }],
    toan: { file: "video/huong-dan/ca-13-bai.mp4", tieuDe: "Video hướng dẫn toàn bộ RobotCAD AI", noiDung: "Đủ 13 bài trong một video, từ mở bản vẽ đến ra lệnh cho AI. Bấm tên bài để tới đúng đoạn." },
    ghiChu: "Phần mềm vẽ theo số liệu bạn nhập, không tính chịu lực. Bản vẽ, khối lượng và biện pháp thi công cần kỹ sư kiểm tra trước khi dùng.",
    bai: [
      { file: "video/huong-dan/01-lam-quen.mp4", giay: 53.33, ten: "Làm quen giao diện, mở và lưu bản vẽ", noiDung: "Biết chỗ các nhóm công cụ, cách mở file, gõ lệnh và lưu.", buoc: [
        "Các thẻ phía trên gom công cụ theo việc: Kết cấu, Shop thép, Biện pháp, 3D.",
        "Bấm biểu tượng thư mục để mở bản vẽ, hoặc kéo file thả vào cửa sổ.",
        "Gõ lệnh ở dòng dưới cùng như AutoCAD. Ví dụ gõ L, Enter, rồi bấm hai điểm để vẽ đoạn thẳng.",
        "Lăn chuột để phóng to, thu nhỏ. Giữ nút giữa và kéo để di chuyển.",
        "Bấm vào nét vẽ để chọn, sửa thông tin ở cột bên phải.",
        "Vẽ nhầm thì bấm mũi tên hoàn tác. Xong việc thì bấm biểu tượng đĩa để lưu."] },
      { file: "video/huong-dan/02-mat-bang.mp4", giay: 41.73, ten: "Vẽ mặt bằng: lưới trục, cột, dầm", noiDung: "Dựng mặt bằng kết cấu từ vài con số nhịp.", buoc: [
        "Mở thẻ Kết cấu, bấm Lưới trục.",
        "Nhập nhịp hai phương. Ví dụ 4x6000 là bốn nhịp, mỗi nhịp 6 m. Bấm OK.",
        "Gõ toạ độ hoặc bấm chuột để đặt lưới trục.",
        "Bấm Bố trí cột, chọn tiết diện, OK. Gõ all rồi Enter hai lần để cột vào các giao điểm trục.",
        "Bấm Vẽ dầm, OK, rồi bấm điểm đầu và điểm cuối. Làm tương tự cho các dầm còn lại."] },
      { file: "video/huong-dan/03-ban-ve-dam.mp4", giay: 34.23, ten: "Bản vẽ chi tiết dầm", noiDung: "Ra mặt đứng, mặt cắt và từng thanh thép của dầm.", buoc: [
        "Mở thẻ Kết cấu, ở nhóm Chi tiết bấm Dầm.",
        "Nhập chiều dài từng nhịp, cách nhau bằng dấu cách. Ví dụ 5000 6000 5000 là ba nhịp.",
        "Nhập tiết diện và số thép, hình xem trước bên phải đổi theo ngay.",
        "Bấm OK rồi chọn chỗ đặt bản vẽ."] },
      { file: "video/huong-dan/04-mong-cot-cau-thang.mp4", giay: 40, ten: "Móng, cột, cầu thang", noiDung: "Vẽ chi tiết các cấu kiện khác theo cùng một cách.", buoc: [
        "Ở thẻ Kết cấu, bấm Móng đơn. Nhập bề rộng, chiều dài móng, OK, rồi đặt ra bản vẽ.",
        "Bấm Cột, nhập chiều cao các tầng. Ví dụ 3x3300 là ba tầng cao 3,3 m.",
        "Bấm Cầu thang, nhập số bậc, chiều cao vế, rồi OK.",
        "Đài cọc, vách, lanh tô, dầm móng cũng làm như vậy."] },
      { file: "video/huong-dan/05-thep-san.mp4", giay: 33.43, ten: "Rải thép sàn", noiDung: "Rải thép, tự tính số thanh và ghi số hiệu.", buoc: [
        "Mở thẻ Thép sàn, bấm Rải thép sàn.",
        "Nhập đường kính, khoảng cách thép, chọn lớp trên hay lớp dưới, rồi OK.",
        "Bấm điểm đầu và điểm cuối của thanh thép.",
        "Bấm tiếp hai điểm của vùng cần rải.",
        "Rải xong cả sàn thì bấm Bảng thống kê thép để ra bảng khối lượng."] },
      { file: "video/huong-dan/06-thong-ke-cat-thep.mp4", giay: 43.13, ten: "Thống kê thép và cắt thép shop", noiDung: "Lập bảng thống kê và chia cây thép cho ít hao hụt.", buoc: [
        "Mở thẻ Shop thép, bấm Thống kê thép, rồi Enter để lấy toàn bộ bản vẽ.",
        "Bấm Xuất Excel để lấy file, hoặc Đặt bảng lên bản vẽ.",
        "Muốn cắt thép, bấm Cắt thép, xuất shop, rồi Enter.",
        "Chọn mác thép và chiều dài cây thép, thường là 11,7 m, rồi OK.",
        "Soát lại chỗ nối và số cây thép trước khi cắt."] },
      { file: "video/huong-dan/07-dao-dat.mp4", giay: 34.4, ten: "Biện pháp đào đất hố móng", noiDung: "Ra mặt bằng, mặt cắt và bảng khối lượng đất đào.", buoc: [
        "Mở thẻ Biện pháp, bấm Đào đất hố móng.",
        "Nhập kích thước đáy móng và chiều sâu đào.",
        "Chọn loại đất, phần mềm lấy độ dốc mái đào theo loại đất đó.",
        "Bấm OK rồi đặt ra bản vẽ.",
        "Nhờ kỹ sư kiểm tra biện pháp trước khi trình duyệt."] },
      { file: "video/huong-dan/08-gian-giao.mp4", giay: 35.27, ten: "Giàn giáo chống sàn", noiDung: "Bố trí giáo cho cả tầng, kèm mặt cắt và bảng vật tư.", buoc: [
        "Có mặt bằng kết cấu rồi, mở thẻ Biện pháp, bấm Giáo chống cả tầng.",
        "Chọn loại giáo, bước chân giáo, rồi OK.",
        "Gõ all để lấy cả mặt bằng, rồi Enter.",
        "Có ô cầu thang hay lỗ kỹ thuật thì bấm vào ô đó để bỏ ra. Không có thì Enter.",
        "Chọn chỗ đặt bản vẽ.",
        "Nhờ kỹ sư kiểm tra biện pháp trước khi trình duyệt."] },
      { file: "video/huong-dan/09-mo-hinh-3d.mp4", giay: 47.23, ten: "Dựng mô hình 3D từ mặt bằng", noiDung: "Quét mặt bằng 2D thành mô hình, xoay xem và xuất file.", buoc: [
        "Có mặt bằng rồi, mở thẻ 3D, bấm Quét ra 3D, rồi Enter.",
        "Bấm Chỉnh số liệu để đổi chiều cao tầng, số tầng, rồi bấm Dựng lại.",
        "Bấm Xem 3D. Giữ chuột và kéo để xoay, lăn chuột để phóng to.",
        "Xuất file IFC cho Revit, Tekla, hoặc đưa bảng khối lượng vào bản vẽ."] },
      { file: "video/huong-dan/10-khoi-luong.mp4", giay: 36.5, ten: "Tính khối lượng từ bản vẽ", noiDung: "Bê tông, ván khuôn và thép ước tính, tách riêng cột, dầm, sàn.", buoc: [
        "Mở thẻ Khối lượng, bấm Cả công trình, rồi Enter để lấy toàn bộ bản vẽ.",
        "Đổi số liệu ở bên phải nếu cần.",
        "Mở thẻ Diễn giải để xem từng con số tính từ đâu.",
        "Bấm Xuất Excel hoặc Đặt bảng lên bản vẽ. Khối lượng thép ở đây là ước tính, bạn nên soát lại."] },
      { file: "video/huong-dan/11-anh-thanh-cad.mp4", giay: 36.5, ten: "Chuyển PDF, ảnh thành CAD", noiDung: "Biến file PDF hoặc ảnh chụp thành nét vẽ sửa được, ngay trên máy.", buoc: [
        "Mở thẻ PDF, AI, bấm Chuyển thành CAD, rồi chọn file PDF hoặc ảnh chụp bản vẽ.",
        "Xem trước hình. Biết tỷ lệ thì nhập vào để kích thước đúng thật.",
        "Bấm Chuyển đổi và chờ một chút.",
        "Dò lại số liệu so với bản gốc."] },
      { file: "video/huong-dan/12-in-hang-loat.mp4", giay: 34.87, ten: "In hàng loạt nhiều bản vẽ", noiDung: "Gom mọi khung tên thành một file PDF hoặc gửi ra máy in.", buoc: [
        "Mở thẻ In, bấm Khung tên. Điền tên công trình, tên bản vẽ, OK, rồi đặt khung bao quanh hình.",
        "Bấm In hàng loạt, phần mềm tự tìm mọi khung trên bản vẽ.",
        "Chọn khổ giấy, nét in đen trắng hay theo màu. Trang nào không in thì bỏ dấu chọn.",
        "Bấm nút Xuất ở dưới để ra PDF, hoặc gửi thẳng ra máy in."] },
      { file: "video/huong-dan/13-ra-lenh-ai.mp4", giay: 43.8, ten: "Ra lệnh bằng lời cho AI", noiDung: "Gõ yêu cầu bằng tiếng Việt để phần mềm tự vẽ. Cần tài khoản AI riêng. Cảnh trong video là minh hoạ, thời gian chờ đã rút ngắn.", buoc: [
        "Bấm nút AI ở góc trên bên phải để mở bảng trò chuyện.",
        "Lần đầu, bấm Cài đặt, chọn loại AI bạn đang có, rồi đăng nhập.",
        "Gõ điều bạn muốn, ví dụ: Vẽ khung nhà 4 nhịp 6m, 3 nhịp 5m, đủ trục, cột, dầm rồi dựng 3D.",
        "Nhấn Enter để phần mềm tự vẽ.",
        "Muốn đổi thì gõ tiếp, ví dụ: Nâng lên thành 10 tầng, mỗi tầng cao 3,6m.",
        "Ghi càng rõ số liệu, hình càng đúng ý."] }
    ]
  },
  "project-auto-ai": {
    toan: { file: "video/huong-dan-project/ca-13-bai.mp4", tieuDe: "Video hướng dẫn toàn bộ Project Auto AI", noiDung: "Đủ 13 bài trong một video, từ tạo tiến độ đến ra lệnh bằng câu chữ. Bấm tên bài để tới đúng đoạn." },
    ghiChu: "Số ngày trong mẫu chỉ để tham khảo. Tiến độ cần người phụ trách rà soát trước khi dùng.",
    bai: [
      { file: "video/huong-dan-project/01-tao-tu-mau.mp4", giay: 36.87, ten: "Tạo tiến độ từ mẫu", noiDung: "Có ngay bảng tiến độ và biểu đồ từ mẫu công trình.", buoc: [
        "Mở phần mềm, bấm Từ mẫu công trình.",
        "Chọn loại công trình, gõ tên dự án và ngày bắt đầu, rồi bấm Tạo tiến độ.",
        "Bấm Quay lại để vào bảng tiến độ: bên trái là công việc, bên phải là biểu đồ theo ngày.",
        "Mở thẻ Hiển thị, bấm Toàn dự án để xem hết công trình trên một màn hình.",
        "Sửa lại số ngày theo khối lượng thật."] },
      { file: "video/huong-dan-project/02-nhap-cong-viec.mp4", giay: 32.83, ten: "Nhập công việc", noiDung: "Gõ công việc trên bảng giống như Excel.", buoc: [
        "Bấm vào ô tên, gõ tên việc, rồi Enter.",
        "Sang cột thời gian, gõ số ngày của từng việc.",
        "Chọn các việc con rồi bấm Thụt cấp. Dòng ở trên thành nhóm, tự tính tổng thời gian.",
        "Cần thêm dòng ở giữa thì dùng nhóm Chèn, có công việc và cột mốc.",
        "Gõ nhầm thì bấm mũi tên hoàn tác. Xong việc thì bấm biểu tượng đĩa để lưu."] },
      { file: "video/huong-dan-project/03-noi-cong-viec.mp4", giay: 35.07, ten: "Nối công việc", noiDung: "Nối tay từng việc, hoặc để phần mềm đề xuất rồi bạn duyệt.", buoc: [
        "Chọn hai việc rồi bấm Nối công việc. Việc trước xong thì việc sau mới bắt đầu.",
        "Muốn hai việc gối nhau thì gõ vào cột Công việc trước. Ví dụ 3SS+5 là việc 3 làm được 5 ngày thì bắt đầu việc này.",
        "Có nhiều việc chưa nối thì bấm Nối thông minh, phần mềm đề xuất kèm lý do từng dòng.",
        "Xem lại các dòng tô vàng, sửa nếu cần, rồi bấm Nối."] },
      { file: "video/huong-dan-project/04-lich-ngay-le.mp4", giay: 29.7, ten: "Lịch làm việc và ngày lễ", noiDung: "Đặt ngày nghỉ, giờ làm và ngày lễ để tiến độ tự dời theo.", buoc: [
        "Mở thẻ Dự án, bấm Lịch làm việc.",
        "Bấm vào ngày nghỉ trên lịch. Giờ làm trong tuần sửa ở bên phải.",
        "Bấm Thêm ngày lễ Việt Nam để điền sẵn Tết và các ngày lễ lớn.",
        "Bấm Đồng ý, cả tiến độ tự dời theo ngày nghỉ.",
        "So lại lịch nghỉ Tết với thông báo chính thức."] },
      { file: "video/huong-dan-project/05-cap-nhat-tien-do.mp4", giay: 35.13, ten: "Cập nhật tiến độ", noiDung: "Ghi phần trăm đã làm và so kế hoạch với thực tế.", buoc: [
        "Trước khi thi công, mở thẻ Dự án, bấm Đặt kế hoạch gốc, rồi Lưu.",
        "Khi thi công, chọn việc đã làm, rồi bấm phần trăm hoàn thành ở thẻ Công việc.",
        "Nếu mọi việc chạy đúng kế hoạch, bấm Cập nhật theo ngày để phần mềm tự điền phần trăm.",
        "Ở thẻ Định dạng, đánh dấu Kế hoạch gốc để so sánh ngay trên biểu đồ."] },
      { file: "video/huong-dan-project/06-canh-bao-tre.mp4", giay: 28.73, ten: "Cảnh báo việc trễ", noiDung: "Biết việc nào đang trễ và ngày hoàn thành dự kiến.", buoc: [
        "Mở thẻ Auto AI, bấm Cảnh báo.",
        "Xem danh sách việc trễ và ngày hoàn thành dự kiến ở bên phải.",
        "Bấm vào từng việc để nhảy tới đúng dòng đó.",
        "Bấm Dời việc chưa làm sang hôm nay để kế hoạch sát thực tế. Không ưng thì hoàn tác."] },
      { file: "video/huong-dan-project/07-rut-ngan.mp4", giay: 28.17, ten: "Rút ngắn tiến độ", noiDung: "Đưa tiến độ về ngày bạn muốn hoàn thành.", buoc: [
        "Mở thẻ Auto AI, bấm Rút ngắn tiến độ.",
        "Gõ ngày muốn hoàn thành và mức cắt tối đa cho mỗi việc.",
        "Bấm Tính và áp dụng. Phần mềm chỉ rút các việc nằm trên đường găng.",
        "Xem mỗi việc rút từ mấy ngày còn mấy ngày, rồi bổ sung người và máy tương ứng."] },
      { file: "video/huong-dan-project/08-nhan-luc.mp4", giay: 27.03, ten: "Gán tổ đội, cân bằng nhân lực", noiDung: "Thấy ngày nào tổ đội quá tải và dời bớt việc.", buoc: [
        "Chọn công việc, mở thẻ Tài nguyên, rồi bấm Gán tài nguyên.",
        "Chọn tổ đội, nhập mức dùng, rồi bấm Đồng ý.",
        "Bấm Biểu đồ nhân lực, chọn tổ đội cần xem. Cột màu đỏ là ngày bị quá tải.",
        "Bấm Cân bằng tất cả để phần mềm dời bớt việc, tổ đội không bị chồng việc."] },
      { file: "video/huong-dan-project/09-khung-nhin.mp4", giay: 35.07, ten: "Khung nhìn và đường găng", noiDung: "Xem tiến độ theo nhiều kiểu và làm nổi việc quan trọng.", buoc: [
        "Mở thẻ Hiển thị, chọn Sơ đồ mạng để xem trình tự các việc.",
        "Chọn Lịch tháng để biết ngày nào làm việc gì.",
        "Về Gantt, mở thẻ Định dạng, đánh dấu Đường găng. Thanh đỏ là việc mà trễ thì cả dự án trễ.",
        "Bấm Mẫu chữ để chọn chữ hiện trên thanh: tên việc, số ngày, ngày bắt đầu.",
        "Bấm Định dạng thanh để đổi màu, đổi hình hoặc ghi chú riêng cho một việc."] },
      { file: "video/huong-dan-project/10-bao-cao.mp4", giay: 29.03, ten: "Báo cáo tổng quan và báo cáo tuần", noiDung: "Có đường cong S và báo cáo tuần viết sẵn để gửi đi.", buoc: [
        "Mở thẻ Báo cáo, bấm Tổng quan để xem phần trăm hoàn thành, ngày kết thúc dự kiến và đường cong S.",
        "Bấm Báo cáo tuần. Phần mềm viết sẵn việc trong tuần, việc đang chậm và kế hoạch tuần tới.",
        "Sửa lại nếu cần, bấm Sao chép, rồi dán vào Zalo hoặc email."] },
      { file: "video/huong-dan-project/11-in-pdf.mp4", giay: 25.57, ten: "In tiến độ, xuất PDF", noiDung: "In bảng tiến độ có sẵn phần ký tên.", buoc: [
        "Mở thẻ Báo cáo, bấm PDF.",
        "Sửa tiêu đề, chọn khổ giấy, hướng ngang hay dọc. Bên phải là bản xem trước.",
        "Sửa tên các bên ký ở ô Người ký.",
        "Bấm Lưu file PDF, hoặc In ra máy in."] },
      { file: "video/huong-dan-project/12-excel-project.mp4", giay: 38.13, ten: "Nhập và xuất Excel, Microsoft Project", noiDung: "Dùng lại bảng Excel hoặc file .mpp có sẵn, xuất ra để gửi người khác.", buoc: [
        "Có sẵn bảng Excel thì mở thẻ Dự án, bấm Nhập từ Excel, rồi chọn file.",
        "Phần mềm tự nhận từng cột. Cột nào sai thì chọn lại, rồi bấm Nhập.",
        "Có file .mpp của Microsoft Project thì bấm Tệp, rồi Mở file Project.",
        "Cần gửi cho người khác, mở thẻ Báo cáo, bấm Excel hoặc File .mpp để xuất."] },
      { file: "video/huong-dan-project/13-o-lenh.mp4", giay: 30.57, ten: "Ra lệnh bằng câu chữ", noiDung: "Gõ một câu tiếng Việt để cập nhật tiến độ. Ô lệnh hiểu theo mẫu có sẵn, không cần mạng.", buoc: [
        "Mở thẻ Auto AI, bấm Ô lệnh để hiện dòng nhập lệnh.",
        "Gõ bằng tiếng Việt, ví dụ: việc 2 xong, rồi Enter.",
        "Thêm việc thì gõ tên việc, số ngày và làm sau việc nào.",
        "Gõ rút về kèm ngày bạn muốn, phần Rút ngắn tiến độ mở ra và điền sẵn ngày.",
        "Quên cách viết thì bấm Xem mẫu lệnh."] }
    ]
  }
};

// Trang "Hướng dẫn sử dụng" của từng phần mềm: khoá là id trong products.js, địa chỉ là #huong-dan-<id>.
//   toan   video ghép cả bộ; tieuDe là tiêu đề, noiDung là câu giới thiệu
//   bai    file (.mp4, ảnh bìa .jpg cùng tên), giay là thời lượng, ten là tiêu đề, noiDung là một câu, buoc là các bước làm theo
window.GUIDES = {
  "robotcad-ai": {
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
  }
};

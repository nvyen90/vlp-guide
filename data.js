// Dữ liệu kịch bản & hình ảnh tác nghiệp Toàn trình Express — VLP
// Cập nhật trực tiếp file này khi bổ sung/chỉnh sửa kịch bản và thêm ảnh vào thư mục images/

// Công việc dùng chung (kế thừa giữa các công đoạn VHX, BCVH...)
const SHARED_TASKS = {
  eomsCreateSingle: {
    id: "eoms-create-single",
    group: "Chấp nhận",
    title: "Tạo đơn lẻ (1 đơn hàng chỉ có 1 kiện hàng)",
    system: "EOMS",
    description: "Tạo đơn lẻ (1 đơn hàng chỉ có 1 kiện hàng) trên EOMS, chọn dịch vụ GTGT (COD), thanh toán tại quầy, in vận đơn A6 và in biên lai (dùng chung cho VHX, GDTT & BCVH).",
    steps: [
      "[1] Chọn phân hệ EOMS → [2] Chọn Chuyển phát nhanh nội địa → [3] Bấm nút Thêm mới.",
      "Người gửi: [1] Chọn hình thức thu gom → [2] Nhập SĐT & CCCD → [3] Nhập Tên người gửi → [4] Bấm Edit để nhập địa chỉ người gửi.",
      "Địa chỉ người gửi: [1] Nhập địa chỉ do KH cung cấp → [2] Chọn vị trí gợi ý trên bản đồ → [3] Bấm Đồng ý.",
      "Người nhận: [1] Chọn hình thức phát → [2] Nhập SĐT người nhận → [3] Nhập Tên người nhận → [4] Bấm Edit để nhập địa chỉ người nhận.",
      "Địa chỉ người nhận: [1] Nhập địa chỉ do KH cung cấp → [2] Chọn vị trí gợi ý trên bản đồ → [3] Bấm Đồng ý.",
      "Tại mục Kiện hàng & Mặt hàng: [1] Bấm nút Thêm kiện hàng.",
      "[1] Nhập Trọng lượng (g) → [2] Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa.",
      "Tại mục Sản phẩm dịch vụ: [1] Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → [2] Chọn sản phẩm dịch vụ phù hợp.",
      "Dịch vụ GTGT: [1] Chọn Dịch vụ GTGT (VD: Phát hàng thu tiền COD) → [2] Nhập số tiền thu hộ → [3] Bấm Xác nhận.",
      "[1] Kiểm tra bảng Số tiền đơn hàng (Cước chính, Phụ phí, COD) → [2] Bấm nút Lưu để tạo đơn.",
      "[1] Sau khi thu tiền cước của KH thì bấm Thanh toán tại cột Thao tác trên danh sách đơn hàng → Bấm Submit.",
      "[1] Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Bấm Xác nhận thanh toán → Bấm Tìm kiếm để cập nhật trạng thái.",
      "Trên danh sách đơn hàng: [1] Bấm nút Vận đơn tại cột Thao tác của đơn hàng cần in.",
      "Trong cửa sổ Vận đơn: [1] Tích chọn đơn hàng → [2] Bấm Xem trước vận đơn (hoặc In vận đơn) → chọn mẫu A6 Landscape → Submit.",
      "[1] Kiểm tra mẫu Vận đơn A6 hiển thị và in dán lên kiện hàng.",
      "Trên danh sách đơn hàng: [1] Bấm Thêm → [2] Chọn In biên lai tại cột Thao tác.",
      "Trong cửa sổ In biên lai: [1] Tích chọn giao dịch (Paid) → [2] Bấm nút In → chọn mẫu Receipt Landscape → Xem trước / Gửi.",
      "[1] Kiểm tra Phiếu xác nhận thanh toán (Biên lai) hiển thị và in giao cho khách hàng."
    ],
    video: "videos/eoms-create-single.mp4",
    images: [
      { src: "images/eoms-create-single/01_menu_them_moi.png",      caption: "Chọn EOMS → Chọn Chuyển phát nhanh nội địa → Bấm nút Thêm mới" },
      { src: "images/eoms-create-single/02_nguoi_gui.png",          caption: "Người gửi: Chọn hình thức thu gom, nhập SĐT, CCCD, Tên người gửi → Bấm Edit để nhập địa chỉ" },
      { src: "images/eoms-create-single/03_map_nguoi_gui.png",      caption: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp, chọn vị trí gợi ý trên bản đồ → Đồng ý" },
      { src: "images/eoms-create-single/04_nguoi_nhan.png",         caption: "Người nhận: Chọn hình thức phát, nhập SĐT, Tên người nhận → Bấm Edit để nhập địa chỉ" },
      { src: "images/eoms-create-single/05_map_nguoi_nhan.png",     caption: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp, chọn vị trí trên bản đồ → Đồng ý" },
      { src: "images/eoms-create-single/06a_them_kien_hang.png",    caption: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng" },
      { src: "images/eoms-create-single/06_kien_hang.png",          caption: "Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa" },
      { src: "images/eoms-create-single/07_chon_dich_vu.png",       caption: "Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → Chọn Sản phẩm dịch vụ phù hợp" },
      { src: "images/eoms-create-single/08_dich_vu_gtgt_cod.png",   caption: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) → Nhập 500.000 → Xác nhận" },
      { src: "images/eoms-create-single/09_luu_don.png",            caption: "Kiểm tra bảng Số tiền đơn hàng → Bấm nút Lưu để tạo đơn" },
      { src: "images/eoms-create-single/10_ds_bam_thanh_toan.png",  caption: "Sau khi thu tiền cước của KH thì bấm Thanh toán → Submit" },
      { src: "images/eoms-create-single/10_thanh_toan.png",         caption: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Xác nhận thanh toán" },
      { src: "images/eoms-create-single/11_ds_bam_van_don.png",     caption: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác" },
      { src: "images/eoms-create-single/12_thao_tac_van_don.png",   caption: "Tích chọn đơn hàng → Bấm Xem trước vận đơn / In vận đơn" },
      { src: "images/eoms-create-single/13_xem_van_don.png",        caption: "Kiểm tra mẫu Vận đơn A6 hiển thị để in dán lên kiện hàng" },
      { src: "images/eoms-create-single/14_ds_bam_in_bien_lai.png", caption: "Trên danh sách đơn hàng: Bấm Thêm → Chọn In biên lai" },
      { src: "images/eoms-create-single/15_thao_tac_bien_lai.png",  caption: "Tích chọn giao dịch (Paid) → Bấm nút In → Chọn mẫu & Xem trước" },
      { src: "images/eoms-create-single/16_xem_bien_lai.png",       caption: "Kiểm tra Phiếu xác nhận thanh toán (Biên lai) để in giao cho khách hàng" }
    ]
  },
  eomsCreateLot: {
    id: "eoms-create-lot",
    group: "Chấp nhận",
    title: "Tạo đơn lô (1 đơn hàng có nhiều kiện hàng)",
    system: "EOMS",
    description: "Tạo đơn lô (1 đơn hàng gồm nhiều kiện hàng — mỗi kiện có trọng lượng, kích thước và mã vận đơn riêng) trên EOMS, chọn dịch vụ GTGT (COD), thanh toán tại quầy, in toàn bộ vận đơn A6 và in biên lai (dùng chung cho VHX, GDTT & BCVH).",
    steps: [
      "[1] Chọn phân hệ EOMS → [2] Chọn Chuyển phát nhanh nội địa → [3] Bấm nút Thêm mới.",
      "Người gửi: [1] Chọn hình thức thu gom → [2] Nhập SĐT & CCCD → [3] Nhập Tên người gửi → [4] Bấm Edit để nhập địa chỉ người gửi.",
      "Địa chỉ người gửi: [1] Nhập địa chỉ do KH cung cấp → [2] Chọn vị trí gợi ý trên bản đồ → [3] Bấm Đồng ý.",
      "Người nhận: [1] Chọn hình thức phát → [2] Nhập SĐT người nhận → [3] Nhập Tên người nhận → [4] Bấm Edit để nhập địa chỉ người nhận.",
      "Địa chỉ người nhận: [1] Nhập địa chỉ do KH cung cấp → [2] Chọn vị trí gợi ý trên bản đồ → [3] Bấm Đồng ý.",
      "Tại mục Kiện hàng & Mặt hàng: [1] Bấm nút Thêm kiện hàng để tạo Kiện hàng 1.",
      "Kiện hàng 1: [1] Nhập Trọng lượng (g) → [2] Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa.",
      "Thêm kiện hàng thứ 2 trong cùng đơn lô: [1] Kéo xuống cuối Kiện hàng 1 và bấm nút Thêm kiện hàng (có thể bấm nhiều lần nếu đơn lô có nhiều kiện, hoặc bấm Sao chép nếu các kiện giống nhau).",
      "Kiện hàng 2: [1] Nhập Trọng lượng (g) → [2] Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa.",
      "Tại mục Sản phẩm dịch vụ: [1] Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → [2] Chọn sản phẩm dịch vụ phù hợp.",
      "Dịch vụ GTGT: [1] Chọn Dịch vụ GTGT (VD: Phát hàng thu tiền COD) → [2] Nhập số tiền thu hộ → [3] Bấm Xác nhận.",
      "[1] Kiểm tra bảng Số tiền đơn hàng (tổng cước của toàn bộ đơn lô) → [2] Bấm nút Lưu để tạo đơn.",
      "[1] Sau khi thu tiền cước của KH thì bấm Thanh toán tại cột Thao tác trên danh sách đơn hàng → Bấm Submit.",
      "[1] Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Bấm Xác nhận thanh toán → Bấm Tìm kiếm để cập nhật trạng thái.",
      "Trên danh sách đơn hàng: [1] Bấm nút Vận đơn tại cột Thao tác của đơn lô cần in.",
      "Trong cửa sổ Vận đơn: [1] Tích chọn tất cả các kiện hàng trong lô (VD: 2/2 kiện) → [2] Bấm Xem trước vận đơn (hoặc In vận đơn) → chọn mẫu A6 Landscape → Submit.",
      "[1] Kiểm tra mẫu Vận đơn A6 cho từng kiện (hiển thị Parcel No. 1/2, 2/2) → [2] Chuyển trang kiểm tra đủ số lượng kiện và in dán lên từng kiện hàng.",
      "Trên danh sách đơn hàng: [1] Bấm Thêm → [2] Chọn In biên lai tại cột Thao tác.",
      "Trong cửa sổ In biên lai: [1] Tích chọn giao dịch (Paid) → [2] Bấm nút In → chọn mẫu Receipt Landscape → Xem trước / Gửi.",
      "[1] Kiểm tra Phiếu xác nhận thanh toán (hiển thị tổng số kiện Parcel Count & tổng trọng lượng) và in giao cho khách hàng."
    ],
    video: "videos/eoms-create-lot.mp4",
    images: [
      { src: "images/eoms-create-lot/01_menu_them_moi.png",        caption: "Chọn EOMS → Chọn Chuyển phát nhanh nội địa → Bấm nút Thêm mới" },
      { src: "images/eoms-create-lot/02_nguoi_gui.png",            caption: "Người gửi: Chọn hình thức thu gom, nhập SĐT, CCCD, Tên người gửi → Bấm Edit để nhập địa chỉ" },
      { src: "images/eoms-create-lot/03_map_nguoi_gui.png",        caption: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp, chọn vị trí gợi ý trên bản đồ → Đồng ý" },
      { src: "images/eoms-create-lot/04_nguoi_nhan.png",           caption: "Người nhận: Chọn hình thức phát, nhập SĐT, Tên người nhận → Bấm Edit để nhập địa chỉ" },
      { src: "images/eoms-create-lot/05_map_nguoi_nhan.png",       caption: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp, chọn vị trí trên bản đồ → Đồng ý" },
      { src: "images/eoms-create-lot/06a_them_kien_1.png",         caption: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng để tạo Kiện hàng 1" },
      { src: "images/eoms-create-lot/06b_nhap_kien_1.png",         caption: "Kiện hàng 1: Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa" },
      { src: "images/eoms-create-lot/07a_them_kien_2.png",         caption: "Bấm nút Thêm kiện hàng lần nữa để thêm Kiện hàng 2 vào cùng đơn lô" },
      { src: "images/eoms-create-lot/07b_nhap_kien_2.png",         caption: "Kiện hàng 2: Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa" },
      { src: "images/eoms-create-lot/08_chon_dich_vu.png",         caption: "Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → Chọn Sản phẩm dịch vụ phù hợp" },
      { src: "images/eoms-create-lot/09_dich_vu_gtgt_cod.png",     caption: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) → Nhập số tiền thu hộ → Xác nhận" },
      { src: "images/eoms-create-lot/10_luu_don.png",              caption: "Kiểm tra bảng Số tiền đơn hàng → Bấm nút Lưu để tạo đơn lô" },
      { src: "images/eoms-create-lot/11_ds_bam_thanh_toan.png",    caption: "Sau khi thu tiền cước của KH thì bấm Thanh toán → Submit" },
      { src: "images/eoms-create-lot/12_thanh_toan.png",           caption: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Xác nhận thanh toán" },
      { src: "images/eoms-create-lot/13_ds_bam_van_don.png",       caption: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác" },
      { src: "images/eoms-create-lot/14_thao_tac_van_don.png",     caption: "Tích chọn tất cả các kiện trong đơn lô (2/2 kiện) → Bấm Xem trước vận đơn / In vận đơn" },
      { src: "images/eoms-create-lot/15_xem_van_don.png",          caption: "Kiểm tra mẫu Vận đơn A6 của từng kiện (1/2, 2/2) để in dán lên từng kiện hàng" },
      { src: "images/eoms-create-lot/16_ds_bam_in_bien_lai.png",   caption: "Trên danh sách đơn hàng: Bấm Thêm → Chọn In biên lai" },
      { src: "images/eoms-create-lot/17_thao_tac_bien_lai.png",    caption: "Tích chọn giao dịch (Paid) → Bấm nút In → Chọn mẫu Receipt Landscape & Xem trước / Gửi" },
      { src: "images/eoms-create-lot/18_xem_bien_lai.png",         caption: "Kiểm tra Phiếu xác nhận thanh toán (Parcel Count: 2, Total Weight: 8000g) để in giao cho KH" }
    ]
  },
  eomsCreatePartial: {
    id: "eoms-create-partial",
    group: "Chấp nhận",
    title: "Tạo đơn phát 1 phần (trong kiện hàng có mặt hàng)",
    system: "EOMS",
    description: "Tạo đơn phát 1 phần (1 kiện hàng khai báo nhiều mặt hàng bên trong) trên EOMS, chọn dịch vụ GTGT (COD), thanh toán tại quầy, in vận đơn A6 và in biên lai (dùng chung cho VHX, GDTT & BCVH).",
    steps: [
      "[1] Chọn phân hệ EOMS → [2] Chọn Chuyển phát nhanh nội địa → [3] Bấm nút Thêm mới.",
      "Người gửi: [1] Chọn hình thức thu gom → [2] Nhập SĐT & CCCD → [3] Nhập Tên người gửi → [4] Bấm Edit để nhập địa chỉ người gửi.",
      "Địa chỉ người gửi: [1] Nhập địa chỉ do KH cung cấp → [2] Chọn vị trí gợi ý trên bản đồ → [3] Bấm Đồng ý.",
      "Người nhận: [1] Chọn hình thức phát → [2] Nhập SĐT người nhận → [3] Nhập Tên người nhận → [4] Bấm Edit để nhập địa chỉ người nhận.",
      "Địa chỉ người nhận: [1] Nhập địa chỉ do KH cung cấp → [2] Chọn vị trí gợi ý trên bản đồ → [3] Bấm Đồng ý.",
      "Tại mục Kiện hàng & Mặt hàng: [1] Bấm nút Thêm kiện hàng.",
      "[1] Nhập Trọng lượng (g) → [2] Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa.",
      "Khai báo mặt hàng (để phát 1 phần): [1] Bấm Thêm dòng để tạo dòng mới → [2] Chọn loại Mặt hàng và nhập Số lượng tương ứng (có thể bấm Thêm dòng nhiều lần để khai báo nhiều mặt hàng trong cùng 1 kiện).",
      "Tại mục Sản phẩm dịch vụ: [1] Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → [2] Chọn sản phẩm dịch vụ phù hợp.",
      "Dịch vụ GTGT: [1] Chọn Dịch vụ GTGT (VD: Phát hàng thu tiền COD) → [2] Nhập số tiền thu hộ → [3] Bấm Xác nhận.",
      "[1] Kiểm tra thông tin dịch vụ & bảng Số tiền đơn hàng → [2] Bấm nút Lưu để tạo đơn.",
      "[1] Sau khi thu tiền cước của KH thì bấm Thanh toán tại cột Thao tác trên danh sách đơn hàng → Bấm Submit.",
      "[1] Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Bấm Xác nhận thanh toán → Bấm Tìm kiếm để cập nhật trạng thái.",
      "Trên danh sách đơn hàng: [1] Bấm nút Vận đơn tại cột Thao tác của đơn hàng cần in.",
      "Trong cửa sổ Vận đơn: [1] Tích chọn đơn hàng (hiển thị chi tiết các mặt hàng đã khai báo) → [2] Bấm Xem trước vận đơn (hoặc In vận đơn).",
      "Trong cửa sổ Xem trước vận đơn: [1] Chọn mẫu in (A6 Landscape - Vận đơn) → [2] Bấm Submit để xem và in dán lên kiện hàng.",
      "Trên danh sách đơn hàng: [1] Bấm Thêm → [2] Chọn In biên lai tại cột Thao tác.",
      "Trong cửa sổ In biên lai: [1] Tích chọn giao dịch (Paid) → [2] Bấm nút In → chọn mẫu Receipt Landscape → Xem trước / Gửi để in giao cho khách hàng."
    ],
    video: "videos/eoms-create-partial.mp4",
    images: [
      { src: "images/eoms-create-partial/01_menu_them_moi.png",        caption: "Chọn EOMS → Chọn Chuyển phát nhanh nội địa → Bấm nút Thêm mới" },
      { src: "images/eoms-create-partial/02_nguoi_gui.png",            caption: "Người gửi: Chọn hình thức thu gom, nhập SĐT, CCCD, Tên người gửi → Bấm Edit để nhập địa chỉ" },
      { src: "images/eoms-create-partial/03_map_nguoi_gui.png",        caption: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp, chọn vị trí gợi ý trên bản đồ → Đồng ý" },
      { src: "images/eoms-create-partial/04_nguoi_nhan.png",           caption: "Người nhận: Chọn hình thức phát, nhập SĐT, Tên người nhận → Bấm Edit để nhập địa chỉ" },
      { src: "images/eoms-create-partial/05_map_nguoi_nhan.png",       caption: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp, chọn vị trí trên bản đồ → Đồng ý" },
      { src: "images/eoms-create-partial/06a_them_kien_hang.png",      caption: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng" },
      { src: "images/eoms-create-partial/06_kien_hang.png",            caption: "Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa" },
      { src: "images/eoms-create-partial/07_nhap_mat_hang.png",        caption: "Khai báo mặt hàng (Phát 1 phần): Bấm Thêm dòng → Chọn Mặt hàng & nhập Số lượng" },
      { src: "images/eoms-create-partial/08_chon_dich_vu.png",         caption: "Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → Chọn Sản phẩm dịch vụ phù hợp" },
      { src: "images/eoms-create-partial/09_dich_vu_gtgt_cod.png",     caption: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) → Nhập số tiền thu hộ → Xác nhận" },
      { src: "images/eoms-create-partial/10_luu_don.png",              caption: "Kiểm tra thông tin dịch vụ & Số tiền đơn hàng → Bấm nút Lưu để tạo đơn" },
      { src: "images/eoms-create-partial/11_ds_bam_thanh_toan.png",    caption: "Sau khi thu tiền cước của KH thì bấm Thanh toán → Submit" },
      { src: "images/eoms-create-partial/12_thanh_toan.png",           caption: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Xác nhận thanh toán" },
      { src: "images/eoms-create-partial/13_ds_bam_van_don.png",       caption: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác" },
      { src: "images/eoms-create-partial/14_thao_tac_van_don.png",     caption: "Tích chọn đơn hàng (có chi tiết các mặt hàng) → Bấm Xem trước vận đơn / In vận đơn" },
      { src: "images/eoms-create-partial/15_xem_truoc_van_don.png",    caption: "Chọn mẫu in A6 Landscape - Vận đơn → Bấm Submit để xem và in dán lên kiện hàng" },
      { src: "images/eoms-create-partial/16_ds_bam_in_bien_lai.png",   caption: "Trên danh sách đơn hàng: Bấm Thêm → Chọn In biên lai" },
      { src: "images/eoms-create-partial/17_thao_tac_bien_lai.png",    caption: "Tích chọn giao dịch (Paid) → Bấm nút In → Chọn mẫu Receipt Landscape & Xem trước / Gửi" }
    ]
  },
  eomsCreateInstant: {
    id: "eoms-create-instant",
    group: "Chấp nhận",
    title: "Tạo đơn tức thì (gom & phát ngay nội hạt)",
    system: "EOMS",
    description: "Tạo đơn Giao hàng tức thì (Instant Delivery — gom & phát ngay nội hạt) trên EOMS, nhập thông tin người gửi/nhận trên bản đồ, khai báo kiện hàng, tra cứu sản phẩm Instant Delivery, chọn dịch vụ GTGT (COD) và lưu đơn (dùng chung cho VHX, GDTT & BCVH).",
    steps: [
      "Chọn phân hệ EOMS → [1] Tại menu bên trái chọn Giao hàng tức thì → [2] Bấm nút Thêm mới.",
      "Mục Người gửi: [1] Nhập Tên, Số điện thoại, Số CCCD/Số hộ chiếu → [2] Bấm Edit tại mục Địa chỉ chi tiết để chọn vị trí lấy hàng trên bản đồ.",
      "Cửa sổ Pick a location (Địa chỉ người gửi): [1] Nhập địa chỉ cần tìm và chọn vị trí gợi ý chính xác → [2] Bấm Đồng ý.",
      "Mục Người nhận: [1] Nhập Tên, Số điện thoại → [2] Bấm Edit tại mục Địa chỉ chi tiết để chọn vị trí phát hàng trên bản đồ.",
      "Cửa sổ Pick a location (Địa chỉ người nhận): [1] Nhập địa chỉ cần tìm và chọn vị trí gợi ý chính xác → [2] Bấm Đồng ý.",
      "Mục Kiện hàng & Mặt hàng: Bấm Thêm kiện hàng → [1] Nhập Trọng lượng (g), kích thước Chiều dài / Chiều rộng / Chiều cao (cm) và Mô tả hàng hóa.",
      "Tại mục Sản phẩm dịch vụ: [1] Bấm nút Tra cứu để hệ thống tính cước và hiển thị sản phẩm Instant Delivery.",
      "Nếu có dịch vụ GTGT (VD: COD): Bấm Dịch vụ GTGT → [1] Chọn dịch vụ GTGT (Phát hàng thu tiền COD) & nhập số tiền thu hộ → [2] Bấm Xác nhận.",
      "Kiểm tra sản phẩm Instant Delivery và bảng Số tiền đơn hàng → [1] Bấm nút Lưu ở góc dưới phải để tạo đơn.",
      "Đơn hàng tức thì mới tạo hiển thị trên danh sách Giao hàng tức thì: [1] Kiểm tra đơn mới tạo và thao tác Thanh toán / In vận đơn tại cột Thao tác (tương tự đơn lẻ)."
    ],
    video: "videos/eoms-create-instant.mp4",
    images: [
      { src: "images/eoms-create-instant/01_menu_them_moi.png",   caption: "Chọn EOMS → Menu trái Giao hàng tức thì → Bấm nút Thêm mới" },
      { src: "images/eoms-create-instant/02_nguoi_gui.png",       caption: "Người gửi: Nhập Tên, SĐT, CCCD → Bấm Edit để nhập địa chỉ lấy hàng" },
      { src: "images/eoms-create-instant/03_map_nguoi_gui.png",   caption: "Chọn địa chỉ người gửi trên bản đồ Pick a location → Bấm Đồng ý" },
      { src: "images/eoms-create-instant/04_nguoi_nhan.png",      caption: "Người nhận: Nhập Tên, SĐT → Bấm Edit để nhập địa chỉ phát hàng" },
      { src: "images/eoms-create-instant/05_map_nguoi_nhan.png",  caption: "Chọn địa chỉ người nhận trên bản đồ Pick a location → Bấm Đồng ý" },
      { src: "images/eoms-create-instant/06_kien_hang.png",       caption: "Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa" },
      { src: "images/eoms-create-instant/07_tra_cuu_dich_vu.png", caption: "Mục Sản phẩm dịch vụ: Bấm Tra cứu để lấy sản phẩm Instant Delivery" },
      { src: "images/eoms-create-instant/08_dich_vu_gtgt.png",    caption: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) & nhập số tiền → Xác nhận" },
      { src: "images/eoms-create-instant/09_luu_don.png",         caption: "Kiểm tra Số tiền đơn hàng → Bấm nút Lưu để tạo đơn tức thì" },
      { src: "images/eoms-create-instant/10_ds_don_moi.png",      caption: "Đơn hàng tức thì mới tạo hiển thị trên danh sách (Thanh toán / In vận đơn)" }
    ]
  },
  eomsImportBulk: {
    id: "eoms-import-bulk",
    group: "Chấp nhận",
    title: "Nhập số lượng lớn (Import file) cho KHL không nhập app",
    system: "EOMS",
    description: "Tải lên file Excel danh sách đơn hàng cho Khách hàng lớn (KHL) không tự tạo đơn trên app (dùng chung cho VHX, GDTT & BCVH).",
    steps: [
      "Chuẩn bị file Excel đúng mẫu import của EOMS.",
      "Vào chức năng nhập đơn hàng số lượng lớn (Import), chọn file và kiểm tra kết quả.",
      "In vận đơn hàng loạt cho các đơn tạo thành công."
    ],
    images: []
  },
  tmsAdhocDispatch: {
    id: "tms-adhoc-dispatch",
    group: "Giao hàng cho vận chuyển",
    title: "Tạo lệnh điều xe đột xuất (nếu cần)",
    system: "TMS",
    description: "Tạo chuyến tăng cường / điều xe đột xuất trên TMS, gán biển số xe & tài xế và xác nhận phát lệnh khi phát sinh chuyến ngoài lịch cố định.",
    steps: [
      "[1] Chọn phân hệ TMS → [2] Vào menu Điều phối vận tải → [3] Chọn Điều phối chuyến Bưu chính.",
      "Trên màn hình Điều phối chuyến Bưu chính: [1] Bấm nút Tạo chuyến tăng cường.",
      "Trong cửa sổ Tạo chuyến tăng cường — Thông tin chung: [1] Chọn Phương thức vận chuyển → [2] Chọn Nhà vận chuyển → [3] Chọn Phòng ban.",
      "Tại mục Thông tin xe: [1] Chọn Loại phương tiện phù hợp (VD: DLK - Xe máy).",
      "Tại mục Tuyến đường: [1] Tìm và chọn Tên tuyến xe cần điều động đột xuất.",
      "Tại mục Thông tin thời gian: [1] Chọn ngày/giờ dự kiến xuất phát → [2] Bấm Đồng ý.",
      "[1] Kiểm tra thông tin Điểm xuất phát, Danh sách điểm dừng và Điểm đến → [2] Bấm nút Gửi → Đồng ý xác nhận.",
      "Tại bảng Danh sách đơn vận chuyển (tab Chờ xác nhận): [1] Bấm Thêm tại cột Thao tác → [2] Chọn Sửa tài xế/phương tiện.",
      "Trong cửa sổ phân bổ phương tiện: [1] Chọn Biển số xe → [2] Chọn Tài xế (SĐT tự động điền) → [3] Bấm nút Gửi.",
      "Quay lại bảng Danh sách đơn vận chuyển (tab Chờ xác nhận): [1] Tích chọn đơn vận chuyển vừa gán xe/tài xế → [2] Bấm nút Xác nhận để phát lệnh điều xe."
    ],
    video: "videos/tms-adhoc-dispatch.mp4",
    images: [
      { src: "images/tms-adhoc-dispatch/01_menu_tms.png",        caption: "Chọn phân hệ TMS → Điều phối vận tải → Điều phối chuyến Bưu chính" },
      { src: "images/tms-adhoc-dispatch/02_tao_chuyen_btn.png",  caption: "Bấm nút Tạo chuyến tăng cường trên màn hình Điều phối chuyến Bưu chính" },
      { src: "images/tms-adhoc-dispatch/03_thong_tin_chung.png", caption: "Thông tin chung: Chọn Phương thức vận chuyển, Nhà vận chuyển và Phòng ban" },
      { src: "images/tms-adhoc-dispatch/04_thong_tin_xe.png",    caption: "Thông tin xe: Chọn Loại phương tiện phù hợp (VD: DLK - Xe máy)" },
      { src: "images/tms-adhoc-dispatch/05_tuyen_duong.png",     caption: "Tuyến đường: Tìm và chọn Tên tuyến xe cần điều động đột xuất" },
      { src: "images/tms-adhoc-dispatch/06_thoi_gian.png",       caption: "Thông tin thời gian: Chọn ngày/giờ dự kiến xuất phát → Bấm Đồng ý" },
      { src: "images/tms-adhoc-dispatch/07_kiem_tra_gui.png",    caption: "Kiểm tra Điểm xuất phát / Điểm dừng / Điểm đến → Bấm Gửi → Đồng ý" },
      { src: "images/tms-adhoc-dispatch/08_ds_sua_tai_xe.png",   caption: "Tab Chờ xác nhận: Bấm Thêm → Chọn Sửa tài xế/phương tiện" },
      { src: "images/tms-adhoc-dispatch/09_gan_xe_tai_xe.png",   caption: "Chọn Biển số xe → Chọn Tài xế → Bấm nút Gửi" },
      { src: "images/tms-adhoc-dispatch/10_xac_nhan_lenh.png",   caption: "Tích chọn đơn vận chuyển vừa gán xe/tài xế → Bấm nút Xác nhận để phát lệnh" }
    ]
  },
  driverVcc3Tms: {
    id: "driver-vcc3-tms",
    title: "Đến điểm, giao nhận, rời điểm",
    system: "TMS",
    description: "Toàn bộ quy trình lái xe VCC3 trên App TMS: Bắt đầu chuyến, bỏ qua điểm không ghé (nếu có), Điểm danh (Check-in) tại VHX, xác nhận bàn giao & chụp ảnh niêm phong, Xuất bến, đến BCVH Điểm danh, thực hiện Vào bến → Ký → Rời bến và Xuất bến.",
    steps: [
      "Mở App TMS Lái xe: [1] Kiểm tra thông tin chuyến hàng (Mã chuyến, danh sách các điểm dừng) → [2] Bấm nút Bắt đầu để nhận lệnh và khởi hành.",
      "Trường hợp điểm dừng không có hàng / không ghé: Bấm Bỏ qua → [1] Nhập lý do (VD: Ko ghé) → [2] Bấm Xác nhận.",
      "Đến điểm nhận hàng (VD: VHX Quảng Hiệp): Chọn điểm dừng → [1] Bấm ĐIỂM DANH (Check-in vào điểm) và cung cấp Mã chuyến cho nhân viên khai thác quét giao hàng lên xe.",
      "Sau khi VHX quét chất xếp hàng lên xe xong: [1] Bấm nút Xác nhận bàn giao.",
      "Trong cửa sổ Xác nhận bàn giao: [1] Chụp/tải ảnh niêm phong hoặc biên bản bàn giao → [2] Bấm Xác nhận.",
      "Hoàn tất nhận hàng tại VHX: [1] Bấm nút XUẤT BẾN (Check-out ra điểm) để di chuyển sang điểm tiếp theo.",
      "Đến điểm giao hàng (VD: BCVH — BCP Cư Mgar): Chọn điểm dừng → [1] Bấm ĐIỂM DANH (Check-in vào điểm).",
      "Tại mục Vận hành bến: [1] Bấm chọn Cửa giao/nhận 1 để thực hiện thủ tục bàn giao tại bến.",
      "Trong màn hình Cửa giao/nhận 1: [1] Ký xác nhận điện tử trên màn hình → [2] Thực hiện lần lượt 3 bước: Vào bến → Ký → Rời bến.",
      "Quay lại màn hình Điểm dừng (đã tích xanh đủ Vào bến / Ký / Rời bến): [1] Bấm XUẤT BẾN để hoàn tất bàn giao hàng tại BCVH."
    ],
    video: "videos/driver-vcc3-tms.mp4",
    images: [
      { src: "images/driver-vcc3-tms/01_bat_dau.png",           caption: "Mở App TMS Lái xe → Kiểm tra chuyến hàng → Bấm Bắt đầu" },
      { src: "images/driver-vcc3-tms/02_bo_qua_diem.png",       caption: "Nếu điểm không ghé: Bấm Bỏ qua → Nhập lý do → Xác nhận" },
      { src: "images/driver-vcc3-tms/03_diem_danh_vhx.png",     caption: "Đến điểm nhận hàng (VHX): Bấm ĐIỂM DANH (Check-in) & cung cấp mã Trip" },
      { src: "images/driver-vcc3-tms/04_xac_nhan_ban_giao.png", caption: "Sau khi VHX chất xếp xong → Bấm Xác nhận bàn giao" },
      { src: "images/driver-vcc3-tms/05_chup_anh_ban_giao.png", caption: "Chụp/tải ảnh niêm phong hoặc biên bản bàn giao → Bấm Xác nhận" },
      { src: "images/driver-vcc3-tms/06_xuat_ben_vhx.png",      caption: "Bấm XUẤT BẾN (Check-out) để di chuyển sang điểm tiếp theo" },
      { src: "images/driver-vcc3-tms/07_diem_danh_bcvh.png",    caption: "Đến điểm giao hàng (BCVH): Bấm ĐIỂM DANH (Check-in)" },
      { src: "images/driver-vcc3-tms/08_cua_giao_nhan.png",     caption: "Bấm chọn Cửa giao/nhận 1 trong mục Vận hành bến" },
      { src: "images/driver-vcc3-tms/09_vao_ben_ky_roi.png",    caption: "Thực hiện lần lượt: Vào bến → Ký xác nhận điện tử → Rời bến" },
      { src: "images/driver-vcc3-tms/10_xuat_ben_bcvh.png",     caption: "Quay lại màn hình điểm dừng → Bấm XUẤT BẾN để hoàn tất bàn giao" }
    ]
  },
  bcvhAuditBag: {
    id: "bcvh-audit-bag",
    group: "Khai thác",
    title: "Đối kiểm bưu gửi trong túi",
    system: "SCS",
    description: "Vào Kiểm tra túi lớn (SCS), quét mã túi lớn nhận từ VHX, quét đối kiểm từng mã kiện con bên trong túi đến khi Xác minh đúng và bấm Hoàn tất kiểm tra.",
    steps: [
      "Trên Bàn làm việc quét (SCS) → Tồn kho → Kiểm tra túi lớn: [1] Quét hoặc nhập số bao (mã túi lớn) cần đối kiểm.",
      "[1] Quét mã kiện con trong bao → [2] Theo dõi danh sách Chi tiết kiện con trong bao (hiển thị trạng thái Chưa quét / Xác minh đúng).",
      "[1] Quét đủ các mã kiện con chuyển xanh Xác minh đúng → [2] Bấm nút Hoàn tất kiểm tra ở góc dưới phải.",
      "Trong hộp thoại Xác nhận hoàn tất kiểm tra: [1] Kiểm tra tổng đã quét / kiện trong danh sách → [2] Bấm Có, hoàn tất.",
      "[1] Hệ thống thông báo Kiểm tra hoàn tất — bấm Xác nhận và tiếp tục quét túi lớn tiếp theo."
    ],
    video: "videos/bcvh-audit-bag.mp4",
    images: [
      { src: "images/bcvh-audit-bag/01_quet_so_bao.png",       caption: "Mở Kiểm tra túi lớn (SCS) → Quét hoặc nhập số bao (mã túi lớn)" },
      { src: "images/bcvh-audit-bag/02_ds_kien_trong_bao.png", caption: "Xem danh sách Chi tiết kiện con trong bao và bắt đầu quét từng kiện" },
      { src: "images/bcvh-audit-bag/03_quet_xac_minh.png",     caption: "Quét đủ kiện con chuyển trạng thái Xác minh đúng → Bấm Hoàn tất kiểm tra" },
      { src: "images/bcvh-audit-bag/04_xac_nhan_hoan_tat.png", caption: "Kiểm tra số liệu trên hộp thoại Xác nhận hoàn tất kiểm tra → Bấm Có, hoàn tất" },
      { src: "images/bcvh-audit-bag/05_hoan_tat.png",          caption: "Hệ thống báo Kiểm tra hoàn tất → Bấm Xác nhận để quét túi tiếp theo" }
    ]
  },
  bcvhCreateVcc2Trip: {
    id: "bcvh-create-vcc2-trip",
    group: "Giao hàng cho vận chuyển",
    title: "Tạo chuyến tăng cường VCC2",
    system: "TMS",
    description: "Tạo chuyến tăng cường VCC2 (BCVH → KTC1) trên TMS, chọn loại xe tải, tuyến đường VCC2, gán biển số xe & tài xế và bấm Xác nhận phát lệnh.",
    steps: [
      "[1] Chọn phân hệ TMS → [2] Vào menu Điều phối vận tải → [3] Chọn Điều phối chuyến Bưu chính.",
      "Trên màn hình Điều phối chuyến Bưu chính: [1] Bấm nút Tạo chuyến tăng cường.",
      "Mục Thông tin chung: [1] Chọn Phương thức vận chuyển (Đường bộ - Tuyến...) → [2] Chọn Nhà vận chuyển (VD: DLK - ĐỘI XE TẢI...).",
      "Mục Thông tin xe: [1] Chọn Loại phương tiện phù hợp (VD: DLK - Xe tải 0.65 tấn).",
      "Mục Tuyến đường: [1] Tìm và chọn Tên tuyến xe VCC2 (VD: DLK - Buôn Ma Thuột - Cư MGar...).",
      "[1] Chọn thời gian khởi hành & kiểm tra Điểm xuất phát / Điểm dừng / Điểm đến → [2] Bấm nút Gửi → Đồng ý xác nhận.",
      "Tab Chờ xác nhận → Bấm Thêm → Sửa tài xế/phương tiện: [1] Chọn Biển số xe → [2] Chọn Tài xế → [3] Bấm nút Gửi.",
      "Quay lại bảng Danh sách đơn vận chuyển (tab Chờ xác nhận): [1] Tích chọn đơn vận chuyển vừa gán xe/tài xế → [2] Bấm nút Xác nhận để phát lệnh VCC2."
    ],
    video: "videos/bcvh-create-vcc2-trip.mp4",
    images: [
      { src: "images/bcvh-create-vcc2-trip/01_menu_tms.png",        caption: "Chọn phân hệ TMS → Điều phối vận tải → Điều phối chuyến Bưu chính" },
      { src: "images/bcvh-create-vcc2-trip/02_tao_chuyen_btn.png",  caption: "Bấm nút Tạo chuyến tăng cường trên màn hình Điều phối chuyến Bưu chính" },
      { src: "images/bcvh-create-vcc2-trip/03_thong_tin_chung.png", caption: "Thông tin chung: Chọn Phương thức vận chuyển và Nhà vận chuyển" },
      { src: "images/bcvh-create-vcc2-trip/04_thong_tin_xe.png",    caption: "Thông tin xe: Chọn Loại phương tiện (VD: DLK - Xe tải 0.65 tấn)" },
      { src: "images/bcvh-create-vcc2-trip/05_tuyen_duong.png",     caption: "Tuyến đường: Tìm và chọn Tên tuyến xe VCC2 (BCVH → KTC1)" },
      { src: "images/bcvh-create-vcc2-trip/06_thoi_gian_gui.png",   caption: "Chọn thời gian khởi hành, kiểm tra điểm dừng → Bấm Gửi → Đồng ý" },
      { src: "images/bcvh-create-vcc2-trip/07_gan_xe_tai_xe.png",   caption: "Sửa tài xế/phương tiện: Chọn Biển số xe & Tài xế → Bấm Gửi" },
      { src: "images/bcvh-create-vcc2-trip/08_xac_nhan_lenh.png",   caption: "Tích chọn đơn vận chuyển → Bấm Xác nhận để phát lệnh điều xe VCC2" }
    ]
  },
  ktc1ReceiveVcc2: {
    id: "ktc1-receive-vcc2",
    group: "Nhận hàng từ vận chuyển",
    title: "Nhận hàng từ xe VCC2",
    system: "SCS",
    description: "Trên Bàn làm việc quét (SCS) tại KTC1: chọn Nhập kho, quét số Trip / chọn phiếu chờ nhận từ xe VCC2, quét từng kiện/túi đến 100% và bấm Hoàn tất phiếu nhập kho.",
    steps: [
      "Trên Bàn làm việc quét (SCS) tại KTC1: Tại mục Nhập kho → [1] Chọn Nhập kho.",
      "[1] Quét mã Kiện/Túi lớn/Container sau khi chọn số Trip VCC2 → [2] Theo dõi Số kiện kế hoạch / Số kiện đã nhận / Tiến độ nhận.",
      "[1] Tiếp tục quét từng mã kiện hàng / túi lớn từ xe VCC2 → [2] Tiến độ nhận tự động cập nhật (25%, 50%, 75%...).",
      "[1] Khi Tiến độ nhận đạt 100% (đủ toàn bộ số kiện) → [2] Bấm nút Hoàn tất phiếu nhập kho.",
      "[1] Hệ thống thông báo Đã hoàn tất phiếu nhập kho tại KTC1."
    ],
    video: "videos/ktc1-receive-vcc2.mp4",
    images: [
      { src: "images/ktc1-receive-vcc2/01_chon_nhap_kho.png",  caption: "Trên Bàn làm việc quét (SCS) tại KTC1: Mục Nhập kho → Chọn Nhập kho" },
      { src: "images/ktc1-receive-vcc2/02_man_hinh_nhap.png",  caption: "Mở phiếu nhập kho theo số Trip VCC2 và chuẩn bị quét từng kiện/túi" },
      { src: "images/ktc1-receive-vcc2/03_quet_kien_nhap.png", caption: "Quét từng mã kiện hàng / túi lớn từ xe VCC2 và theo dõi tiến độ nhận" },
      { src: "images/ktc1-receive-vcc2/04_hoan_tat_nhap.png",  caption: "Khi tiến độ đạt 100% → Bấm nút Hoàn tất phiếu nhập kho" },
      { src: "images/ktc1-receive-vcc2/05_hoan_thanh.png",     caption: "Hệ thống thông báo Đã hoàn tất phiếu nhập kho tại KTC1" }
    ]
  },
  driverVcc2Tms: {
    id: "driver-vcc2-tms",
    title: "Đến điểm, giao nhận, rời điểm",
    system: "TMS",
    description: "Quy trình lái xe VCC2 trên App TMS: Bắt đầu chuyến (BCVH → KTC1), Điểm danh tại BCVH, xác nhận bàn giao & chụp ảnh niêm phong, Xuất bến, đến KTC1 Điểm danh, Vào bến → Ký → Rời bến và Xuất bến.",
    steps: [
      "Mở App TMS Lái xe: [1] Kiểm tra thông tin chuyến VCC2 (Mã chuyến, điểm lấy hàng BCVH → điểm dỡ hàng KTC1) → [2] Bấm nút Bắt đầu.",
      "Đến BCVH (VD: BCP Cư Mgar): Bấm ĐIỂM DANH (Check-in) → Sau khi BCVH chất xếp hàng lên xe xong, [1] bấm nút Xác nhận bàn giao.",
      "Trong cửa sổ Xác nhận bàn giao: [1] Chụp/tải ảnh niêm phong xe → [2] Bấm Xác nhận.",
      "Hoàn tất nhận hàng tại BCVH: [1] Bấm nút XUẤT BẾN để di chuyển lên KTC1.",
      "Đến KTC1 (VD: KTC1 Đắk Lắk): Chọn điểm dừng → [1] Bấm nút ĐIỂM DANH (Check-in).",
      "Tại Cửa giao/nhận của KTC1: [1] Ký xác nhận điện tử trên màn hình → [2] Thực hiện lần lượt 3 bước: Vào bến → Ký → Rời bến.",
      "Quay lại màn hình Điểm dừng (đã tích xanh đủ Vào bến / Ký / Rời bến): [1] Bấm nút XUẤT BẾN để hoàn tất chuyến VCC2."
    ],
    video: "videos/driver-vcc2-tms.mp4",
    images: [
      { src: "images/driver-vcc2-tms/01_bat_dau.png",            caption: "Mở App TMS Lái xe → Kiểm tra chuyến VCC2 (BCVH → KTC1) → Bấm Bắt đầu" },
      { src: "images/driver-vcc2-tms/02_xac_nhan_ban_giao.png",  caption: "Điểm danh tại BCVH → Sau khi chất xếp xong, bấm Xác nhận bàn giao" },
      { src: "images/driver-vcc2-tms/03_chup_anh_niemphong.png", caption: "Chụp/tải ảnh niêm phong xe → Bấm Xác nhận" },
      { src: "images/driver-vcc2-tms/04_xuat_ben_bcvh.png",      caption: "Bấm XUẤT BẾN tại BCVH để di chuyển đến KTC1" },
      { src: "images/driver-vcc2-tms/05_diem_danh_ktc1.png",     caption: "Đến KTC1 → Bấm ĐIỂM DANH (Check-in)" },
      { src: "images/driver-vcc2-tms/06_vao_ben_ky_roi.png",     caption: "Tại Cửa giao/nhận: Thực hiện lần lượt Vào bến → Ký → Rời bến" },
      { src: "images/driver-vcc2-tms/07_xuat_ben_ktc1.png",      caption: "Quay lại màn hình điểm dừng → Bấm XUẤT BẾN hoàn tất chuyến VCC2" }
    ]
  },
  bcvhReceiveDelivery: {
    id: "bcvh-receive-delivery",
    title: "Nhận hàng từ xe VCC2 (Nhận hàng phát)",
    system: "SCS",
    description: "Trên Bàn làm việc quét (SCS) tại BCVH Phát: vào Nhập kho (không có mã chuyến), bấm + Tạo nhiệm vụ nhập kho mới, quét mã vận đơn / kiện hàng và bấm Hoàn tất nhập kho.",
    steps: [
      "Trên Bàn làm việc quét (SCS) tại BCVH Phát → Nhập kho (không có mã chuyến): [1] Bấm nút + Tạo nhiệm vụ nhập kho mới.",
      "[1] Quét mã vận đơn / kiện hàng nhận về bưu cục phát (hệ thống báo Quét thành công) → [2] Bấm nút Hoàn tất nhập kho.",
      "[1] Hệ thống thông báo Hoàn tất nhập kho — hàng đã sẵn sàng đưa lên ô kệ bưu tá."
    ],
    video: "videos/bcvh-receive-delivery.mp4",
    images: [
      { src: "images/bcvh-receive-delivery/01_tao_nhiem_vu.png",  caption: "Vào Nhập kho (không có mã chuyến) trên SCS → Bấm + Tạo nhiệm vụ nhập kho mới" },
      { src: "images/bcvh-receive-delivery/02_quet_hoan_tat.png", caption: "Quét mã vận đơn / kiện hàng nhận về bưu cục phát → Bấm Hoàn tất nhập kho" },
      { src: "images/bcvh-receive-delivery/03_hoan_thanh.png",    caption: "Hệ thống thông báo Hoàn tất nhập kho về bưu cục phát" }
    ]
  },
  bcvhSortShelf: {
    id: "bcvh-sort-shelf",
    title: "Xếp hàng lên kệ (Phân hàng cho bưu tá)",
    system: "SCS",
    description: "Trên Bàn làm việc quét (SCS): vào Tồn kho → Xếp hàng lên kệ, quét mã vận đơn, bấm Chọn ô và chọn đúng ô/tuyến của bưu tá để đưa hàng vào vị trí.",
    steps: [
      "Trên Bàn làm việc quét (SCS): Tại mục Tồn kho → [1] Chọn Xếp hàng lên kệ.",
      "[1] Quét mã vận đơn các bưu gửi cần sắp xếp lên ô bưu tá → [2] Bấm nút Chọn ô ở góc dưới phải.",
      "Tại mục Ô khả dụng: [1] Kiểm tra đúng ô/kệ tuyến phát (VD: Ô 1) → [2] Bấm Đưa hàng vào vị trí ô này.",
      "[1] Hệ thống thông báo Đưa hàng vào vị trí thành công (hiển thị Mã ô, Mã kệ và Số thành công)."
    ],
    video: "videos/bcvh-sort-shelf.mp4",
    images: [
      { src: "images/bcvh-sort-shelf/01_chon_xep_ke.png", caption: "Trên Bàn làm việc quét (SCS): Mục Tồn kho → Chọn Xếp hàng lên kệ" },
      { src: "images/bcvh-sort-shelf/02_quet_chon_o.png", caption: "Quét mã vận đơn cần chia tuyến phát → Bấm nút Chọn ô" },
      { src: "images/bcvh-sort-shelf/03_dua_vao_o.png",   caption: "Chọn đúng Ô / tuyến bưu tá (VD: Ô 1) → Bấm Đưa hàng vào vị trí ô này" },
      { src: "images/bcvh-sort-shelf/04_hoan_thanh.png",  caption: "Hệ thống thông báo Đưa hàng vào vị trí thành công" }
    ]
  },
  bcvhHandleReturn: {
    id: "bcvh-handle-return",
    title: "Xử lý chuyển hoàn",
    system: "FMLM",
    description: "Trên FMLM: xử lý ngoại lệ tạo đơn chiều về, mở Mã đơn hàng liên quan để copy Số hiệu chuyển trả mới, sau đó sang Bàn làm việc quét (SCS) → Đóng túi nhiều cấp để đóng túi chiều hoàn và in nhãn túi.",
    steps: [
      "[1] Chọn phân hệ FMLM → [2] Tại menu bên trái chọn Quản lý ngoại lệ.",
      "Trong Quản lý ngoại lệ: [1] Tìm theo Mã vận đơn (VD: CP630005060VN, TỪ CHỐI NHẬN HÀNG) → [2] Bấm Xử lý tại cột Thao tác.",
      "Trong cửa sổ Xử lý ngoại lệ (Processing Form): [1] Chọn Handle Type là Process → [2] Nhóm phương án xử lý: Tạo đơn chiều về → [3] Phương án xử lý: Hoàn trả toàn bộ cho người gửi (hoặc Hoàn trả về bưu cục gốc).",
      "[1] Nhập Remark (ghi chú, VD: Từ chối nhận. Chuyển hoàn cho SDR) → [2] Bấm nút Submit.",
      "Hệ thống tự động sinh đơn chiều về: [1] Bấm vào Mã đơn hàng liên quan (VD: VNPE26120700000115) để mở chi tiết đơn hoàn.",
      "Trong Chi tiết đơn hàng (mục Kiện hàng 1): [1] Lấy/copy Mã vận đơn mới của đơn chuyển hoàn (VD: CP620004056VN).",
      "Chuyển sang Bàn làm việc quét (SCS) → mục Tồn kho → [1] Chọn Đóng túi nhiều cấp (thiết lập trạm làm việc & bấm Bắt đầu đóng bao).",
      "[1] Quét/nhập Mã vận đơn hoàn mới (CP620004056VN) → [2] Hệ thống chia vào ô CHUTE-001 (hướng KTC1 Đắk Lắk) → Bấm Đóng tại ô chia → Xác nhận đóng.",
      "Mở ô CHUTE-001 vừa đóng: [1] Bấm In nhãn túi để dán lên túi chuyển hoàn → [2] Bấm Kết thúc tác vụ phân loại."
    ],
    video: "videos/bcvh-handle-return.mp4",
    images: [
      { src: "images/bcvh-handle-return/01_menu.png",             caption: "Chọn phân hệ FMLM → Menu trái Quản lý ngoại lệ" },
      { src: "images/bcvh-handle-return/02_chon_xu_ly.png",       caption: "Tìm vận đơn phát không thành công → Bấm Xử lý" },
      { src: "images/bcvh-handle-return/03_phuong_an.png",        caption: "Chọn Handle Type: Process → Tạo đơn chiều về → Hoàn trả toàn bộ cho người gửi" },
      { src: "images/bcvh-handle-return/04_remark_submit.png",    caption: "Nhập Remark (ghi chú) → Bấm nút Submit" },
      { src: "images/bcvh-handle-return/05_mo_don_hoan.png",      caption: "Bấm vào Mã đơn hàng liên quan (đơn hoàn mới sinh) để mở chi tiết" },
      { src: "images/bcvh-handle-return/06_copy_shbg_hoan.png",   caption: "Copy Mã vận đơn mới của đơn chuyển hoàn (VD: CP620004056VN)" },
      { src: "images/bcvh-handle-return/07_chon_dong_tui.png",    caption: "Chuyển sang Bàn làm việc quét (SCS) → Tồn kho → Đóng túi nhiều cấp" },
      { src: "images/bcvh-handle-return/08_quet_dong_tui.png",    caption: "Quét Mã vận đơn hoàn mới vào ô CHUTE-001 → Bấm Đóng → Xác nhận đóng" },
      { src: "images/bcvh-handle-return/09_in_nhan_ket_thuc.png", caption: "Mở ô CHUTE-001 bấm In nhãn túi → Bấm Kết thúc tác vụ phân loại" }
    ]
  },
  scsBagging: {
    id: "scs-bagging",
    group: "Khai thác",
    title: "Đóng bưu gửi vào túi",
    system: "SCS",
    description: "Trên Bàn làm việc quét (SCS): vào Đóng túi nhiều cấp, thiết lập trạm làm việc & quy cách túi lớn, quét mã bưu kiện phân vào ô hướng đi, bấm Đóng → Xác nhận đóng, In nhãn túi và Kết thúc tác vụ phân loại.",
    steps: [
      "Trên Bàn làm việc quét (SCS): Tại mục Tồn kho → [1] Chọn Đóng túi nhiều cấp.",
      "Trong màn hình Đóng túi nhiều cấp — Thiết lập: [1] Chọn Trạm làm việc → [2] Chọn Loại bao lớn (Túi lớn) → [3] Chọn Quy cách túi → [4] Bấm Bắt đầu đóng bao.",
      "[1] Quét từng mã bưu kiện cần đóng túi → [2] Hệ thống tự động chia vào ô hướng đi (VD: CHUTE-001). Khi quét đủ kiện trong túi, bấm nút Đóng tại ô chia.",
      "Trong cửa sổ Xác nhận đầy và đóng: [1] Quét nhãn bao in sẵn (tùy chọn, bỏ qua sẽ dùng mã hệ thống) → [2] Bấm Xác nhận đóng.",
      "Bấm vào ô CHUTE-001 vừa đóng: [1] Kiểm tra Số túi lớn (trạng thái Đã đóng gói) → [2] Bấm In nhãn túi để in dán lên túi (hoặc bấm Xem bưu kiện để đối chiếu).",
      "Sau khi hoàn tất đóng các túi: [1] Bấm nút Kết thúc tác vụ phân loại ở góc dưới phải."
    ],
    video: "videos/scs-bagging.mp4",
    images: [
      { src: "images/scs-bagging/01_chon_dong_tui.png",   caption: "Trên Bàn làm việc quét (SCS): Mục Tồn kho → Chọn Đóng túi nhiều cấp" },
      { src: "images/scs-bagging/02_thiet_lap_bao.png",   caption: "Chọn Trạm làm việc, Loại bao lớn (Túi lớn), Quy cách → Bấm Bắt đầu đóng bao" },
      { src: "images/scs-bagging/03_quet_kien_vao_o.png", caption: "Quét mã bưu kiện phân vào ô hướng đi → Bấm nút Đóng tại ô chia khi đủ kiện" },
      { src: "images/scs-bagging/04_dong_bao.png",        caption: "Xác nhận đầy và đóng: Quét nhãn bao in sẵn (tùy chọn) → Bấm Xác nhận đóng" },
      { src: "images/scs-bagging/05_in_nhan_tui.png",     caption: "Mở ô CHUTE-001 xem mã túi lớn (Đã đóng gói) → Bấm In nhãn túi" },
      { src: "images/scs-bagging/06_ket_thuc.png",        caption: "Bấm Kết thúc tác vụ phân loại ở góc dưới phải để hoàn tất ca đóng túi" }
    ]
  },
  ktc1Bagging: {
    id: "ktc1-bagging",
    group: "Khai thác",
    title: "Đóng bưu gửi vào túi",
    system: "SCS",
    description: "Trên Bàn làm việc quét (SCS) tại KTC1: chọn Đóng túi nhiều cấp, thiết lập bàn chia túi & quy cách bao tải, quét mã kiện phân vào các ô hướng đi, đóng từng bao, in nhãn túi và bấm Kết thúc tác vụ phân loại.",
    steps: [
      "Trên Bàn làm việc quét (SCS) tại KTC1: Tại mục Tồn kho → [1] Chọn Đóng túi nhiều cấp.",
      "Trong màn hình Đóng túi nhiều cấp — Thiết lập: [1] Chọn Trạm làm việc (VD: DLKK001-SW-001 Bàn chia túi NT) → [2] Chọn Loại bao lớn (Túi lớn) → [3] Chọn Quy cách → [4] Bấm Bắt đầu đóng bao.",
      "[1] Quét/nhập từng mã bưu kiện — hệ thống tự động chia vào các ô hướng đi (CHUTE-004, CHUTE-005, CHUTE-006...) → [2] Khi quét đủ kiện trong từng ô, bấm nút Đóng tại ô chia tương ứng.",
      "Trong cửa sổ Xác nhận đầy và đóng: [1] Quét nhãn bao in sẵn (tùy chọn, bỏ qua sẽ dùng mã hệ thống) → [2] Bấm Xác nhận đóng.",
      "Mở từng ô chia vừa đóng (VD: Ô CHUTE-006): [1] Kiểm tra Số túi lớn (trạng thái Đã đóng gói) → [2] Bấm In nhãn túi để in dán lên túi (lặp lại cho các ô còn lại).",
      "Sau khi đóng & in nhãn xong tất cả các túi: [1] Bấm Kết thúc tác vụ phân loại ở góc dưới phải → [2] Bấm Xác nhận kết thúc."
    ],
    video: "videos/ktc1-bagging.mp4",
    images: [
      { src: "images/ktc1-bagging/01_chon_dong_tui.png", caption: "Trên Bàn làm việc quét (SCS) tại KTC1: Mục Tồn kho → Chọn Đóng túi nhiều cấp" },
      { src: "images/ktc1-bagging/02_thiet_lap.png",     caption: "Chọn Trạm làm việc (Bàn chia túi NT), Loại bao lớn, Quy cách → Bắt đầu đóng bao" },
      { src: "images/ktc1-bagging/03_quet_chia_o.png",   caption: "Quét mã kiện phân vào các ô hướng đi (CHUTE) → Bấm Đóng tại từng ô chia" },
      { src: "images/ktc1-bagging/04_xac_nhan_dong.png", caption: "Xác nhận đầy và đóng: Quét nhãn bao in sẵn (tùy chọn) → Bấm Xác nhận đóng" },
      { src: "images/ktc1-bagging/05_in_nhan_tui.png",   caption: "Mở từng ô đã đóng kiểm tra Số túi lớn → Bấm In nhãn túi" },
      { src: "images/ktc1-bagging/06_ket_thuc.png",      caption: "Bấm Kết thúc tác vụ phân loại → Xác nhận kết thúc" }
    ]
  },
  ktc1AdhocTrip: {
    id: "ktc1-adhoc-trip",
    group: "Giao hàng cho vận chuyển",
    title: "Tạo chuyến VCC2 tăng cường",
    system: "TMS",
    description: "Trên TMS tại KTC1: vào Điều phối vận tải → Điều phối chuyến Bưu chính, bấm Tạo chuyến tăng cường, chọn phương thức, nhà vận chuyển, phòng ban, loại xe, tuyến đường, thời gian khởi hành, gán biển số xe & tài xế rồi bấm Xác nhận phát lệnh.",
    steps: [
      "[1] Chọn phân hệ TMS → [2] Vào menu Điều phối vận tải → Điều phối chuyến Bưu chính → [3] Bấm nút Tạo chuyến tăng cường.",
      "Mục Thông tin chung: [1] Chọn Phương thức vận chuyển (Đường bộ - Tuyến...) → [2] Chọn Nhà vận chuyển (DLK - ĐỘI XE TẢI...) → [3] Chọn Phòng ban.",
      "Mục Thông tin xe: [1] Chọn Loại phương tiện phù hợp (VD: DLK - Xe tải 1.6...).",
      "Mục Tuyến đường: [1] Tìm và chọn Tên tuyến xe (VD: DLK - Buôn Ma Thuột - Ea Súp - Chuyến 1 - đi).",
      "[1] Chọn Thời gian khởi hành & kiểm tra Điểm xuất phát / Điểm dừng / Điểm đến → [2] Bấm Gửi (→ hộp thoại xác nhận bấm Đồng ý).",
      "Tại Danh sách đơn vận chuyển (tab Chờ xác nhận): [1] Bấm Sửa tại cột Thao tác để gán xe và tài xế.",
      "Trong cửa sổ Sửa tài xế/phương tiện: [1] Chọn Biển số xe (VD: 29C-676.98) → [2] Chọn Tài xế → [3] Bấm Gửi.",
      "Quay lại bảng Danh sách đơn vận chuyển: [1] Tích chọn đơn vận chuyển vừa gán xe/tài xế → [2] Bấm Xác nhận để phát lệnh điều xe."
    ],
    video: "videos/ktc1-adhoc-trip.mp4",
    images: [
      { src: "images/ktc1-adhoc-trip/01_menu_tao_chuyen.png", caption: "Chọn TMS → Điều phối vận tải → Điều phối chuyến Bưu chính → Tạo chuyến tăng cường" },
      { src: "images/ktc1-adhoc-trip/02_thong_tin_chung.png", caption: "Thông tin chung: Chọn Phương thức vận chuyển, Nhà vận chuyển và Phòng ban" },
      { src: "images/ktc1-adhoc-trip/03_thong_tin_xe.png",    caption: "Thông tin xe: Chọn Loại phương tiện phù hợp" },
      { src: "images/ktc1-adhoc-trip/04_tuyen_duong.png",     caption: "Tuyến đường: Tìm và chọn Tên tuyến xe cần điều phối" },
      { src: "images/ktc1-adhoc-trip/05_thoi_gian_gui.png",   caption: "Chọn Thời gian khởi hành, kiểm tra điểm dừng → Bấm Gửi → Đồng ý" },
      { src: "images/ktc1-adhoc-trip/06_sua_xe_tai_xe.png",   caption: "Tại Danh sách đơn vận chuyển (Chờ xác nhận) → Bấm Sửa" },
      { src: "images/ktc1-adhoc-trip/07_gan_xe_tai_xe.png",   caption: "Chọn Biển số xe và Tài xế → Bấm Gửi" },
      { src: "images/ktc1-adhoc-trip/08_xac_nhan_lenh.png",   caption: "Tích chọn đơn vận chuyển → Bấm Xác nhận để phát lệnh điều xe" }
    ]
  },
  ktc1HandoverVehicle: {
    id: "ktc1-handover-vehicle",
    group: "Giao hàng cho vận chuyển",
    title: "Giao túi/kiện cho xe VCC2",
    system: "SCS",
    description: "Trên Bàn làm việc quét (SCS) tại KTC1: vào Xuất kho → Chất xếp, chọn vận đơn chuyến xe đã đăng ký, quét mã túi lớn / kiện hàng lên xe, bấm Xe đầy và xác nhận in phiếu bàn giao.",
    steps: [
      "Trên Bàn làm việc quét (SCS) → Xuất kho → Chất xếp: [1] Quét số Trip hoặc chọn vận đơn chuyến xe đã đăng ký (trạng thái Chờ xếp hàng).",
      "[1] Quét/nhập từng mã bưu kiện, túi lớn hoặc lồng xe giao lên xe → [2] Kiểm tra danh sách Chi tiết đã xếp hàng và số lượng Túi lớn / Tổng cộng.",
      "Sau khi quét đủ toàn bộ túi/kiện lên xe: [1] Bấm nút Xe đầy màu cam ở góc dưới phải.",
      "Trong cửa sổ Xác nhận xe đầy: Kiểm tra Phiếu giao nhận, Số lệnh vận chuyển, Biển số xe, số lượng đã xếp → [1] Bấm Xác nhận xe đầy, in phiếu bàn giao.",
      "[1] Hệ thống thông báo Xác nhận xe đầy hoàn thành → [2] Có thể bấm In lại phiếu hoặc Bắt đầu nhiệm vụ mới."
    ],
    video: "videos/ktc1-handover-vehicle.mp4",
    images: [
      { src: "images/ktc1-handover-vehicle/01_chon_van_don.png",    caption: "Xuất kho → Chất xếp: Quét số Trip hoặc chọn vận đơn chuyến xe đã đăng ký" },
      { src: "images/ktc1-handover-vehicle/02_quet_hang.png",       caption: "Quét mã túi lớn / kiện hàng lên xe & kiểm tra Chi tiết đã xếp hàng" },
      { src: "images/ktc1-handover-vehicle/03_bam_xe_day.png",      caption: "Sau khi quét đủ hàng lên xe → Bấm nút Xe đầy ở góc dưới phải" },
      { src: "images/ktc1-handover-vehicle/04_xac_nhan_xe_day.png", caption: "Kiểm tra thông tin chuyến → Bấm Xác nhận xe đầy, in phiếu bàn giao" },
      { src: "images/ktc1-handover-vehicle/05_hoan_thanh.png",      caption: "Xác nhận xe đầy hoàn thành (In lại phiếu hoặc Bắt đầu nhiệm vụ mới)" }
    ]
  },
  scsStageWaiting: {
    id: "scs-stage-waiting",
    group: "Khai thác",
    title: "Đưa hàng vào vị trí chờ giao",
    system: "SCS",
    description: "Quét mã túi (với hàng đóng túi) hoặc mã vận đơn (với kiện đi ngoài) để đưa vào vị trí chờ bàn giao lên xe.",
    steps: [
      "Chọn chức năng Đưa hàng vào vị trí trên Bàn làm việc quét (SCS).",
      "Quét mã túi đối với túi hàng; quét mã vận đơn đối với kiện đi ngoài để đưa vào vị trí chờ giao."
    ],
    images: []
  },
  bmsCollectDebt: {
    id: "bms-collect-debt",
    group: "Thanh toán & Đối soát",
    title: "Thu cước đối với KH ghi nợ",
    system: "EOMS",
    description: "Thực hiện đối soát và thu cước đối với khách hàng ghi nợ trên phân hệ EOMS.",
    steps: [],
    images: []
  },
  bmsPayCod: {
    id: "bms-pay-cod",
    group: "Thanh toán & Đối soát",
    title: "Chi COD",
    system: "EOMS",
    description: "Thực hiện chi trả tiền thu hộ COD cho khách hàng trên phân hệ EOMS.",
    steps: [],
    images: []
  }
};

window.VLP_GUIDE_DATA = {
  title: "Sơ đồ tác nghiệp toàn trình BCCP trên VLP (Express)",
  subtitle: "Bấm vào từng công đoạn để xem hướng dẫn",
  nodes: {
    "customer-portal": {
      id: "customer-portal",
      label: "KHL / KHVL",
      fullName: "KHL / KHVL — Customer Portal / API",
      type: "rect",
      systems: ["EOMS"],
      summary: "Khách hàng tự tạo đơn thu gom qua Customer Portal hoặc kết nối API.",
      tasks: []
    },

    "vhx": {
      id: "vhx",
      label: "VHX",
      fullName: "Bưu điện Văn hóa Xã (VHX)",
      type: "circle",
      systems: ["EOMS", "SCS", "TMS"],
      summary: "Tiếp nhận bưu gửi tại quầy, nhập file số lượng lớn cho KHL, đóng túi/xếp hàng và bàn giao lên xe VCC3.",
      tasks: [
        SHARED_TASKS.eomsCreateSingle,
        SHARED_TASKS.eomsCreateLot,
        SHARED_TASKS.eomsCreatePartial,
        SHARED_TASKS.eomsCreateInstant,
        SHARED_TASKS.eomsImportBulk,
        SHARED_TASKS.scsBagging,
        SHARED_TASKS.scsStageWaiting,
        SHARED_TASKS.tmsAdhocDispatch,
        {
          id: "vhx-6",
          group: "Giao hàng cho vận chuyển",
          title: "Giao túi/kiện lên xe VCC3 & Xác nhận xe đầy",
          system: "SCS",
          description: "Vào Bàn làm việc quét (SCS) → Chất xếp, chọn/quét mã chuyến (Trip) của lái xe VCC3, quét mã túi lớn và mã kiện đi ngoài lên xe, bấm Xe đầy và xác nhận in phiếu bàn giao.",
          steps: [
            "Trên Bàn làm việc quét (SCS): Kéo xuống mục Xuất kho → [1] Chọn Chất xếp.",
            "Bấm Chọn Trip đã đăng ký (hoặc quét số Trip): [1] Chọn đúng chuyến xe VCC3 đang Chờ xếp hàng.",
            "[1] Quét từng mã túi lớn và mã kiện đi ngoài cần giao lên xe → [2] Theo dõi tổng số lượng và thông báo Xếp hàng lên xe thành công.",
            "[1] Kiểm tra Chi tiết đã xếp hàng đủ cả kiện hàng đi ngoài & túi lớn → [2] Bấm nút Xe đầy ở góc dưới phải.",
            "Trong cửa sổ Xác nhận xe đầy: [1] Kiểm tra Phiếu giao nhận, Số lệnh vận chuyển, Biển số xe và tổng số kiện/túi → [2] Bấm Xác nhận xe đầy, in phiếu bàn giao.",
            "[1] Hệ thống thông báo Xác nhận xe đầy hoàn thành → [2] Có thể bấm In lại phiếu bàn giao hoặc Bắt đầu nhiệm vụ mới."
          ],
          video: "videos/vhx-handover-vcc3.mp4",
          images: [
            { src: "images/vhx-handover-vcc3/01_chon_chat_xep.png",   caption: "Trên Bàn làm việc quét (SCS): Mục Xuất kho → Chọn Chất xếp" },
            { src: "images/vhx-handover-vcc3/02_quet_trip.png",       caption: "Chọn chuyến Trip VCC3 đang Chờ xếp hàng (hoặc quét số Trip)" },
            { src: "images/vhx-handover-vcc3/03_quet_tui_kien.png",   caption: "Quét mã túi lớn & mã kiện đi ngoài lên xe VCC3" },
            { src: "images/vhx-handover-vcc3/04_bam_xe_day.png",      caption: "Kiểm tra đủ Kiện hàng + Túi lớn trong Chi tiết đã xếp hàng → Bấm nút Xe đầy" },
            { src: "images/vhx-handover-vcc3/05_xac_nhan_xe_day.png", caption: "Kiểm tra thông tin chuyến → Bấm Xác nhận xe đầy, in phiếu bàn giao" },
            { src: "images/vhx-handover-vcc3/06_hoan_thanh.png",      caption: "Xác nhận xe đầy hoàn thành (In lại phiếu hoặc Bắt đầu nhiệm vụ mới)" }
          ]
        },
        SHARED_TASKS.bmsCollectDebt,
        SHARED_TASKS.bmsPayCod
      ]
    },

    "gdtt": {
      id: "gdtt",
      label: "GDTT",
      fullName: "Bưu cục Giao dịch Trung tâm (GDTT)",
      type: "circle",
      systems: ["EOMS", "SCS"],
      summary: "Tiếp nhận bưu gửi tại quầy GDTT, nhập file số lượng lớn cho KHL. Hàng có thể chuyển xuống BCVH (Đi) (để phát nội huyện hoặc đóng tiếp lên KTC1) hoặc đóng trực tiếp lên xe VCC2 đi thẳng KTC1 không cần trung gian qua BCVH.",
      tasks: [
        SHARED_TASKS.eomsCreateSingle,
        SHARED_TASKS.eomsCreateLot,
        SHARED_TASKS.eomsCreatePartial,
        SHARED_TASKS.eomsCreateInstant,
        SHARED_TASKS.eomsImportBulk,
        SHARED_TASKS.scsBagging,
        SHARED_TASKS.scsStageWaiting,
        SHARED_TASKS.bmsCollectDebt,
        SHARED_TASKS.bmsPayCod
      ]
    },

    "bt-thugom": {
      id: "bt-thugom",
      label: "Bưu tá thu gom",
      fullName: "Bưu tá thu gom (Postman App)",
      type: "rect",
      systems: ["Postman App"],
      summary: "Nhận tin thu gom trên Postman App, thực hiện gom đơn có số hiệu hoặc không có số hiệu và mang hàng về BCVH.",
      tasks: [
        {
          id: "bttg-1",
          group: "Thu gom đơn có số hiệu",
          title: "Thu gom đối với KH nhập App",
          system: "Postman App",
          description: "Trên Postman App: Bắt đầu nhiệm vụ lấy hàng → In vận đơn (nếu KH chưa in) → Quét số hiệu đối kiểm → Cho KH ký giao → Chụp hình giao nhận và bấm Xác nhận hoàn tất.",
          steps: [
            "Mở Postman App → Tab Công việc: [1] Chọn mục Lấy hàng → Tìm nhiệm vụ thu gom có đơn hàng (VD: CP630007026VN) → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Trường hợp KH chưa in vận đơn: Bấm nút ... bên trái nút Xác nhận tất cả → [1] Chọn In hàng loạt.",
            "Trên màn hình IN HÀNG LOẠT: [1] Tích chọn mã vận đơn cần in (hoặc tích Tất cả) → [2] Bấm In vận đơn và chọn máy in để in nhãn dán lên bưu gửi.",
            "Mở CHI TIẾT NHIỆM VỤ: [1] Bấm Quét để quét số hiệu mã vận đơn đối kiểm bưu gửi → [2] Sau khi quét đối kiểm xong bấm Ký (hoặc Xác nhận tất cả) để lấy chữ ký giao nhận.",
            "Trên màn hình CONFIRM: [1] Kiểm tra thông tin người ký (Người ký, Quan hệ với người gửi) → [2] Tại mục Biên nhận bấm Chạm để ký để khách hàng ký giao hàng.",
            "Trên màn hình KÝ: Khách hàng ký trực tiếp trên ứng dụng → [1] Bấm Xác nhận ở góc trên phải.",
            "Quay lại màn hình CONFIRM (đã có chữ ký): [1] Tại mục Sender Photo * bấm + Tải lên để chụp hình giao nhận bưu gửi (sau đó bấm Xác nhận & Gửi).",
            "Kiểm tra đã có đủ chữ ký Biên nhận và ảnh giao nhận (Sender Photo) → [1] Bấm nút Xác nhận ở dưới cùng.",
            "Hoàn tất thu gom: [1] Trạng thái nhiệm vụ chuyển sang Completed → [2] Trạng thái đơn hàng cập nhật Collected."
          ],
          video: "videos/bt-pickup-with-order.mp4",
          images: [
            { src: "images/bt-pickup-with-order/01_bat_dau.png",            caption: "Tab Công việc → Lấy hàng → Chọn nhiệm vụ có đơn hàng → Bấm Bắt đầu" },
            { src: "images/bt-pickup-with-order/02_chon_in_van_don.png",    caption: "Nếu KH chưa in vận đơn: Bấm nút ... → Chọn In hàng loạt" },
            { src: "images/bt-pickup-with-order/03_in_van_don.png",         caption: "Tích chọn mã vận đơn cần in → Bấm In vận đơn & chọn máy in" },
            { src: "images/bt-pickup-with-order/04_quet_va_ky.png",         caption: "Chi tiết nhiệm vụ: Bấm Quét đối kiểm số hiệu → Bấm Ký" },
            { src: "images/bt-pickup-with-order/05_cham_de_ky.png",         caption: "Kiểm tra Thông tin người ký → Bấm Chạm để ký (Biên nhận)" },
            { src: "images/bt-pickup-with-order/06_ky_xac_nhan.png",        caption: "Khách hàng ký giao trên ứng dụng → Bấm Xác nhận ở góc trên phải" },
            { src: "images/bt-pickup-with-order/07_chup_anh_giao_nhan.png", caption: "Tại mục Sender Photo bấm + Tải lên để chụp hình giao nhận" },
            { src: "images/bt-pickup-with-order/08_xac_nhan_hoan_tat.png",  caption: "Kiểm tra đủ chữ ký và ảnh giao nhận → Bấm nút Xác nhận" },
            { src: "images/bt-pickup-with-order/09_hoan_thanh.png",         caption: "Nhiệm vụ chuyển Completed & đơn hàng chuyển Collected — Hoàn tất" }
          ]
        },
        {
          id: "bttg-4",
          group: "Thu gom đơn không có số hiệu",
          title: "Thu gom đối với KH không nhập App (nhập số lượng)",
          system: "Postman App",
          description: "Trên Postman App: mở nhiệm vụ lấy hàng không có đơn hàng, bấm Xác nhận tất cả, nhập số lượng bưu gửi thực tế, tên người ký, lấy chữ ký điện tử, chụp ảnh người gửi/hàng và bấm Xác nhận.",
          steps: [
            "Mở Postman App → Tab Công việc: [1] Chọn mục Lấy hàng → Tìm nhiệm vụ không có đơn hàng (VD: P26120500000044) → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Tại màn hình CHI TIẾT NHIỆM VỤ (hiển thị Không có đơn hàng): [1] Bấm nút Xác nhận tất cả ở dưới cùng.",
            "Màn hình CONFIRM: [1] Nhập số bưu gửi * thực tế thu gom (dùng nút - / +, VD: 6) → [2] Nhập tên Người ký * & chọn Quan hệ với người gửi *.",
            "Kéo xuống dưới: [1] Tại mục Biên nhận bấm Chạm để ký (lấy chữ ký khách hàng) → [2] Tại mục Ảnh người gửi * bấm + Tải lên để chụp ảnh.",
            "Trên màn hình KÝ: Khách hàng ký trực tiếp trên điện thoại → [1] Bấm Xác nhận ở góc trên phải.",
            "Trên màn hình CHỤP ẢNH: Chụp ảnh bưu gửi/người gửi → [1] Bấm Xác nhận & Gửi.",
            "Quay lại màn hình CONFIRM (đã có đủ chữ ký và ảnh người gửi): [1] Bấm nút Xác nhận ở dưới cùng.",
            "Hệ thống lưu thành công: [1] Trạng thái nhiệm vụ chuyển sang Completed."
          ],
          video: "videos/bt-pickup-no-order-qty.mp4",
          images: [
            { src: "images/bt-pickup-no-order-qty/01_bat_dau.png",         caption: "Vào Công việc → Lấy hàng → Chọn tin thu gom không có đơn hàng → Bấm Bắt đầu" },
            { src: "images/bt-pickup-no-order-qty/02_xac_nhan_tat_ca.png", caption: "Chi tiết nhiệm vụ (Không có đơn hàng) → Bấm Xác nhận tất cả" },
            { src: "images/bt-pickup-no-order-qty/03_nhap_so_luong.png",   caption: "Nhập số bưu gửi thực tế, tên Người ký và Quan hệ với người gửi" },
            { src: "images/bt-pickup-no-order-qty/04_cham_de_ky.png",      caption: "Bấm Chạm để ký (Biên nhận) và + Tải lên (Ảnh người gửi)" },
            { src: "images/bt-pickup-no-order-qty/05_ky_xac_nhan.png",     caption: "Khách hàng ký trên ứng dụng → Bấm Xác nhận ở góc trên phải" },
            { src: "images/bt-pickup-no-order-qty/06_chup_anh.png",        caption: "Chụp ảnh bưu gửi/người gửi → Bấm Xác nhận & Gửi" },
            { src: "images/bt-pickup-no-order-qty/07_xac_nhan.png",        caption: "Kiểm tra đủ chữ ký và ảnh người gửi → Bấm nút Xác nhận" },
            { src: "images/bt-pickup-no-order-qty/08_hoan_thanh.png",      caption: "Trạng thái nhiệm vụ chuyển sang Completed" }
          ]
        },
        {
          id: "bttg-self-create",
          group: "Thu gom đơn không có số hiệu",
          title: "Lên đơn đối với tin thu gom KH không nhập App",
          system: "Postman App",
          description: "Bưu tá tự tạo đơn hàng trực tiếp trên Postman App ngay trong nhiệm vụ thu gom không có đơn hàng: nhập thông tin người nhận, bưu kiện, chọn sản phẩm chuyển phát & dịch vụ GTGT (COD), gửi tạo đơn, thanh toán cước, lấy chữ ký và chụp ảnh giao nhận.",
          steps: [
            "Mở nhiệm vụ thu gom không có đơn hàng (In Progress): [1] Bấm nút Thêm ở góc trên phải để tạo đơn hàng mới.",
            "Trên màn hình Tạo đơn hàng (thông tin Người gửi tự động điền sẵn): [1] Bấm vào mục Người nhận để nhập thông tin người nhận.",
            "Trong màn hình Người nhận: [1] Chọn Phương thức giao hàng (Door Delivery), nhập Tên, Số điện thoại di động, Tỉnh/Phường(Xã) và Địa chỉ chi tiết (chọn trên bản đồ) → [2] Bấm Xác nhận.",
            "Quay lại màn hình Tạo đơn hàng: [1] Bấm vào mục BƯU KIỆN & HÀNG HÓA (sau đó bấm + Thêm bưu kiện).",
            "Trong màn hình Bưu kiện & Hàng hóa: [1] Nhập Trọng lượng (g), kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa → [2] Bấm Xác nhận.",
            "Tại mục SẢN PHẨM CHUYỂN PHÁT: [1] Chọn sản phẩm chuyển phát phù hợp (VD: Chuyển phát Tiêu chuẩn TMĐT) → [2] Bấm DỊCH VỤ GIÁ TRỊ GIA TĂNG (nếu đơn có COD hoặc dịch vụ GTGT khác).",
            "Trong màn hình DỊCH VỤ GIÁ TRỊ GIA TĂNG: Bấm Thêm dịch vụ → [1] Chọn dịch vụ GTGT (VD: Phát hàng thu tiền COD) và nhập số tiền COD → Bấm Xong → Xác nhận.",
            "Kiểm tra lại thông tin đơn hàng và Phí ước tính → [1] Bấm nút Gửi ở góc dưới phải để tạo đơn.",
            "Đơn hàng mới tạo hiển thị trên CHI TIẾT NHIỆM VỤ: [1] Bấm Thanh toán để thu cước của khách hàng → [2] Sau khi thanh toán thành công, bấm Ký để lấy chữ ký giao nhận.",
            "Trên màn hình THANH TOÁN ONLINE: [1] Chọn QR Ebanking (VietQR) hoặc [2] chọn Tiền mặt → Bấm Xác nhận thanh toán → Chọn Có.",
            "Trên màn hình CONFIRM: Cho khách hàng ký Biên nhận (Chạm để ký → Xác nhận) và chụp/tải ảnh giao nhận tại Sender Photo * → [1] Kiểm tra đủ chữ ký & ảnh rồi bấm Xác nhận.",
            "Hoàn tất lên đơn & thu gom: [1] Trạng thái nhiệm vụ chuyển sang Completed → [2] Trạng thái đơn hàng cập nhật Collected."
          ],
          video: "videos/bt-pickup-self-create.mp4",
          images: [
            { src: "images/bt-pickup-self-create/01_bam_them.png",           caption: "Mở nhiệm vụ thu gom không có đơn hàng → Bấm nút Thêm ở góc trên phải" },
            { src: "images/bt-pickup-self-create/02_tao_don_nguoi_nhan.png", caption: "Màn hình Tạo đơn hàng → Bấm mục Người nhận để điền thông tin" },
            { src: "images/bt-pickup-self-create/03_nhap_nguoi_nhan.png",    caption: "Chọn Phương thức giao hàng, nhập Tên, SĐT & Địa chỉ người nhận → Bấm Xác nhận" },
            { src: "images/bt-pickup-self-create/04_them_buu_kien.png",      caption: "Bấm mục BƯU KIỆN & HÀNG HÓA (→ + Thêm bưu kiện)" },
            { src: "images/bt-pickup-self-create/05_nhap_buu_kien.png",      caption: "Nhập Trọng lượng (g), kích thước Dài/Rộng/Cao (cm) & Mô tả hàng hóa → Bấm Xác nhận" },
            { src: "images/bt-pickup-self-create/06_chon_san_pham.png",      caption: "Chọn Sản phẩm chuyển phát phù hợp → Bấm Dịch vụ giá trị gia tăng (nếu có)" },
            { src: "images/bt-pickup-self-create/07_dich_vu_gtgt.png",       caption: "Chọn dịch vụ GTGT (VD: Phát hàng thu tiền COD) & nhập số tiền → Xác nhận" },
            { src: "images/bt-pickup-self-create/08_gui_tao_don.png",        caption: "Kiểm tra Phí ước tính → Bấm nút Gửi để tạo đơn hàng" },
            { src: "images/bt-pickup-self-create/09_thanh_toan_ky.png",      caption: "Đơn hàng mới tạo hiển thị → Bấm Thanh toán thu cước → Bấm Ký" },
            { src: "images/bt-pickup-self-create/10_chon_pttt.png",          caption: "Chọn phương thức thanh toán VietQR hoặc Tiền mặt → Xác nhận thanh toán" },
            { src: "images/bt-pickup-self-create/11_ky_va_chup_anh.png",     caption: "Lấy chữ ký Biên nhận & chụp ảnh giao nhận (Sender Photo) → Bấm Xác nhận" },
            { src: "images/bt-pickup-self-create/12_hoan_thanh.png",         caption: "Nhiệm vụ chuyển Completed & đơn hàng chuyển Collected — Hoàn tất" }
          ]
        },
        {
          id: "bttg-express-local",
          title: "Thu gom & phát đơn nội hạt (đơn tức thì)",
          system: "Postman App",
          description: "Quy trình bưu tá thu gom & phát ngay đơn nội hạt (đơn tức thì) trên Postman App: Chấp nhận → Bắt đầu lấy hàng → Cân đo lại khối lượng/kích thước → Thu tiền cước → Ký & chụp ảnh lấy hàng → Bắt đầu giao hàng → Ký & chụp ảnh phát hàng hoàn tất.",
          steps: [
            "Mở Postman App → Tab Công việc: Tìm nhiệm vụ gom & phát đơn tức thì (hiển thị cả điểm Lấy hàng & Giao hàng, VD: CP630008035VN) → [1] Bấm Chấp nhận.",
            "Trên màn hình CHI TIẾT NHIỆM VỤ (Accepted): [1] Bấm nút Bắt đầu lấy hàng.",
            "Khi đến điểm lấy hàng (In Progress): [1] Bấm vào Mã đơn hàng (VD: VNPE261208000000216) để vào chi tiết đơn kiểm tra/cân đo lại khối lượng & kích thước thực tế (sau đó quay lại bấm [2] Thanh toán).",
            "Vào mục Bưu kiện & Hàng hóa: [1] Cân đo lại Trọng lượng kiểm tra (g) và kích thước Dài / Rộng / Cao (cm) thực tế (VD: 2.000g → 3.000g, Cao 15cm → 20cm) → [2] Bấm Xác nhận.",
            "Quay lại CHI TIẾT ĐƠN HÀNG: [1] Kiểm tra Tổng tiền cước tự động tính lại theo khối lượng/kích thước mới (49.000 đ → 65.000 đ) → [2] Bấm Xác nhận.",
            "Quay lại CHI TIẾT NHIỆM VỤ → Bấm Thanh toán → Trên màn hình THANH TOÁN ONLINE (65.000 đ): [1] Chọn QR Ebanking (VietQR) hoặc [2] chọn Tiền mặt → Bấm Xác nhận thanh toán → Chọn Có.",
            "Sau khi thu tiền cước thành công: [1] Bấm Xác nhận (hoặc Xác nhận lấy hàng) để lấy chữ ký và ảnh bàn giao từ người gửi.",
            "Trên màn hình XÁC NHẬN LẤY HÀNG: Cho người gửi ký Biên nhận (Chạm để ký → Xác nhận) và chụp ảnh hàng tại Sender Photo * → [1] Kiểm tra đủ chữ ký & ảnh rồi bấm Xác nhận.",
            "Đơn hàng chuyển sang trạng thái In Transit: [1] Bấm nút Bắt đầu giao hàng để di chuyển đến địa chỉ người nhận.",
            "Khi đến địa chỉ người nhận: [1] Bấm nút Ký (hoặc Xác nhận giao hàng) để thực hiện bàn giao phát hàng.",
            "Trên màn hình KÝ TRỰC TIẾP: Cho người nhận ký Biên nhận (Chạm để ký → Xác nhận) và chụp ảnh giao hàng tại Receiver Photo * → [1] Kiểm tra đủ chữ ký & ảnh rồi bấm Xác nhận.",
            "Hoàn tất thu gom & phát đơn tức thì: [1] Trạng thái nhiệm vụ chuyển sang Completed → [2] Đơn hàng cập nhật Signed."
          ],
          video: "videos/bt-pickup-instant.mp4",
          images: [
            { src: "images/bt-pickup-instant/01_chap_nhan.png",         caption: "Tab Công việc → Chọn nhiệm vụ gom & phát đơn tức thì → Bấm Chấp nhận" },
            { src: "images/bt-pickup-instant/02_bat_dau_lay_hang.png",  caption: "Màn hình Chi tiết nhiệm vụ (Accepted) → Bấm Bắt đầu lấy hàng" },
            { src: "images/bt-pickup-instant/03_mo_chi_tiet_don.png",   caption: "Bấm vào Mã đơn hàng để cân đo lại khối lượng/kích thước (sau đó bấm Thanh toán)" },
            { src: "images/bt-pickup-instant/04_can_do_lai.png",        caption: "Bưu kiện & Hàng hóa: Cân đo lại Trọng lượng kiểm tra & Dài/Rộng/Cao → Bấm Xác nhận" },
            { src: "images/bt-pickup-instant/05_xac_nhan_cuoc_moi.png", caption: "Kiểm tra Tổng tiền cước tính lại theo khối lượng mới (65.000 đ) → Bấm Xác nhận" },
            { src: "images/bt-pickup-instant/06_thu_tien_cuoc.png",     caption: "Thu tiền cước: Chọn QR Ebanking (VietQR) hoặc Tiền mặt → Xác nhận thanh toán" },
            { src: "images/bt-pickup-instant/07_xac_nhan_lay_hang.png", caption: "Sau khi thanh toán thành công → Bấm Xác nhận (hoặc Xác nhận lấy hàng)" },
            { src: "images/bt-pickup-instant/08_ky_anh_lay_hang.png",   caption: "Xác nhận lấy hàng: Lấy chữ ký người gửi & ảnh Sender Photo → Bấm Xác nhận" },
            { src: "images/bt-pickup-instant/09_bat_dau_giao_hang.png", caption: "Đơn chuyển In Transit → Bấm Bắt đầu giao hàng sang địa chỉ người nhận" },
            { src: "images/bt-pickup-instant/10_ky_giao_hang.png",      caption: "Đến địa chỉ người nhận → Bấm nút Ký (hoặc Xác nhận giao hàng)" },
            { src: "images/bt-pickup-instant/11_ky_anh_phat_hang.png",  caption: "Ký trực tiếp: Lấy chữ ký người nhận & ảnh Receiver Photo → Bấm Xác nhận" },
            { src: "images/bt-pickup-instant/12_hoan_thanh.png",        caption: "Trạng thái chuyển Completed / Signed — Hoàn tất gom & phát đơn tức thì" }
          ]
        }
      ]
    },

    "vcc3-in": {
      id: "vcc3-in",
      label: "VCC3",
      fullName: "Vận chuyển cấp 3 (VHX → BCVH)",
      type: "edge",
      systems: ["TMS"],
      summary: "Vận chuyển cấp 3 chiều đi từ VHX về BCVH.",
      tasks: [
        SHARED_TASKS.driverVcc3Tms
      ]
    },

    "bcvh-di": {
      id: "bcvh-di",
      label: "BCVH",
      fullName: "BCVH — Điều tin, Lên đơn, Nhận hàng & Khai thác đi",
      type: "circle",
      systems: ["FMLM", "EOMS", "SCS", "TMS"],
      summary: "Đầu mối trung tâm chiều đi: chấp nhận lên đơn tại quầy tương tự VHX, điều tin thu gom, tiếp nhận hàng từ bưu tá/quầy/VCC3, khai thác đóng túi, điều xe đột xuất (nếu cần) và giao xe VCC2.",
      tasks: [
        SHARED_TASKS.eomsCreateSingle,
        SHARED_TASKS.eomsCreateLot,
        SHARED_TASKS.eomsCreatePartial,
        SHARED_TASKS.eomsCreateInstant,
        SHARED_TASKS.eomsImportBulk,
        {
          id: "bcvh-dispatch-pickup",
          group: "Điều tin thu gom",
          title: "Điều tin thu gom đối với KH nhập App",
          system: "FMLM",
          description: "Vào FMLM → Quản lý nhiệm vụ, lọc các nhiệm vụ Chưa phân công, bấm Phân công lại, chọn Nhân viên giao hàng mới, thời gian bắt đầu dự kiến, lý do và xác nhận Đồng ý.",
          steps: [
            "[1] Chọn phân hệ FMLM → [2] Tại menu bên trái chọn Quản lý nhiệm vụ.",
            "[1] Lọc Trạng thái nhiệm vụ chọn Chưa phân công → [2] Bấm Tìm kiếm để hiển thị các nhiệm vụ thu gom chưa được phân công.",
            "Kéo bảng kiểm tra dòng nhiệm vụ: [1] Trạng thái Chưa được phân công → [2] Bấm Phân công lại tại cột Thao tác.",
            "Trong cửa sổ Phân công lại nhiệm vụ: [1] Chọn Nhân viên giao hàng mới phụ trách thu gom (VD: DLKV00GBTA01).",
            "[1] Chọn Thời gian bắt đầu dự kiến → [2] Nhập Lý do phân công lại → [3] Bấm nút Xác nhận phân công lại.",
            "Trong hộp thoại Xác nhận (Bạn có chắc chắn muốn gửi không?): [1] Bấm Đồng ý.",
            "Hệ thống lưu thành công: [1] Danh sách nhiệm vụ cập nhật Tên bưu tá & Tài khoản nhân viên giao hàng phụ trách (DLKV00GBTA01)."
          ],
          video: "videos/bcvh-dispatch-pickup.mp4",
          images: [
            { src: "images/bcvh-dispatch-pickup/01_menu.png",         caption: "Chọn phân hệ FMLM → Menu trái Quản lý nhiệm vụ" },
            { src: "images/bcvh-dispatch-pickup/02_filter.png",       caption: "Lọc Trạng thái nhiệm vụ: Chưa phân công → Bấm Tìm kiếm" },
            { src: "images/bcvh-dispatch-pickup/03_reassign_btn.png", caption: "Kiểm tra trạng thái Chưa được phân công → Bấm Phân công lại" },
            { src: "images/bcvh-dispatch-pickup/04_select_bt.png",    caption: "Chọn Nhân viên giao hàng mới (Bưu tá thu gom) phụ trách" },
            { src: "images/bcvh-dispatch-pickup/05_time_reason.png",  caption: "Chọn Thời gian bắt đầu dự kiến, nhập Lý do phân công lại → Bấm Xác nhận phân công lại" },
            { src: "images/bcvh-dispatch-pickup/06_confirm_ok.png",   caption: "Hộp thoại Xác nhận → Bấm Đồng ý để hoàn tất điều tin" },
            { src: "images/bcvh-dispatch-pickup/07_done.png",         caption: "Nhiệm vụ cập nhật Tên bưu tá phụ trách thành công" }
          ]
        },
        {
          id: "bcvh-pickup-no-order",
          group: "Điều tin thu gom",
          title: "Điều tin thu gom đối với KH không nhập App",
          system: "FMLM",
          description: "Tạo thủ công nhiệm vụ thu gom không có vận đơn (No Waybill) trên FMLM cho khách hàng không lên đơn trên app, nhập thông tin & vị trí khách hàng, gán bưu tá thu gom và bấm Submit.",
          steps: [
            "[1] Chọn phân hệ FMLM → [2] Vào tab Quản lý nhiệm vụ → [3] Bấm nút + Thêm mới.",
            "Trong cửa sổ Tạo nhiệm vụ mới (Thông tin cơ bản): [1] Chọn Loại nghiệp vụ là Pickup Task → [2] Tại Loại nhiệm vụ chọn No Waybill (không có vận đơn).",
            "Nhập thông tin khách hàng: [1] Tên khách hàng → [2] Số di động khách hàng → [3] Chọn Đơn vị hành chính → [4] Bấm nút Edit để chọn Địa chỉ khách hàng.",
            "Trong cửa sổ Pick a location: [1] Nhập địa chỉ cần tìm → [2] Chọn vị trí gợi ý chính xác → [3] Bấm Đồng ý.",
            "Kéo xuống mục Phân công và lịch trình: [1] Chọn Nhân viên bưu tá phụ trách (VD: DLKV00GBTA01) → [2] Chọn Thời gian hoàn thành theo kế hoạch (bấm Đồng ý) → [3] Bấm nút Submit.",
            "Quay lại danh sách Quản lý nhiệm vụ: [1] Nhiệm vụ thu gom không có đơn hàng mới tạo hiển thị trên đầu bảng (Số vận đơn: -, Loại: Nhiệm vụ thu gom)."
          ],
          video: "videos/bcvh-pickup-no-order.mp4",
          images: [
            { src: "images/bcvh-pickup-no-order/01_menu.png",          caption: "Vào FMLM → Quản lý nhiệm vụ → Bấm nút + Thêm mới" },
            { src: "images/bcvh-pickup-no-order/02_task_type.png",     caption: "Chọn Loại nghiệp vụ Pickup Task → Loại nhiệm vụ No Waybill" },
            { src: "images/bcvh-pickup-no-order/03_customer.png",      caption: "Nhập Tên khách hàng, Số di động, Đơn vị hành chính → Bấm Edit nhập Địa chỉ" },
            { src: "images/bcvh-pickup-no-order/04_address.png",       caption: "Tìm địa chỉ trên bản đồ Pick a location → Chọn vị trí gợi ý → Bấm Đồng ý" },
            { src: "images/bcvh-pickup-no-order/05_assign_submit.png", caption: "Chọn Nhân viên bưu tá & Thời gian hoàn thành theo kế hoạch → Bấm Submit" },
            { src: "images/bcvh-pickup-no-order/06_done.png",          caption: "Nhiệm vụ thu gom không có đơn hàng mới tạo hiển thị trên danh sách" }
          ]
        },
        {
          id: "bcvh-pickup-scheduled",
          group: "Điều tin thu gom",
          title: "Lập lịch thu gom đối với KH không nhập App",
          system: "FMLM",
          description: "Thiết lập quy tắc thu gom định kỳ (Recurring) theo khách hàng lớn trên FMLM → Quản lý tần suất bưu tá, cấu hình lịch tuần & khung giờ thu gom và bấm Gửi.",
          steps: [
            "[1] Chọn phân hệ FMLM → [2] Tại menu bên trái chọn Quản lý tần suất bưu tá.",
            "Trên màn hình Quản lý tần suất bưu tá: [1] Bấm nút + Thêm mới để mở cửa sổ Thêm quy tắc.",
            "Mục Thông tin cơ bản: [1] Nhập Tên quy tắc (VD: Thu gom theo lịch KHL) → [2] Chọn Loại chu kỳ (Recurring) → [3] Tìm và chọn Khách hàng áp dụng lịch thu gom.",
            "Mục Cấu hình lịch trình: [1] Chọn Xử lý ngày lễ & Trạng thái quy tắc (Enable) → [2] Thiết lập Lịch tuần & khung giờ (chọn các thứ trong tuần và khung giờ thu gom) → [3] Bấm nút Gửi để lưu quy tắc."
          ],
          video: "videos/bcvh-pickup-scheduled.mp4",
          images: [
            { src: "images/bcvh-pickup-scheduled/01_menu.png",          caption: "Chọn phân hệ FMLM → Menu trái Quản lý tần suất bưu tá" },
            { src: "images/bcvh-pickup-scheduled/02_add_btn.png",       caption: "Bấm nút + Thêm mới trên màn hình Quản lý tần suất bưu tá" },
            { src: "images/bcvh-pickup-scheduled/03_basic_info.png",    caption: "Thông tin cơ bản: Nhập Tên quy tắc, Loại chu kỳ (Recurring) và chọn Khách hàng" },
            { src: "images/bcvh-pickup-scheduled/04_schedule_save.png", caption: "Cấu hình Xử lý ngày lễ, Trạng thái quy tắc, Lịch tuần & khung giờ → Bấm Gửi" }
          ]
        },
        {
          id: "bcvh-3",
          group: "Nhận hàng thu gom",
          title: "Nhập kho đơn hàng đã thu gom từ bưu tá",
          system: "FMLM",
          description: "Trên Bàn làm việc quét (FMLM): vào Nhập kho → Bàn giao sau thu gom, quét mã vận đơn các bưu gửi bưu tá thu gom mang về bưu cục và bấm Hoàn tất nhập kho.",
          steps: [
            "Trên Bàn làm việc quét: Tại mục Nhập kho → [1] Chọn Bàn giao sau thu gom.",
            "Hệ thống tự tạo phiếu nhập kho thu gom: [1] Quét/nhập số vận đơn các bưu gửi bưu tá mang về (có thể bấm [2] Chọn bưu tá ở góc trên phải nếu cần lọc theo bưu tá).",
            "[1] Kiểm tra danh sách kiện hàng đã quét (VD: CP630004055VN, trạng thái Chờ nhập kho) → [2] Bấm nút Hoàn tất nhập kho.",
            "[1] Hệ thống hiển thị thông báo Hoàn tất nhập kho — hàng thu gom đã nhập kho bưu cục thành công."
          ],
          video: "videos/bcvh-receive-pickup.mp4",
          images: [
            { src: "images/bcvh-receive-pickup/01_menu.png",    caption: "Trên Bàn làm việc quét: Mục Nhập kho → Chọn Bàn giao sau thu gom" },
            { src: "images/bcvh-receive-pickup/02_scan_ui.png", caption: "Quét/nhập mã vận đơn bưu tá bàn giao (hoặc bấm Chọn bưu tá ở góc trên phải)" },
            { src: "images/bcvh-receive-pickup/03_scanned.png", caption: "Kiểm tra danh sách kiện hàng đã quét → Bấm nút Hoàn tất nhập kho" },
            { src: "images/bcvh-receive-pickup/04_done.png",    caption: "Hệ thống thông báo Hoàn tất nhập kho hàng thu gom thành công" }
          ]
        },
        {
          id: "bcvh-confirm-no-order-qty",
          group: "Nhận hàng thu gom",
          title: "Xác nhận số lượng đối với tin thu gom KH không nhập App",
          system: "FMLM",
          description: "Trên FMLM: vào Tồn kho bưu cục → Bưu tá hoàn trả, mở nhiệm vụ thu gom không có đơn hàng, bấm vào cột Số lượng bưu cục thực nhận, nhập số lượng thực tế và bấm Đồng ý.",
          steps: [
            "[1] Chọn phân hệ FMLM → [2] Vào menu Tồn kho bưu cục → [3] Chọn Bưu tá hoàn trả.",
            "Tại danh sách Bưu tá hoàn trả: [1] Tìm nhiệm vụ thu gom không có vận đơn (Loại: Lấy hàng, Số lượng đã nhập: 6) → [2] Bấm vào ô cột Số lượng bưu cục thực nhận.",
            "Trong cửa sổ Sửa số lượng bưu cục thực nhận: [1] Nhập số lượng thực tế bưu cục nhận từ bưu tá (VD: 6) → [2] Bấm Đồng ý.",
            "Hệ thống lưu thành công: [1] Cột Số lượng bưu cục thực nhận cập nhật số thực nhận (6) và Người chỉnh sửa cuối."
          ],
          video: "videos/bcvh-confirm-no-order-qty.mp4",
          images: [
            { src: "images/bcvh-confirm-no-order-qty/01_menu.png",       caption: "Chọn phân hệ FMLM → Tồn kho bưu cục → Bưu tá hoàn trả" },
            { src: "images/bcvh-confirm-no-order-qty/02_open_edit.png",  caption: "Tìm nhiệm vụ thu gom không có đơn hàng → Bấm vào cột Số lượng bưu cục thực nhận" },
            { src: "images/bcvh-confirm-no-order-qty/03_edit_modal.png", caption: "Nhập số lượng thực tế bưu cục nhận được → Bấm Đồng ý" },
            { src: "images/bcvh-confirm-no-order-qty/04_done.png",       caption: "Hệ thống cập nhật Số lượng bưu cục thực nhận & Người chỉnh sửa cuối" }
          ]
        },
        {
          id: "bcvh-5",
          group: "Nhận hàng từ vận chuyển",
          title: "Nhận hàng từ xe VCC3",
          system: "SCS",
          description: "Vào Bàn làm việc quét (SCS) → Nhập kho, quét số Trip / chọn phiếu chờ nhận hàng, quét từng mã túi lớn / kiện hàng đến khi đạt 100% và bấm Hoàn tất phiếu nhập kho.",
          steps: [
            "Trên Bàn làm việc quét (SCS): Tại mục Nhập kho → [1] Chọn Nhập kho.",
            "[1] Quét số Trip / Mã phiếu nhập (hoặc [2] bấm chọn trực tiếp phiếu Chờ nhận hàng trên danh sách Chuyến tải nhận hàng bình thường).",
            "[1] Quét từng mã túi lớn / kiện hàng nhận từ xe VCC3 → [2] Theo dõi Số kiện kế hoạch / Số kiện đã nhận / Tiến độ nhận.",
            "[1] Khi Tiến độ nhận đạt 100% (đủ tất cả các túi/kiện) → [2] Bấm nút Hoàn tất phiếu nhập kho.",
            "[1] Hệ thống thông báo Đã hoàn tất phiếu nhập kho — kết thúc quy trình nhập kho từ xe VCC3."
          ],
          video: "videos/bcvh-receive-vcc3.mp4",
          images: [
            { src: "images/bcvh-receive-vcc3/01_chon_nhap_kho.png",   caption: "Trên Bàn làm việc quét (SCS): Mục Nhập kho → Chọn Nhập kho" },
            { src: "images/bcvh-receive-vcc3/02_chon_phieu_trip.png", caption: "Quét số Trip hoặc chọn phiếu Chờ nhận hàng trên danh sách" },
            { src: "images/bcvh-receive-vcc3/03_quet_tui_nhap.png",   caption: "Quét từng mã túi lớn / kiện hàng và theo dõi tiến độ nhận hàng" },
            { src: "images/bcvh-receive-vcc3/04_hoan_tat_nhap.png",   caption: "Khi tiến độ đạt 100% → Bấm nút Hoàn tất phiếu nhập kho" },
            { src: "images/bcvh-receive-vcc3/05_hoan_thanh.png",      caption: "Hệ thống thông báo Đã hoàn tất phiếu nhập kho" }
          ]
        },
        SHARED_TASKS.bcvhAuditBag,
        SHARED_TASKS.scsBagging,
        SHARED_TASKS.scsStageWaiting,
        SHARED_TASKS.bcvhCreateVcc2Trip,
        {
          id: "bcvh-7",
          group: "Giao hàng cho vận chuyển",
          title: "Giao túi/kiện cho xe VCC2",
          system: "SCS",
          description: "Vào Bàn làm việc quét (SCS) → Chất xếp, chọn/quét số Trip xe VCC2, quét từng mã kiện/túi lớn giao lên xe, bấm Xe đầy và xác nhận in phiếu bàn giao.",
          steps: [
            "Trên Bàn làm việc quét (SCS): Kéo xuống mục Xuất kho → [1] Chọn Chất xếp.",
            "[1] Quét hoặc nhập số Trip xe VCC2 (hoặc [2] chọn Trip đã đăng ký đi KTC1).",
            "[1] Quét từng mã kiện hàng / túi lớn giao lên xe VCC2 → [2] Kiểm tra tổng số kiện và Chi tiết đã xếp hàng.",
            "[1] Kiểm tra đã quét đủ toàn bộ kiện/túi lên xe → [2] Bấm nút Xe đầy ở góc dưới phải.",
            "Trong cửa sổ Xác nhận xe đầy: [1] Kiểm tra Phiếu giao nhận, Số lệnh vận chuyển, Biển số xe và tổng số kiện → [2] Bấm Xác nhận xe đầy, in phiếu bàn giao.",
            "[1] Hệ thống thông báo Xác nhận xe đầy hoàn thành → [2] Bấm In lại phiếu hoặc Bắt đầu nhiệm vụ mới."
          ],
          video: "videos/bcvh-handover-vcc2.mp4",
          images: [
            { src: "images/bcvh-handover-vcc2/01_chon_chat_xep.png",    caption: "Trên Bàn làm việc quét (SCS): Mục Xuất kho → Chọn Chất xếp" },
            { src: "images/bcvh-handover-vcc2/02_chon_trip.png",        caption: "Quét hoặc chọn số Trip xe VCC2 đi KTC1" },
            { src: "images/bcvh-handover-vcc2/03_quet_kien_len_xe.png", caption: "Quét từng mã kiện hàng / túi lớn lên xe VCC2" },
            { src: "images/bcvh-handover-vcc2/04_bam_xe_day.png",       caption: "Sau khi quét đủ kiện/túi → Bấm nút Xe đầy ở góc dưới phải" },
            { src: "images/bcvh-handover-vcc2/05_xac_nhan_xe_day.png",  caption: "Kiểm tra thông tin chuyến → Bấm Xác nhận xe đầy, in phiếu bàn giao" },
            { src: "images/bcvh-handover-vcc2/06_hoan_thanh.png",       caption: "Xác nhận xe đầy hoàn thành (In lại phiếu hoặc Bắt đầu nhiệm vụ mới)" }
          ]
        },
        SHARED_TASKS.bmsCollectDebt,
        SHARED_TASKS.bmsPayCod
      ]
    },

    "vcc2-di": {
      id: "vcc2-di",
      label: "VCC2",
      fullName: "Vận chuyển cấp 2 (BCVH → KTC1)",
      type: "edge",
      systems: ["TMS"],
      summary: "Lái xe VCC2 nhận lệnh trên App TMS, điểm danh tại BCVH, xác nhận bàn giao & chụp ảnh niêm phong, xuất bến và bàn giao hàng (Vào bến → Ký → Rời bến → Xuất bến) tại KTC1.",
      tasks: [
        SHARED_TASKS.driverVcc2Tms
      ]
    },

    "ktc1-1": {
      id: "ktc1-1",
      label: "KTC1 Đắk Lắk",
      fullName: "KTC1 Đắk Lắk — Trung tâm Khai thác chính (DLKK001 · SCS)",
      type: "circle",
      systems: ["SCS", "TMS"],
      summary: "Nhận hàng từ xe VCC2/VCC3, đối kiểm túi lớn, khai thác chia chọn đóng túi theo hướng đi tiếp (về BCVH phát thuộc Đắk Lắk qua VCC3 hoặc sang KTC1 Phú Yên qua VCC2).",
      tasks: [
        SHARED_TASKS.ktc1ReceiveVcc2,
        SHARED_TASKS.bcvhAuditBag,
        SHARED_TASKS.ktc1Bagging,
        SHARED_TASKS.scsStageWaiting,
        SHARED_TASKS.ktc1AdhocTrip,
        SHARED_TASKS.ktc1HandoverVehicle
      ]
    },

    "vcc2-ktc": {
      id: "vcc2-ktc",
      label: "VCC2",
      fullName: "Vận chuyển cấp 2 nối trục (KTC1 Đắk Lắk → KTC1 Phú Yên)",
      type: "edge",
      systems: ["TMS"],
      summary: "Vận chuyển trục kết nối giữa KTC1 Đắk Lắk (DLKK001) và KTC1 Phú Yên (DLKK000).",
      tasks: [
        SHARED_TASKS.driverVcc2Tms
      ]
    },

    "ktc1-2": {
      id: "ktc1-2",
      label: "KTC1 Phú Yên",
      fullName: "KTC1 Phú Yên — Trung tâm Khai thác (DLKK000 · SCS)",
      type: "circle",
      systems: ["SCS", "TMS"],
      summary: "Nhận hàng từ tuyến trục VCC2, đối kiểm túi lớn, khai thác chia chọn đóng túi đi các BCVH phát thuộc khu vực Phú Yên và giao xe VCC3.",
      tasks: [
        SHARED_TASKS.ktc1ReceiveVcc2,
        SHARED_TASKS.bcvhAuditBag,
        SHARED_TASKS.ktc1Bagging,
        SHARED_TASKS.scsStageWaiting,
        SHARED_TASKS.ktc1AdhocTrip,
        SHARED_TASKS.ktc1HandoverVehicle
      ]
    },

    "vcc3-out-1": {
      id: "vcc3-out-1",
      label: "VCC2",
      fullName: "Vận chuyển cấp 2 chiều phát (KTC1 Đắk Lắk → BCVH phát)",
      type: "edge",
      systems: ["TMS"],
      summary: "Lái xe VCC2 nhận hàng từ KTC1 Đắk Lắk và vận chuyển bàn giao đến các BCVH phát trên tuyến.",
      tasks: [
        {
          id: "driver-vcc2-ktc1-bcvh",
          title: "Đến điểm, giao nhận, rời điểm",
          system: "TMS",
          description: "Quy trình lái xe VCC2 trên App TMS: Bắt đầu chuyến (KTC1 Đắk Lắk → các BCVH trên tuyến), Điểm danh, Xác nhận bàn giao & tải ảnh niêm phong, Xuất bến qua từng điểm dừng đến điểm đích.",
          steps: [
            "Mở App TMS Lái xe: [1] Kiểm tra thông tin chuyến (VD: TRE261207001020: KTC1 Đắk Lắk → BCP Buôn Đôn → BCP Easup) → [2] Bấm nút Bắt đầu.",
            "Tại điểm lấy hàng KTC1 Đắk Lắk: [1] Bấm nút ĐIỂM DANH (Check-in).",
            "Sau khi KTC1 chất xếp hàng lên xe xong: [1] Bấm nút Xác nhận bàn giao.",
            "Trong cửa sổ Xác nhận bàn giao: [1] Bấm + Tải lên chụp/chọn Ảnh niêm phong * → [2] Bấm Xác nhận (sau đó bấm XUẤT BẾN rời KTC1).",
            "Di chuyển đến điểm dừng trung gian trên tuyến: [1] Chọn điểm dừng tiếp theo (VD: BCP Buôn Đôn — Lấy hàng và dỡ hàng).",
            "Tại điểm dừng trung gian (sau khi Điểm danh & Xác nhận bàn giao / tải ảnh niêm phong): [1] Bấm XUẤT BẾN đi tiếp.",
            "Đến BCVH điểm đích (VD: BCP Easup — Dỡ hàng): [1] Bấm nút ĐIỂM DANH (Check-in).",
            "Sau khi bàn giao dỡ hàng xong tại BCVH đích: [1] Bấm nút XUẤT BẾN để hoàn tất toàn bộ chuyến xe."
          ],
          video: "videos/driver-vcc2-ktc1-bcvh.mp4",
          images: [
            { src: "images/driver-vcc2-ktc1-bcvh/01_bat_dau.png",            caption: "Mở App TMS Lái xe → Kiểm tra lộ trình KTC1 Đắk Lắk → BCVH → Bấm Bắt đầu" },
            { src: "images/driver-vcc2-ktc1-bcvh/02_diem_danh_ktc1.png",     caption: "Tại điểm lấy hàng KTC1 Đắk Lắk → Bấm ĐIỂM DANH" },
            { src: "images/driver-vcc2-ktc1-bcvh/03_xac_nhan_bg_ktc1.png",   caption: "Sau khi KTC1 chất xếp xong → Bấm Xác nhận bàn giao" },
            { src: "images/driver-vcc2-ktc1-bcvh/04_anh_niem_phong.png",     caption: "Bấm + Tải lên ảnh niêm phong → Bấm Xác nhận (rồi XUẤT BẾN)" },
            { src: "images/driver-vcc2-ktc1-bcvh/05_diem_dung_bcvh.png",     caption: "Chọn điểm dừng tiếp theo trên tuyến (VD: BCP Buôn Đôn)" },
            { src: "images/driver-vcc2-ktc1-bcvh/06_xuat_ben_trung_gian.png",caption: "Hoàn tất giao nhận tại điểm dừng trung gian → Bấm XUẤT BẾN" },
            { src: "images/driver-vcc2-ktc1-bcvh/07_diem_danh_dich.png",     caption: "Đến BCVH điểm đích (VD: BCP Easup) → Bấm ĐIỂM DANH" },
            { src: "images/driver-vcc2-ktc1-bcvh/08_xuat_ben_hoan_tat.png",  caption: "Sau khi dỡ hàng xong tại BCVH đích → Bấm XUẤT BẾN hoàn tất chuyến" }
          ]
        }
      ]
    },

    "vcc3-out-2": {
      id: "vcc3-out-2",
      label: "VCC2",
      fullName: "Vận chuyển cấp 2 chiều phát (KTC1 Phú Yên → BCVH phát)",
      type: "edge",
      systems: ["TMS"],
      summary: "Lái xe VCC2 nhận hàng từ KTC1 Phú Yên và vận chuyển bàn giao đến các BCVH phát thuộc địa bàn Phú Yên.",
      tasks: [
        {
          id: "driver-vcc2-ktc1-py-bcvh",
          title: "Đến điểm, giao nhận, rời điểm",
          system: "TMS",
          description: "Quy trình lái xe VCC2 trên App TMS: Bắt đầu chuyến (KTC1 → các BCVH trên tuyến), Điểm danh, Xác nhận bàn giao & tải ảnh niêm phong, Xuất bến qua từng điểm dừng đến điểm đích.",
          steps: [
            "Mở App TMS Lái xe: [1] Kiểm tra thông tin chuyến → [2] Bấm nút Bắt đầu.",
            "Tại điểm lấy hàng KTC1: [1] Bấm nút ĐIỂM DANH (Check-in).",
            "Sau khi KTC1 chất xếp hàng lên xe xong: [1] Bấm nút Xác nhận bàn giao.",
            "Trong cửa sổ Xác nhận bàn giao: [1] Bấm + Tải lên chụp/chọn Ảnh niêm phong * → [2] Bấm Xác nhận (sau đó bấm XUẤT BẾN rời KTC1).",
            "Di chuyển đến điểm dừng trung gian trên tuyến: [1] Chọn điểm dừng tiếp theo.",
            "Tại điểm dừng trung gian (sau khi Điểm danh & Xác nhận bàn giao / tải ảnh niêm phong): [1] Bấm XUẤT BẾN đi tiếp.",
            "Đến BCVH điểm đích (Dỡ hàng): [1] Bấm nút ĐIỂM DANH (Check-in).",
            "Sau khi bàn giao dỡ hàng xong tại BCVH đích: [1] Bấm nút XUẤT BẾN để hoàn tất toàn bộ chuyến xe."
          ],
          video: "videos/driver-vcc2-ktc1-bcvh.mp4",
          images: [
            { src: "images/driver-vcc2-ktc1-bcvh/01_bat_dau.png",            caption: "Mở App TMS Lái xe → Kiểm tra lộ trình KTC1 → BCVH → Bấm Bắt đầu" },
            { src: "images/driver-vcc2-ktc1-bcvh/02_diem_danh_ktc1.png",     caption: "Tại điểm lấy hàng KTC1 → Bấm ĐIỂM DANH" },
            { src: "images/driver-vcc2-ktc1-bcvh/03_xac_nhan_bg_ktc1.png",   caption: "Sau khi KTC1 chất xếp xong → Bấm Xác nhận bàn giao" },
            { src: "images/driver-vcc2-ktc1-bcvh/04_anh_niem_phong.png",     caption: "Bấm + Tải lên ảnh niêm phong → Bấm Xác nhận (rồi XUẤT BẾN)" },
            { src: "images/driver-vcc2-ktc1-bcvh/05_diem_dung_bcvh.png",     caption: "Chọn điểm dừng tiếp theo trên tuyến" },
            { src: "images/driver-vcc2-ktc1-bcvh/06_xuat_ben_trung_gian.png",caption: "Hoàn tất giao nhận tại điểm dừng trung gian → Bấm XUẤT BẾN" },
            { src: "images/driver-vcc2-ktc1-bcvh/07_diem_danh_dich.png",     caption: "Đến BCVH điểm đích → Bấm ĐIỂM DANH" },
            { src: "images/driver-vcc2-ktc1-bcvh/08_xuat_ben_hoan_tat.png",  caption: "Sau khi dỡ hàng xong tại BCVH đích → Bấm XUẤT BẾN hoàn tất chuyến" }
          ]
        }
      ]
    },

    "bcvh-phat-1": {
      id: "bcvh-phat-1",
      label: "BCVH (Phát)",
      fullName: "BCVH nhận hàng phát (Nội tỉnh cũ)",
      type: "circle",
      systems: ["SCS", "FMLM"],
      summary: "Nhận hàng phát nhập kho tại bưu cục phát và sắp hàng lên ô kệ theo tuyến phát của từng bưu tá.",
      tasks: [
        SHARED_TASKS.bcvhReceiveDelivery,
        SHARED_TASKS.bcvhSortShelf,
        SHARED_TASKS.bcvhHandleReturn
      ]
    },

    "bcvh-phat-2": {
      id: "bcvh-phat-2",
      label: "BCVH (Phát)",
      fullName: "BCVH nhận hàng phát (Nội tỉnh sáp nhập)",
      type: "circle",
      systems: ["SCS", "FMLM"],
      summary: "Nhận hàng phát nhập kho tại bưu cục phát thuộc khu vực Phú Yên và sắp hàng lên ô kệ theo tuyến phát của từng bưu tá.",
      tasks: [
        SHARED_TASKS.bcvhReceiveDelivery,
        SHARED_TASKS.bcvhSortShelf,
        SHARED_TASKS.bcvhHandleReturn
      ]
    },

    "bt-phat": {
      id: "bt-phat",
      label: "Bưu tá phát",
      fullName: "Bưu tá phát hàng (Postman App)",
      type: "rect",
      systems: ["Postman App"],
      summary: "Tác nghiệp phát hàng trên Postman App.",
      tasks: [
        {
          id: "btp-success",
          group: "Phát thành công",
          title: "Phát thành công",
          system: "Postman App",
          description: "Quét mã vận đơn nhận đi phát, bấm Bắt đầu, chọn Ký → Self Sign, lấy chữ ký điện tử, chụp ảnh giao hàng (Receiver Photo) và bấm Xác nhận hoàn thành.",
          steps: [
            "Mở Postman App → Quét mã vận đơn nhận hàng đi phát: [1] Bấm Xác nhận (chọn Có trong hộp thoại Hoàn tất quét).",
            "Vào tab Công việc: [1] Chọn mục Giao hàng → Tìm đơn hàng → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Trong CHI TIẾT NHIỆM VỤ: Bấm nút Ký → Tại mục CHỌN LOẠI CHỮ KÝ [1] chọn Self Sign.",
            "Trên màn hình KÝ TRỰC TIẾP: [1] Kiểm tra Người ký & Quan hệ với người nhận → [2] Bấm Chạm để ký (khách hàng ký xong bấm Xác nhận).",
            "[1] Tại mục Receiver Photo * chụp/tải ảnh giao hàng thành công → [2] Bấm nút Xác nhận ở dưới cùng.",
            "Hoàn tất phát thành công: [1] Trạng thái nhiệm vụ chuyển sang Completed / Signed (Hoàn thành)."
          ],
          video: "videos/bt-deliver-success.mp4",
          images: [
            { src: "images/bt-deliver-success/01_quet_nhan.png",    caption: "Quét mã vận đơn nhận hàng đi phát → Bấm Xác nhận → Có" },
            { src: "images/bt-deliver-success/02_bat_dau.png",      caption: "Tab Công việc → Giao hàng → Chọn đơn hàng → Bấm Bắt đầu" },
            { src: "images/bt-deliver-success/03_chon_ky.png",      caption: "Chi tiết nhiệm vụ → Bấm Ký → Chọn Self Sign" },
            { src: "images/bt-deliver-success/04_cham_de_ky.png",   caption: "Kiểm tra thông tin người ký → Bấm Chạm để ký (lấy chữ ký điện tử)" },
            { src: "images/bt-deliver-success/05_anh_xac_nhan.png", caption: "Tải/chụp ảnh giao hàng (Receiver Photo) → Bấm Xác nhận" },
            { src: "images/bt-deliver-success/06_hoan_thanh.png",   caption: "Trạng thái chuyển Completed / Signed — Hoàn thành phát thành công" }
          ]
        },
        {
          id: "btp-cod",
          group: "Phát thành công",
          title: "Phát thành công COD",
          system: "Postman App",
          description: "Quy trình bưu tá thực hiện phát hàng có thu hộ COD trên Postman App: mở nhiệm vụ giao hàng COD, bấm Thanh toán, chọn VietQR hoặc Tiền mặt và bấm Xác nhận thanh toán.",
          steps: [
            "Tab Công việc: [1] Chọn mục Giao hàng → Tìm đơn hàng COD (VD: CP630005039VN) → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Trong CHI TIẾT NHIỆM VỤ: [1] Kiểm tra Yêu cầu VAS (Phát hàng thu tiền COD) và Số tiền phí (VD: 500.000 đ) → [2] Bấm nút Thanh toán.",
            "Màn hình THANH TOÁN ONLINE: Chọn phương thức thu tiền COD [1] QR Ebanking (VietQR) hoặc [2] Tiền mặt.",
            "Màn hình XÁC NHẬN GIAO DỊCH: Kiểm tra Mã đơn hàng & Số tiền thanh toán → [1] Bấm Xác nhận thanh toán (sau đó tiến hành ký nhận & chụp ảnh giao hàng)."
          ],
          video: "videos/bt-deliver-cod.mp4",
          images: [
            { src: "images/bt-deliver-cod/01_bat_dau.png",      caption: "Tab Công việc → Giao hàng → Chọn đơn hàng COD → Bấm Bắt đầu" },
            { src: "images/bt-deliver-cod/02_chi_tiet_cod.png", caption: "Kiểm tra Yêu cầu VAS (COD) & Số tiền thu hộ → Bấm Thanh toán" },
            { src: "images/bt-deliver-cod/03_chon_pttt.png",    caption: "Chọn phương thức thu tiền COD: QR Ebanking (VietQR) hoặc Tiền mặt" },
            { src: "images/bt-deliver-cod/04_xac_nhan_gd.png",  caption: "Kiểm tra thông tin giao dịch → Bấm Xác nhận thanh toán" }
          ]
        },
        {
          id: "btp-partial",
          group: "Phát thành công",
          title: "Phát thành công 1 phần",
          system: "Postman App",
          description: "Thực hiện phát 1 phần cho đơn hàng nhiều kiện/sản phẩm: chọn Hoàn trả các kiện từ chối nhận, nhập lý do, mô tả, chụp ảnh bằng chứng và bấm Gửi.",
          steps: [
            "Tab Công việc: [1] Chọn Giao hàng → Tìm đơn hàng phát 1 phần (VD: CP620004039VN) → [2] Bấm Bắt đầu (chọn Có).",
            "Trong CHI TIẾT NHIỆM VỤ: [1] Kiểm tra danh sách từng kiện hàng (Kiện 1, Kiện 2, Kiện 3...) → [2] Bấm nút ... → Chọn Hoàn trả.",
            "Trên màn hình HOÀN TRẢ: [1] Tích chọn các kiện hàng người nhận từ chối nhận (hoàn trả) → [2] Bấm Xác nhận (chọn Có xác nhận).",
            "Màn hình BÁO CÁO NGOẠI LỆ (Order Sign Failed): [1] Chọn Lý do * phù hợp (VD: Lý do khác).",
            "[1] Nhập Mô tả (VD: Nhận 1 phần) → [2] Chụp/tải ảnh bằng chứng → [3] Bấm nút Gửi.",
            "Hệ thống lưu kết quả phát 1 phần: [1] Trạng thái nhiệm vụ chuyển sang Completed."
          ],
          video: "videos/bt-deliver-partial.mp4",
          images: [
            { src: "images/bt-deliver-partial/01_bat_dau.png",        caption: "Tab Công việc → Giao hàng → Chọn đơn hàng phát 1 phần → Bấm Bắt đầu" },
            { src: "images/bt-deliver-partial/02_chi_tiet_kien.png",  caption: "Kiểm tra danh sách kiện hàng → Bấm nút ... → Chọn Hoàn trả" },
            { src: "images/bt-deliver-partial/03_chon_kien_hoan.png", caption: "Tích chọn các kiện hàng cần hoàn trả → Bấm Xác nhận → Có" },
            { src: "images/bt-deliver-partial/04_ly_do.png",          caption: "Báo cáo ngoại lệ: Chọn Lý do phù hợp (VD: Lý do khác)" },
            { src: "images/bt-deliver-partial/05_mo_ta_anh_gui.png",  caption: "Nhập Mô tả (Nhận 1 phần), chụp ảnh bằng chứng → Bấm Gửi" },
            { src: "images/bt-deliver-partial/06_hoan_thanh.png",     caption: "Hệ thống cập nhật hoàn tất phát 1 phần (Completed)" }
          ]
        },
        {
          id: "btp-inspect",
          group: "Phát thành công",
          title: "Phát đồng kiểm",
          system: "Postman App",
          description: "Quy trình bưu tá thực hiện phát hàng đồng kiểm số lượng bưu gửi trên Postman App: mở nhiệm vụ, đối chiếu danh sách hàng hóa đồng kiểm, xác nhận đồng kiểm, ký Biên bản giao nhận PDF, ký Biên nhận trên ứng dụng, chụp ảnh giao hàng và bấm Xác nhận.",
          steps: [
            "Mở Postman App → Tab Công việc: [1] Chọn mục Giao hàng → Tìm đơn hàng đồng kiểm (VD: CP630007012VN) → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Trong màn hình CHI TIẾT NHIỆM VỤ: [1] Kiểm tra Yêu cầu VAS (Đồng kiểm số lượng bưu gửi) & danh sách kiện hàng (có thể bấm vào Mã đơn hàng để xem chi tiết số lượng từng mặt hàng) → [2] Bấm nút Ký (chọn Self Sign).",
            "Khi xem chi tiết đơn hàng → Bưu kiện & Hàng hóa: [1] Đối chiếu danh sách mặt hàng cần đồng kiểm (VD: Hàng hóa 1: Sách, Hàng hóa 2: Tạp chí — bấm từng dòng để kiểm tra số lượng cụ thể).",
            "Trên màn hình KÝ TRỰC TIẾP (mục Đồng kiểm số lượng bưu gửi): [1] Bấm Xác nhận tại mục Required confirmation during delivery → [2] Bấm Ký tên để mở Biên bản giao nhận PDF.",
            "Trên màn hình KÝ PDF (BIÊN BẢN GIAO NHẬN): Kiểm tra bảng số lượng hàng hóa đồng kiểm → [1] Bấm Ký tên ở dưới cùng (cho khách hàng ký và bấm Xác nhận).",
            "Xem lại chữ ký đã gắn lên BIÊN BẢN GIAO NHẬN → [1] Bấm Xác nhận (mục Đồng kiểm chuyển sang Đã xử lý).",
            "Kéo xuống dưới: [1] Tại mục Biên nhận bấm Chạm để ký (lấy chữ ký nhận hàng trên app) → [2] Tại mục Receiver Photo * bấm + Tải lên chụp/chọn ảnh giao hàng.",
            "Kiểm tra đã đủ chữ ký Biên bản đồng kiểm, chữ ký Biên nhận và ảnh giao hàng → [1] Bấm nút Xác nhận ở dưới cùng.",
            "Hoàn tất phát đồng kiểm: [1] Trạng thái nhiệm vụ chuyển sang Completed → [2] Đơn hàng cập nhật Signed và các kiện đồng kiểm đều tích xanh."
          ],
          video: "videos/bt-deliver-inspect.mp4",
          images: [
            { src: "images/bt-deliver-inspect/01_bat_dau.png",           caption: "Tab Công việc → Giao hàng → Chọn đơn hàng đồng kiểm → Bấm Bắt đầu" },
            { src: "images/bt-deliver-inspect/02_chi_tiet.png",          caption: "Kiểm tra Yêu cầu VAS (Đồng kiểm) & danh sách kiện → Bấm Ký → Self Sign" },
            { src: "images/bt-deliver-inspect/03_xem_hang_hoa.png",      caption: "Đối chiếu chi tiết các mặt hàng cần đồng kiểm trong mục Bưu kiện & Hàng hóa" },
            { src: "images/bt-deliver-inspect/04_xac_nhan_ky_pdf.png",   caption: "Bấm Xác nhận đồng kiểm → Bấm Ký tên mở Biên bản giao nhận PDF" },
            { src: "images/bt-deliver-inspect/05_ky_bien_ban_pdf.png",   caption: "Kiểm tra Biên bản giao nhận đồng kiểm → Bấm Ký tên ở dưới cùng" },
            { src: "images/bt-deliver-inspect/06_xac_nhan_pdf.png",      caption: "Kiểm tra chữ ký trên Biên bản giao nhận PDF → Bấm Xác nhận" },
            { src: "images/bt-deliver-inspect/07_ky_bien_nhan_anh.png",  caption: "Bấm Chạm để ký (Biên nhận) và + Tải lên (Ảnh giao hàng)" },
            { src: "images/bt-deliver-inspect/08_xac_nhan_hoan_tat.png", caption: "Kiểm tra đủ chữ ký & ảnh giao hàng → Bấm nút Xác nhận" },
            { src: "images/bt-deliver-inspect/09_hoan_thanh.png",        caption: "Trạng thái chuyển Completed / Signed — Hoàn tất phát đồng kiểm" }
          ]
        },
        {
          id: "btp-fail-redeliver",
          group: "Phát không thành công",
          title: "Phát không thành công (Phát lại)",
          system: "Postman App",
          description: "Báo cáo ngoại lệ phát không thành công và chọn hướng xử lý Phát lại (trong chuyến phát tiếp theo hoặc ngày làm việc tiếp theo).",
          steps: [
            "Trong màn hình CHI TIẾT NHIỆM VỤ: Bấm nút ... ở góc dưới trái → [1] Chọn Thất bại.",
            "Màn hình BÁO CÁO NGOẠI LỆ: [1] Chọn Lý do * (VD: KHÔNG LIÊN LẠC ĐƯỢC VỚI NGƯỜI NHẬN) → [2] Chọn Giải pháp (Phát lại trong chuyến phát tiếp theo hoặc Phát lại vào ngày làm việc tiếp theo).",
            "[1] Nhập Mô tả đăng ký → [2] Tại mục Hình ảnh bấm + Tải lên chụp ảnh bằng chứng.",
            "Kiểm tra ảnh đã tải lên đầy đủ → [1] Bấm nút Gửi.",
            "Hệ thống lưu báo cáo thành công: [1] Trạng thái nhiệm vụ chuyển sang Completed / Sign Failed."
          ],
          video: "videos/bt-deliver-failed.mp4",
          images: [
            { src: "images/bt-deliver-failed/01_chon_that_bai.png", caption: "Chi tiết nhiệm vụ → Bấm nút ... → Chọn Thất bại" },
            { src: "images/bt-deliver-failed/02_chon_ly_do.png",    caption: "Chọn Lý do phát không thành công và Giải pháp Phát lại" },
            { src: "images/bt-deliver-failed/03_mo_ta_anh.png",     caption: "Nhập Mô tả đăng ký → Bấm + Tải lên chụp ảnh bằng chứng" },
            { src: "images/bt-deliver-failed/04_gui_bao_cao.png",   caption: "Kiểm tra đầy đủ thông tin và hình ảnh → Bấm Gửi" },
            { src: "images/bt-deliver-failed/05_hoan_thanh.png",    caption: "Trạng thái chuyển Completed / Sign Failed" }
          ]
        },
        {
          id: "btp-fail-return",
          group: "Phát không thành công",
          title: "Phát không thành công (Chuyển hoàn)",
          system: "Postman App",
          description: "Trên Postman App: mở nhiệm vụ giao hàng, bấm ... → Thất bại, chọn lý do (VD: TỪ CHỐI NHẬN HÀNG), chọn giải pháp Chuyển hoàn cho người gửi, nhập mô tả và bấm Gửi.",
          steps: [
            "Tab Công việc: [1] Chọn mục Giao hàng → Tìm đơn hàng (VD: CP630005060VN) → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Trong màn hình CHI TIẾT NHIỆM VỤ: Bấm nút ... ở góc dưới trái → [1] Chọn Thất bại.",
            "Màn hình BÁO CÁO NGOẠI LỆ: [1] Chọn Lý do * (VD: TỪ CHỐI NHẬN HÀNG) → [2] Chọn Giải pháp là Chuyển hoàn cho người gửi.",
            "[1] Nhập Mô tả đăng ký (VD: Từ chối nhận, CH) → [2] Tải lên Hình ảnh bằng chứng (nếu cần) → Bấm nút Gửi.",
            "Hệ thống lưu báo cáo chuyển hoàn thành công: [1] Trạng thái nhiệm vụ chuyển sang Completed / Sign Failed."
          ],
          video: "videos/bt-deliver-return.mp4",
          images: [
            { src: "images/bt-deliver-return/01_bat_dau.png",          caption: "Tab Công việc → Giao hàng → Chọn đơn hàng → Bấm Bắt đầu" },
            { src: "images/bt-deliver-return/02_chon_that_bai.png",    caption: "Chi tiết nhiệm vụ → Bấm nút ... → Chọn Thất bại" },
            { src: "images/bt-deliver-return/03_ly_do_giai_phap.png",  caption: "Chọn Lý do (Từ chối nhận hàng) và Giải pháp Chuyển hoàn cho người gửi" },
            { src: "images/bt-deliver-return/04_mo_ta_gui.png",        caption: "Nhập Mô tả đăng ký, tải hình ảnh (nếu cần) → Bấm Gửi" },
            { src: "images/bt-deliver-return/05_hoan_thanh.png",       caption: "Trạng thái chuyển Completed / Sign Failed (Chuyển hoàn)" }
          ]
        },
        {
          id: "btp-fail-redirect",
          group: "Phát không thành công",
          title: "Phát không thành công (Chuyển tiếp)",
          system: "Postman App",
          description: "Trên Postman App: mở nhiệm vụ giao hàng, bấm ... → Thất bại, chọn lý do (KHÁCH HÀNG YÊU CẦU THAY ĐỔI ĐỊA CHỈ PHÁT), chọn giải pháp Chuyển tiếp sang địa chỉ mới, nhập mô tả địa chỉ/hướng chuyển tiếp mới và bấm Gửi.",
          steps: [
            "Tab Công việc: [1] Chọn mục Giao hàng → Tìm đơn hàng (VD: CP630005073VN) → [2] Bấm Bắt đầu (chọn Có xác nhận).",
            "Trong màn hình CHI TIẾT NHIỆM VỤ: Bấm nút ... ở góc dưới trái → [1] Chọn Thất bại.",
            "Màn hình BÁO CÁO NGOẠI LỆ: [1] Chọn Lý do * (KHÁCH HÀNG YÊU CẦU THAY ĐỔI ĐỊA CHỈ PHÁT) → [2] Chọn Giải pháp là Chuyển tiếp sang địa chỉ mới.",
            "[1] Nhập Mô tả đăng ký (ghi rõ địa chỉ/hướng chuyển tiếp mới, VD: Fs ea kar) → [2] Bấm nút Gửi.",
            "Hệ thống lưu báo cáo chuyển tiếp thành công: [1] Trạng thái nhiệm vụ chuyển sang Completed / Sign Failed."
          ],
          video: "videos/bt-deliver-redirect.mp4",
          images: [
            { src: "images/bt-deliver-redirect/01_bat_dau.png",         caption: "Tab Công việc → Giao hàng → Chọn đơn hàng → Bấm Bắt đầu" },
            { src: "images/bt-deliver-redirect/02_chon_that_bai.png",   caption: "Chi tiết nhiệm vụ → Bấm nút ... → Chọn Thất bại" },
            { src: "images/bt-deliver-redirect/03_ly_do_giai_phap.png", caption: "Chọn Lý do (Thay đổi địa chỉ phát) & Giải pháp Chuyển tiếp sang địa chỉ mới" },
            { src: "images/bt-deliver-redirect/04_mo_ta_gui.png",       caption: "Nhập Mô tả địa chỉ/hướng chuyển tiếp mới → Bấm Gửi" },
            { src: "images/bt-deliver-redirect/05_hoan_thanh.png",      caption: "Trạng thái chuyển Completed / Sign Failed (Chuyển tiếp)" }
          ]
        }
      ]
    }
  }
};

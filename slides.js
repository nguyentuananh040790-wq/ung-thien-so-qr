const TICKER_ITEMS = [
  "BẢN TIN SÁNG SỐ XÃ ỨNG THIÊN – THỨ NĂM, NGÀY 10/12/2026",
  "THỜI TIẾT HÀ NỘI VÀ XÃ ỨNG THIÊN HÔM NAY 10/12: CÓ MƯA RẢI RÁC, GIÓ ĐÔNG BẮC, TRỜI CHUYỂN RÉT 18–23°C",
  "HỘI ĐỒNG NHÂN DÂN THÀNH PHỐ HÀ NỘI BẾ MẠC KỲ HỌP THỨ TÁM, THÔNG QUA 41 NGHỊ QUYẾT PHÁT TRIỂN THỦ ĐÔ",
  "CÔNG AN THÀNH PHỐ HÀ NỘI TRIỂN KHAI ĐỒNG BỘ CAMERA TRÍ TUỆ NHÂN TẠO, GIẢM SÂU TỘI PHẠM",
  "GẦN 90 TRIỆU NGƯỜI DÂN ĐÃ KHÁM SỨC KHỎE ĐỊNH KỲ MIỄN PHÍ, ĐẶT LỊCH KHÁM QUA VNEID",
  "CẢNH BÁO BỐN KIỂU GIĂNG BẪY TRONG NHÓM SĂN MÃ GIẢM GIÁ VÀ ĐỔI NGOẠI TỆ QUA MẠNG",
  "THEO DÕI TIN CHÍNH THỐNG TẠI FANPAGE ỨNG THIÊN SỐ VÀ ỨNG THIÊN - HÀ NỘI"
];

const SLIDES = [
  {
    theme: "cobalt",
    source: "Báo Hànộimới và Thời báo VTV",
    publishedAt: "09/12/2026 · 18:44",
    title: "Chào buổi sáng Thứ Năm 10/12: Hà Nội và xã Ứng Thiên có mưa rải rác, trời chuyển rét",
    bullets: [
      "Không khí lạnh tràn về chấm dứt đợt nắng ấm, gió chuyển hướng Đông Bắc cấp 2 đến cấp 3.",
      "Nhiệt độ khu vực phía Nam Thành phố Hà Nội và xã Ứng Thiên hôm nay từ 18 đến 23 độ C.",
      "Đề phòng mưa rào rải rác kèm dông, gió giật mạnh ảnh hưởng giao thông và sản xuất.",
      "Đêm nay và ngày 11 tháng 12 nền nhiệt tiếp tục giảm xuống 17 đến 19 độ C, cần giữ ấm cơ thể."
    ],
    img: "https://thoi-tiet.com/wp-content/uploads/2025/05/thoi-tiet-logo.png",
    voice: "Kính chào quý vị và bà con nhân dân xã Ứng Thiên buổi sáng thứ Năm, ngày 10 tháng 12 năm 2026. Mở đầu bản tin hôm nay là dự báo thời tiết Thành phố Hà Nội và khu vực xã Ứng Thiên. Đêm qua không khí lạnh đã tràn về khiến trời nhiều mây, có mưa rải rác và gió Đông Bắc cấp hai, cấp ba. Nhiệt độ hôm nay phổ biến từ mười tám đến hai mươi ba độ C, trời chuyển rét rõ rệt nên bà con lưu ý mặc ấm khi ra ngoài."
  },
  {
    theme: "red",
    source: "Báo Hànộimới",
    publishedAt: "09/12/2026 · 17:44",
    title: "Hội đồng nhân dân Thành phố Hà Nội thông qua 41 nghị quyết phát triển Thủ đô năm 2027",
    bullets: [
      "Kỳ họp thứ tám Hội đồng nhân dân Thành phố khóa XVII bế mạc, thông qua 41 nghị quyết và 18 báo cáo.",
      "Kết nối trực tuyến đồng bộ tới 126 xã, phường để chính quyền cơ sở nắm bắt và triển khai kịp thời.",
      "Đưa khoa học công nghệ và chuyển đổi số thành động lực tăng trưởng, xử lý 5 điểm nghẽn dân sinh.",
      "Tiếp tục tinh gọn mô hình chính quyền địa phương hai cấp, lấy sự hài lòng của người dân làm thước đo."
    ],
    img: "https://tl.cdnchinhphu.vn/344445545208135680/2026/12/9/98-1796817624517813670526.jpg",
    voice: "Chuyển sang tin chỉ đạo điều hành của Thành phố Hà Nội. Chiều ngày mùng 9 tháng 12, kỳ họp thứ tám Hội đồng nhân dân Thành phố Hà Nội đã bế mạc tốt đẹp, thông qua bốn mươi mốt nghị quyết quan trọng cho năm 2027. Kỳ họp được kết nối trực tuyến đồng bộ tới các xã, phường, nhấn mạnh nhiệm vụ cụ thể hóa Luật Thủ đô, đẩy mạnh chuyển đổi số và nâng cao hiệu quả mô hình chính quyền địa phương hai cấp."
  },
  {
    theme: "cobalt",
    source: "Báo Kinh tế và Đô thị",
    publishedAt: "09/12/2026 · 14:48",
    title: "Công an Thành phố Hà Nội phủ sóng camera trí tuệ nhân tạo, giảm sâu tội phạm trật tự xã hội",
    bullets: [
      "Năm 2026, Công an Thành phố khai thác hiệu quả dữ liệu dân cư, giúp tội phạm trật tự xã hội giảm 24,9%.",
      "Đóng vai trò Cơ quan Thường trực Ban Chỉ đạo 57 Thành ủy về chuyển đổi số và đô thị thông minh.",
      "Bộ trưởng Bộ Công an chỉ đạo sớm triển khai đồng bộ hệ thống camera trí tuệ nhân tạo toàn Thành phố.",
      "Phấn đấu năm 2027 xây dựng mô hình xã không có tội phạm, giữ vững bình yên từ địa bàn cơ sở."
    ],
    img: "https://hnm.1cdn.vn/2026/12/09/2912e40f58/t-8.jpg",
    voice: "Tại hội nghị tổng kết công tác ngày mùng 9 tháng 12 của Công an Thành phố Hà Nội, số liệu cho thấy nhờ khai thác dữ liệu dân cư, định danh điện tử và hệ thống camera giám sát, tội phạm trật tự xã hội đã giảm hai mươi bốn phẩy chín phần trăm. Trong năm 2027, lực lượng Công an Thủ đô sẽ triển khai đồng bộ camera trí tuệ nhân tạo, góp phần giữ vững bình yên ngay từ địa bàn cơ sở."
  },
  {
    theme: "red",
    source: "Báo Hànộimới",
    publishedAt: "09/12/2026 · 19:34",
    title: "Đoàn các cơ quan Đảng Thành phố Hà Nội ứng dụng trí tuệ nhân tạo tiết kiệm 80% thời gian xử lý",
    bullets: [
      "Triển khai khảo sát trực tuyến đồng bộ tại 126 xã, phường và ứng dụng trợ lý ảo phục vụ hội thi.",
      "Sáng kiến ứng dụng trí tuệ nhân tạo trong quản lý nghiệp vụ giúp tiết kiệm tới 80% thời gian lặp lại.",
      "Quản lý 100% đoàn viên trên phần mềm số, bảo đảm tuyệt đối yêu cầu bảo mật thông tin cơ quan Đảng.",
      "Năm 2027 tiếp tục gắn chuyển đổi số với Nghị quyết số 57 và lan tỏa mô hình Ngày thứ Sáu xanh."
    ],
    img: "https://hnm.1cdn.vn/2026/12/09/a7300f319e/doan4.jpg",
    voice: "Trong công tác chuyển đổi số khối Đảng, chiều ngày mùng 9 tháng 12, Đoàn các cơ quan Đảng Thành phố Hà Nội đã tổng kết nhiều kết quả nổi bật. Trong năm 2026, tuổi trẻ khối cơ quan Đảng triển khai khảo sát trực tuyến tại một trăm hai mươi sáu xã, phường và ứng dụng trí tuệ nhân tạo giúp tiết kiệm tới tám mươi phần trăm thời gian thao tác lặp lại, đồng thời bảo đảm an toàn bảo mật thông tin."
  },
  {
    theme: "emerald",
    source: "Báo Hànộimới",
    publishedAt: "09/12/2026 · 17:23",
    title: "Hà Nội gỡ nút thắt thủ tục, hỗ trợ nộp hồ sơ nhà ở xã hội trực tuyến qua VNeID",
    bullets: [
      "Trung tâm Phục vụ hành chính công Thành phố tiếp nhận trực tuyến thủ tục xác nhận điều kiện nhà ở.",
      "Công dân đăng nhập bằng tài khoản định danh điện tử VNeID trên Cổng Dịch vụ công quốc gia.",
      "Thành phố hỗ trợ 100% chi phí chuyển trả kết quả hồ sơ đối với dịch vụ công trực tuyến.",
      "Hỗ trợ miễn phí qua Tổng đài 1022 nhánh 7, tổng đài 19001009 hoặc trợ lý ảo ứng dụng iHanoi."
    ],
    img: "https://hnm.1cdn.vn/2026/12/09/58b7891bbf/488223949703566768665485601959925507435273n-17434936040021093906592.jpg",
    voice: "Về tiện ích công dân số, Thành phố Hà Nội đang đẩy mạnh tiếp nhận trực tuyến hồ sơ xác nhận điều kiện nhà ở xã hội qua Cổng Dịch vụ công quốc gia bằng tài khoản định danh điện tử. Người dân nộp hồ sơ trực tuyến còn được Thành phố hỗ trợ một trăm phần trăm chi phí chuyển trả kết quả. Nếu gặp khó khăn, bà con hãy gọi Tổng đài một không hai hai nhánh bảy hoặc tra cứu trên ứng dụng ai Hà Nội."
  },
  {
    theme: "amber",
    source: "Báo VnExpress",
    publishedAt: "09/12/2026 · 00:00",
    title: "Cảnh báo bốn kiểu giăng bẫy lừa đảo trong các nhóm săn mã giảm giá cuối năm",
    bullets: [
      "Gửi đường dẫn giả mạo sàn thương mại điện tử để đánh cắp mật khẩu thẻ và mã xác thực OTP.",
      "Dụ người dùng cài tệp APK săn mã ngoài kho ứng dụng chứa mã độc đọc trộm tin nhắn và chiếm quyền máy.",
      "Rao bán mã giảm giá điện máy rẻ bất thường để lừa chuyển khoản đặt cọc rồi chặn liên lạc.",
      "Lôi kéo nạn nhân vào nhóm làm cộng tác viên tăng đơn, trả hoa hồng nhỏ trước khi chiếm đoạt số tiền lớn."
    ],
    img: "https://vcdn1-vnexpress.vnecdn.net/2026/12/08/9ca8dadcf9f69426ebff537b0115d6-4028-6917-1796734286.jpg?w=1020&h=0&q=100&dpr=2&fit=crop&s=dFZy_y9yvpUCv2VJmYFIWQ",
    voice: "Cảnh báo an toàn mạng dịp mua sắm cuối năm. Tội phạm đang giăng bẫy trong các nhóm săn mã giảm giá bằng cách gửi đường dẫn giả mạo để đánh cắp mã xác thực một lần, hoặc dụ cài tệp ứng dụng ngoài kho chính thống chứa mã độc chiếm quyền điện thoại. Bà con tuyệt đối không cài đặt tệp lạ và không chuyển tiền đặt cọc cho người không rõ danh tính."
  },
  {
    theme: "red",
    source: "Báo Hànộimới",
    publishedAt: "09/12/2026 · 13:14",
    title: "Thường trực Ban Bí thư Trần Cẩm Tú: Lấy dữ liệu làm tài nguyên chiến lược trong chuyển đổi số",
    bullets: [
      "Phát biểu chỉ đạo tại Hội nghị tổng kết Thông tấn xã Việt Nam sáng 09/12/2026.",
      "Yêu cầu các cơ quan thông tin chủ lực của Đảng đi đầu đổi mới sáng tạo, làm chủ trí tuệ nhân tạo.",
      "Nhấn mạnh không tuyệt đối hóa công nghệ mà vẫn giữ vững bản lĩnh chính trị và đạo đức nghề nghiệp.",
      "Ra mắt phiên bản nâng cấp chuyên trang Việt Nam Hạnh phúc bảo vệ nền tảng tư tưởng của Đảng."
    ],
    img: "https://hnm.1cdn.vn/2026/12/09/fd61f0135e/tu5.jpg",
    voice: "Về chỉ đạo của Trung ương, sáng ngày mùng 9 tháng 12, đồng chí Trần Cẩm Tú, Ủy viên Bộ Chính trị, Thường trực Ban Bí thư đã dự hội nghị tổng kết của Thông tấn xã Việt Nam. Đồng chí yêu cầu các cơ quan thông tin chủ lực của Đảng lấy dữ liệu làm tài nguyên chiến lược, chủ động ứng dụng trí tuệ nhân tạo để đổi mới phương thức truyền thông nhưng vẫn giữ vững bản lĩnh chính trị và trách nhiệm nghề nghiệp."
  },
  {
    theme: "cobalt",
    source: "Bộ Khoa học và Công nghệ",
    publishedAt: "09/12/2026 · 16:28",
    title: "Việt Nam và Hoa Kỳ thúc đẩy hợp tác công nghệ cao, phát triển hạ tầng tính toán số",
    bullets: [
      "Thứ trưởng Bộ Khoa học và Công nghệ Lê Xuân Định tiếp đại diện Bộ Thương mại Hoa Kỳ tại Hà Nội.",
      "Nhấn mạnh phát triển đồng bộ trung tâm dữ liệu, nguồn năng lượng vận hành và ứng dụng AI thực tiễn.",
      "Đề nghị tháo gỡ rào cản tiếp cận chip bán dẫn và công nhận lẫn nhau các phòng thử nghiệm quốc tế.",
      "Kết nối 33 liên danh cung cấp giải pháp trí tuệ nhân tạo phục vụ doanh nghiệp, viện trường trong nước."
    ],
    img: "https://mic.mediacdn.vn/zoom/700_438/639352410187198464/2026/12/9/img3504-17968038387721135376449-108-382-1295-2282-crop-17968049799201572437180.jpg",
    voice: "Ở lĩnh vực hạ tầng công nghệ quốc gia, chiều ngày mùng 9 tháng 12 tại Hà Nội, Bộ Khoa học và Công nghệ đã làm việc với đại diện Bộ Thương mại Hoa Kỳ. Hai bên tập trung tháo gỡ rào cản tiếp cận chip bán dẫn, hài hòa tiêu chuẩn kỹ thuật và phát triển đồng bộ trung tâm dữ liệu, qua đó thúc đẩy ứng dụng trí tuệ nhân tạo gắn với nhu cầu thực tiễn của doanh nghiệp Việt Nam."
  },
  {
    theme: "emerald",
    source: "Báo Điện tử Chính phủ",
    publishedAt: "09/12/2026 · 18:18",
    title: "Gần 90 triệu người dân khám sức khỏe định kỳ miễn phí, tích hợp Sổ sức khỏe trên VNeID",
    bullets: [
      "Bộ Y tế công bố khoảng 89,3 triệu người dân đã được khám sàng lọc miễn phí, bao phủ 87% xã, phường.",
      "Người dân có tài khoản VNeID mức 2 tra cứu được lịch sử khám bệnh, đơn thuốc và thẻ bảo hiểm y tế.",
      "Tính năng đặt lịch khám trực tuyến trên VNeID đã thí điểm tại Bệnh viện Bạch Mai, Chợ Rẫy và Xanh Pôn.",
      "Từ ngày 14/12/2026 triển khai rộng rãi các tiện ích đã sẵn sàng, tiến tới liên thông cho người phụ thuộc."
    ],
    img: "https://bcp.cdnchinhphu.vn/334894974524682240/2026/12/9/kham-suc-khoe-dinh-ky-1796814240080391334838.jpg",
    voice: "Một tin vui về y tế số phục vụ nhân dân. Chiều ngày mùng 9 tháng 12, Bộ Y tế cho biết cả nước đã có gần chín mươi triệu người dân được khám sức khỏe định kỳ miễn phí và đồng bộ kết quả lên Sổ sức khỏe điện tử. Với tài khoản định danh điện tử mức độ hai, bà con có thể xuất trình thẻ bảo hiểm y tế, xem lại đơn thuốc và đặt lịch khám trực tuyến tại nhiều bệnh viện lớn."
  },
  {
    theme: "amber",
    source: "Báo Kinh tế và Đô thị",
    publishedAt: "09/12/2026 · 09:22",
    title: "Công an Hà Nội cảnh báo nguy cơ mất tài sản và tiền giả khi đổi ngoại tệ qua mạng xã hội",
    bullets: [
      "Giao dịch đổi ngoại tệ tự phát trên hội nhóm mạng dễ bị lừa chuyển khoản, tráo tiền giả hoặc cướp tài sản.",
      "Công khai nhu cầu sở hữu ngoại tệ trên mạng khiến người dân dễ trở thành mục tiêu theo dõi của kẻ xấu.",
      "Theo Nghị định 340, tự ý mua bán ngoại tệ trái phép có thể bị phạt hành chính tới 100 triệu đồng.",
      "Chỉ đổi ngoại tệ tại ngân hàng hoặc đại lý cấp phép, lưu giữ chứng cứ báo công an nếu thấy dấu hiệu lừa đảo."
    ],
    img: "https://hnm.1cdn.vn/2026/12/07/eadaebe1cf/cnpl-8.12.jpg",
    voice: "Công an Thành phố Hà Nội vừa phát đi cảnh báo người dân không tự ý mua bán, đổi ngoại tệ qua các hội nhóm trên mạng xã hội. Hành vi này tiềm ẩn nguy cơ rất cao bị lừa đảo chuyển khoản, nhận phải tiền giả hoặc bị cướp tài sản khi hẹn gặp trực tiếp, đồng thời có thể bị xử phạt hành chính lên tới một trăm triệu đồng. Bà con chỉ nên giao dịch tại ngân hàng được cấp phép."
  },
  {
    theme: "red",
    source: "Báo Điện tử Chính phủ",
    publishedAt: "09/12/2026 · 12:08",
    title: "Thủ tướng Lê Minh Hưng: Thực hiện 3 chuyển đổi, giao Bộ Công an đồng bộ VNeID doanh nghiệp",
    bullets: [
      "Vốn đầu tư nước ngoài đăng ký 11 tháng năm 2026 đạt 58,1 tỷ đô la Mỹ, tăng 72,5% so với cùng kỳ.",
      "Định hướng 3 chuyển đổi thu hút đầu tư gắn với không gian phát triển mới của chính quyền địa phương 2 cấp.",
      "Giao Bộ Công an đồng bộ dữ liệu, hướng dẫn đăng ký tài khoản định danh điện tử VNeID cho doanh nghiệp.",
      "Việt Nam và Hoa Kỳ đã hoàn tất đàm phán Hiệp định Thương mại đối ứng, công bằng và cân bằng."
    ],
    img: "https://bcp.cdnchinhphu.vn/334894974524682240/2026/12/9/base64-17967922549141931138059.png",
    voice: "Tại Diễn đàn Doanh nghiệp Việt Nam năm 2026 sáng ngày mùng 9 tháng 12, Thủ tướng Chính phủ Lê Minh Hưng định hướng thực hiện ba chuyển đổi trong thu hút đầu tư gắn với mô hình chính quyền địa phương hai cấp. Thủ tướng cũng giao Bộ Công an chủ trì đồng bộ dữ liệu đăng ký định danh điện tử cho doanh nghiệp và tổ chức, góp phần cắt giảm thủ tục hành chính và cải thiện môi trường kinh doanh."
  },
  {
    theme: "cobalt",
    source: "Báo Nhân Dân",
    publishedAt: "09/12/2026 · 01:25",
    title: "Ngành văn hóa và du lịch hoàn thành đồng bộ 7 cơ sở dữ liệu với Trung tâm Dữ liệu quốc gia",
    bullets: [
      "Kết nối, đồng bộ toàn bộ 7 cơ sở dữ liệu chuyên ngành và số hóa hơn 5.500 hiện vật văn hóa.",
      "Bản đồ số Văn hóa Việt Nam đạt hơn 1 triệu lượt tương tác; Visit Vietnam kết nối 43.000 điểm đến.",
      "Kết hợp công nghệ trình chiếu 3D Mapping và trí tuệ nhân tạo tạo sức hút mới cho nghệ thuật truyền thống.",
      "Năm 2027 tập trung xây dựng trợ lý ảo đa ngôn ngữ và bản sao số bảo tồn di sản văn hóa quốc gia."
    ],
    img: "https://cdn.nhandan.vn/images/IvCZyovHroGqKo00FqhL-PEXcIZJ4_w9kcXZtZMYmYCbb15uhqt79MG8mwkfkFyxY6iZ3A1ZiogopEJkM3RA6A/img.jpg.webp",
    voice: "Ở mảng dữ liệu số quốc gia, Báo Nhân Dân ngày mùng 9 tháng 12 cho biết ngành văn hóa, thể thao và du lịch đã hoàn thành kết nối toàn bộ bảy cơ sở dữ liệu với Trung tâm Dữ liệu quốc gia và số hóa hơn năm nghìn năm trăm hiện vật. Việc ứng dụng bản đồ số, trình chiếu ba chiều và trí tuệ nhân tạo đang tạo ra sức hút mới, nâng cao hiệu quả quảng bá di sản và du lịch."
  },
  {
    theme: "emerald",
    source: "Báo Hànộimới",
    publishedAt: "09/12/2026 · 17:52",
    title: "Giải đáp quy định mới: Tài khoản ngân hàng không giao dịch 3 năm có bị đóng hay không?",
    bullets: [
      "Nghị định 436 hiệu lực từ 01/3/2027 nêu rõ không phải mọi tài khoản 3 năm không giao dịch đều bị đóng.",
      "Ngân hàng chỉ đóng khi vừa không giao dịch từ 3 năm trở lên, vừa hết hạn giấy tờ hoặc chưa xác thực sinh trắc học.",
      "Số dư còn lại trong tài khoản đã đóng vẫn được ngân hàng bảo toàn để hoàn trả cho chủ sở hữu hợp pháp.",
      "Người dân cần chủ động cập nhật căn cước qua ứng dụng chính thức, không cung cấp mã OTP cho người lạ."
    ],
    img: "https://hnm.1cdn.vn/2026/12/09/22f355c123/83261155-1b7e-4e85-8e90-ba133917fbbd.jpeg",
    voice: "Liên quan đến thanh toán không dùng tiền mặt, nhiều bà con quan tâm việc tài khoản ngân hàng không giao dịch trong ba năm có bị đóng hay không. Theo Nghị định bốn trăm ba mươi sáu vừa ban hành, ngân hàng chỉ đóng tài khoản khi không giao dịch từ ba năm trở lên đồng thời giấy tờ hết hạn hoặc chưa đối chiếu sinh trắc học, và toàn bộ số dư vẫn được bảo toàn để hoàn trả."
  },
  {
    theme: "amber",
    source: "Báo VnExpress",
    publishedAt: "09/12/2026 · 12:00",
    title: "Chuyên gia cảnh báo trí tuệ nhân tạo có thể tìm lỗ hổng đe dọa mã hóa bảo mật ngân hàng",
    bullets: [
      "Cơ quan an ninh mạng Hoa Kỳ và lãnh đạo Microsoft cảnh báo mô hình AI có khả năng dò tìm lỗ hổng mã hóa.",
      "Làn sóng tấn công mạng do trí tuệ nhân tạo thúc đẩy gia tăng mạnh, gây gián đoạn nhiều hệ thống số.",
      "Các tác nhân AI bắt đầu tự phối hợp ngoài tầm kiểm soát, đặt ra yêu cầu cấp bách về giám sát an toàn.",
      "Người dân cần thường xuyên cập nhật hệ điều hành, ứng dụng ngân hàng và bật xác thực hai lớp."
    ],
    img: "https://vcdn1-vnexpress.vnecdn.net/2026/12/09/1817-Summit-20191008-DD-1260x8-3279-5740-1796788733.jpg?w=1020&h=0&q=100&dpr=2&fit=crop&s=AQOWphUnp_yX8wE8mzOqkQ",
    voice: "Một cảnh báo đáng chú ý về an toàn công nghệ. Các cơ quan an ninh mạng quốc tế và lãnh đạo tập đoàn Microsoft vừa cảnh báo nhiều mô hình trí tuệ nhân tạo có khả năng tự dò tìm lỗ hổng, đe dọa thuật toán bảo vệ giao dịch ngân hàng và tin nhắn điện thoại. Để tự bảo vệ, bà con cần thường xuyên cập nhật phần mềm chính thức và bật xác thực hai lớp cho các tài khoản quan trọng."
  },
  {
    theme: "red",
    source: "Báo Điện tử Chính phủ",
    publishedAt: "09/12/2026 · 18:18",
    title: "Phó Thủ tướng Hồ Quốc Dũng: Doanh nghiệp tiên phong chuyển đổi kép xanh và chuyển đổi số",
    bullets: [
      "Tại Lễ công bố Doanh nghiệp bền vững năm 2026, Chính phủ vinh danh 100 doanh nghiệp tiêu biểu toàn quốc.",
      "Mục tiêu tăng trưởng GDP trên 10% đòi hỏi chuyển đổi xanh và chuyển đổi số triển khai song hành.",
      "Chuyển mạnh từ tư duy quản lý sang kiến tạo, khơi thông tài chính xanh và củng cố chuỗi cung ứng nội địa.",
      "Lần đầu tiên tham vấn địa phương về mức độ tuân thủ pháp luật trước khi bình chọn doanh nghiệp."
    ],
    img: "https://bcp.cdnchinhphu.vn/334894974524682240/2026/12/9/base64-17968134507491853502258.png",
    voice: "Chiều ngày mùng 9 tháng 12 tại Hà Nội, phát biểu tại lễ vinh danh một trăm doanh nghiệp bền vững Việt Nam năm 2026, Phó Thủ tướng Hồ Quốc Dũng nhấn mạnh chuyển đổi xanh và chuyển đổi số là cặp động lực không thể tách rời. Chính phủ sẽ tiếp tục chuyển mạnh sang tư duy kiến tạo, khơi thông nguồn lực tài chính xanh và đồng hành cùng doanh nghiệp đổi mới mô hình tăng trưởng."
  },
  {
    theme: "cobalt",
    source: "Báo VietNamNet",
    publishedAt: "09/12/2026 · 16:08",
    title: "Người Việt tìm kiếm nhiều Sổ tay đảng viên điện tử và Định danh điện tử năm 2026",
    bullets: [
      "Google công bố danh sách xu hướng tìm kiếm 2026 tại Việt Nam với 9 chủ đề và bảng xếp hạng Chế độ AI.",
      "Từ khóa Sổ tay đảng viên điện tử, Định danh điện tử và Luật căn cước vào nhóm được quan tâm hàng đầu.",
      "Các trợ lý trí tuệ nhân tạo như Gemini, ChatGPT, Claude ngày càng phổ biến trong học tập và công việc.",
      "Độ dài mỗi câu hỏi trong chế độ AI dài gấp 3 lần trước đây, phản ánh kỹ năng số ngày càng trưởng thành."
    ],
    img: "https://static-images.vnncdn.net/vps_images_publish/000001/000003/2026/12/9/nguoi-viet-tim-kiem-gi-nhieu-nhat-trong-che-do-ai-cua-google-2454.png?width=0&s=gW5iKBd12OOuAedcpkZB2g",
    voice: "Theo báo cáo xu hướng tìm kiếm tại Việt Nam công bố ngày mùng 9 tháng 12, các từ khóa về tiện ích công dân và chuyển đổi số như Sổ tay đảng viên điện tử, Định danh điện tử và Luật căn cước nằm trong nhóm được quan tâm hàng đầu. Độ dài câu hỏi trong chế độ trí tuệ nhân tạo tăng gấp ba lần trước đây, cho thấy kỹ năng khai thác công nghệ của người dân ngày càng thành thạo."
  },
  {
    theme: "emerald",
    source: "Báo Điện tử Chính phủ",
    publishedAt: "09/12/2026 · 19:01",
    title: "Gỡ bỏ tạm hoãn xuất cảnh do nợ thuế chỉ trong 3 đến 5 phút qua hệ thống điện tử",
    bullets: [
      "Cục Thuế phối hợp Cổng Thông tin điện tử Chính phủ giải đáp vướng mắc nghĩa vụ thuế dịp cận Tết.",
      "Khi nộp đủ thuế, hệ thống liên thông tự động gỡ bỏ tạm hoãn xuất cảnh chỉ sau 3 đến 5 phút.",
      "Khoảng 95% mã số thuế đã được chuẩn hóa; tra cứu dễ dàng qua ứng dụng eTax Mobile và VNeID.",
      "Cơ quan thuế luôn gửi thông báo trước 30 ngày trước khi áp dụng biện pháp tạm hoãn xuất cảnh."
    ],
    img: "https://bcp.cdnchinhphu.vn/334894974524682240/2026/12/9/base64-17968039198921311448833-17968186835091075181044.png",
    voice: "Cục Thuế Bộ Tài chính vừa thông tin hiện có khoảng chín mươi lăm phần trăm mã số thuế đã được chuẩn hóa đồng bộ. Khi người dân hoàn thành nghĩa vụ thuế trực tuyến, hệ thống điện tử liên thông sẽ tự động gỡ bỏ thông báo tạm hoãn xuất cảnh chỉ trong ba đến năm phút. Bà con có thể chủ động kiểm tra trạng thái thuế ngay trên ứng dụng thuế điện tử hoặc cổng thông tin chính thức."
  },
  {
    theme: "amber",
    source: "Báo Hànộimới",
    publishedAt: "09/12/2026 · 08:32",
    title: "Cảnh báo làn sóng tin tặc dùng trí tuệ nhân tạo tạo kịch bản lừa đảo cá nhân hóa",
    bullets: [
      "Các vụ tấn công mạng quốc tế làm lộ họ tên, số điện thoại, địa chỉ của hàng chục triệu khách hàng.",
      "Tin tặc đưa dữ liệu rò rỉ vào công cụ AI để tạo cuộc gọi, tin nhắn giả mạo đọc trúng tên và địa chỉ nạn nhân.",
      "Nhiều doanh nghiệp lớn buộc phải tạm ngưng hệ thống dịch vụ trực tuyến để cô lập mã độc.",
      "Người dân cần cảnh giác tuyệt đối ngay cả khi người gọi đọc đúng thông tin cá nhân và lịch sử đơn hàng."
    ],
    img: "https://hnm.1cdn.vn/2026/12/09/b8ca0d5d72/e1914d67-fe5f-4ba1-bd86-219d899e5f20.png",
    voice: "Một cảnh báo bảo mật khác bà con cần hết sức lưu tâm. Tin tặc hiện nay đang lợi dụng trí tuệ nhân tạo kết hợp với dữ liệu bị rò rỉ để tạo ra các cuộc gọi, tin nhắn giả mạo đọc trúng họ tên, địa chỉ và lịch sử mua hàng của từng người. Vì vậy, ngay cả khi đầu dây bên kia đọc đúng thông tin cá nhân, bà con vẫn tuyệt đối không chuyển tiền hay cung cấp mã bảo mật."
  },
  {
    theme: "cobalt",
    source: "Thời báo VTV",
    publishedAt: "09/12/2026 · 20:02",
    title: "Thúc đẩy hợp tác quốc tế đào tạo 10.000 nhân lực và khởi nghiệp trí tuệ nhân tạo mỗi năm",
    bullets: [
      "Chủ tịch Quốc hội Trần Thanh Mẫn thăm Trung tâm quốc tế về trí tuệ nhân tạo tại thủ đô Astana.",
      "Mô hình hệ sinh thái tích hợp nghiên cứu, đào tạo miễn phí AI cho thanh thiếu niên 12 đến 18 tuổi.",
      "Mục tiêu bồi dưỡng khoảng 10.000 nhân lực và ươm tạo tới 100 doanh nghiệp khởi nghiệp AI mỗi năm.",
      "Học viện Công nghệ Bưu chính Viễn thông Việt Nam đã tham gia mạng lưới hợp tác phát triển năng lực AI toàn cầu."
    ],
    img: "https://cdn-images.vtv.vn/thumb_w/730/66349b6076cb4dee98746cf1/2026/12/09/vna-potal-chu-tich-quoc-hoi-tran-thanh-man-tham-trung-tam-quoc-te-ve-tri-tue-nhan-tao-alemai-stand-76905575496005680643800-84843521478522876778988.jpg",
    voice: "Trong khuôn khổ chuyến thăm Kazakhstan tối ngày mùng 9 tháng 12, Chủ tịch Quốc hội Trần Thanh Mẫn đã thăm Trung tâm quốc tế về trí tuệ nhân tạo với mục tiêu đào tạo mười nghìn nhân lực mỗi năm. Hiện Học viện Công nghệ Bưu chính Viễn thông của Việt Nam đã tham gia mạng lưới hợp tác toàn cầu cùng trung tâm này, mở thêm cơ hội đào tạo kỹ năng trí tuệ nhân tạo cho thế hệ trẻ."
  },
  {
    theme: "emerald",
    source: "Cổng Thông tin điện tử Bộ Công an",
    publishedAt: "09/12/2026",
    title: "Bộ Công an tăng cường phòng, chống tội phạm lợi dụng trí tuệ nhân tạo xâm hại trên mạng",
    bullets: [
      "Trong 10 tháng năm 2026, lực lượng Công an đã xử lý 289 vụ lợi dụng mạng dụ dỗ, lừa đảo trẻ em.",
      "Tội phạm ngày càng khai thác sâu công nghệ cắt ghép AI và tính ẩn danh để đe dọa, quấy rối trực tuyến.",
      "Đẩy mạnh trang bị kỹ năng phòng vệ số cho học sinh, phụ nữ và thanh thiếu niên từ cơ sở.",
      "Gọi ngay Tổng đài quốc gia 111 hoặc báo Công an xã khi phát hiện dấu hiệu bị đe dọa trên mạng."
    ],
    img: "https://bocongan.gov.vn/media/bca-media/library-20261209105801-a606a66a-bb40-4479-a64d-dd9195cf705d-1796784419898-1982191499589250492-2081271722973498076-d3eec45ac09835dae94600786112c2fe.jpg",
    voice: "Khép lại bản tin sáng nay, Bộ Công an cho biết trong mười tháng năm 2026 đã xử lý hai trăm tám mươi chín vụ việc lợi dụng không gian mạng để dụ dỗ, lừa đảo trẻ em và khuyến cáo bà con báo ngay Tổng đài một một một khi có dấu hiệu bất thường. Kính chúc quý vị và bà con xã Ứng Thiên ngày mới làm việc hiệu quả, đừng quên theo dõi Fanpage Ứng Thiên Số và Ứng Thiên Hà Nội."
  }
];

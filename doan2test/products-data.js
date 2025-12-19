const PRODUCTS = [
  // ===== BÓNG CHUYỀN DA =====
  {
    id: "bong1",
    category: "Bóng chuyền da",
    title: "Bóng chuyền da Geru Star",
    price: 350000,
    images: ["bong1.jpg"],
    specs: [
      "Chu vi: 650mm - 670mm",
      "Chất liệu: Da PU",
      "Trọng lượng: 280g - 300g",
    ],
    description: [
      "<strong>Bóng chuyền da Geru Star</strong> phù hợp tập luyện và thi đấu phong trào.",
      "Bề mặt da PU bền, độ bám tốt, cảm giác tay êm và ổn định khi chuyền - đập.",
    ],
  },
  {
    id: "bong2",
    category: "Bóng chuyền da",
    title: "Bóng chuyền da Thăng Long",
    price: 320000,
    images: ["bong2.jpg"],
    specs: [
      "Chu vi: 650mm - 670mm",
      "Chất liệu: Da PU",
      "Trọng lượng: 280g - 300g",
    ],
    description: [
      "<strong>Bóng chuyền da Thăng Long</strong> thiết kế chắc tay, phù hợp tập luyện hằng ngày.",
      "Đường may đều, độ nảy tốt, phù hợp cho học sinh - sinh viên và CLB phong trào.",
    ],
  },
  {
    id: "bong3",
    category: "Bóng chuyền da",
    title: "Bóng chuyền da Molten Luyện Tập",
    price: 280000,
    images: ["bong3.jpg"],
    specs: [
      "Chu vi: 650mm - 670mm",
      "Chất liệu: Da PU",
      "Trọng lượng: 280g - 300g",
    ],
    description: [
      "<strong>Bóng chuyền da Molten Luyện Tập</strong> tối ưu cho người mới và luyện kỹ thuật.",
      "Độ bền cao, bề mặt bám tay, hỗ trợ kiểm soát bóng tốt hơn khi tập phát bóng và chuyền bước 1.",
    ],
  },
  {
    id: "bong4",
    category: "Bóng chuyền da",
    title: "Bóng chuyền thi đấu cao cấp",
    price: 450000,
    images: ["bong4.jpg"],
    specs: [
      "Chu vi: 650mm - 670mm",
      "Chất liệu: Da PU cao cấp",
      "Trọng lượng: 280g - 300g",
    ],
    description: [
      "<strong>Bóng chuyền thi đấu cao cấp</strong> cho cảm giác đập chắc, quỹ đạo ổn định.",
      "Phù hợp thi đấu phong trào/CLB, độ nảy tốt và bền bỉ khi sử dụng thường xuyên.",
    ],
  },
  {
    id: "bong5",
    category: "Bóng chuyền da",
    title: "Bóng chuyền da Động Lực",
    price: 300000,
    images: ["bong5.jpg"],
    specs: [
      "Chu vi: 650mm - 670mm",
      "Chất liệu: Da PU",
      "Trọng lượng: 280g - 300g",
    ],
    description: [
      "<strong>Bóng chuyền da Động Lực</strong> phù hợp tập luyện và thi đấu phong trào.",
      "Bề mặt êm, dễ kiểm soát bóng, phù hợp đa dạng đối tượng người chơi.",
    ],
  },
  {
    id: "bong6",
    category: "Bóng chuyền da",
    title: "Bóng chuyền da cao cấp Mikasa",
    price: 480000,
    images: ["bong6.jpg"],
    specs: [
      "Chu vi: 650mm - 670mm",
      "Chất liệu: Da PU cao cấp",
      "Trọng lượng: 280g - 300g",
    ],
    description: [
      "<strong>Bóng chuyền da cao cấp Mikasa</strong> nổi bật về độ bám và độ ổn định khi đánh.",
      "Phù hợp người chơi nâng cao/CLB, bền và giữ form tốt khi bơm đúng áp suất.",
    ],
  },

  // ===== GIÀY BÓNG CHUYỀN =====
  {
    id: "giay1",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền Mizuno Wave",
    price: 1200000,
    images: ["giay1.jpg"],
    specs: [
      "Đế: Cao su chống trượt",
      "Form: Ôm chân, hỗ trợ bật nhảy",
      "Phù hợp: Sân trong nhà",
    ],
    description: [
      "<strong>Mizuno Wave</strong> hỗ trợ êm chân, giảm chấn tốt khi tiếp đất.",
      "Đế bám sân, phù hợp các bài tập di chuyển ngang và bật nhảy liên tục.",
    ],
  },
  {
    id: "giay2",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền Asics Netburner",
    price: 1050000,
    images: ["giay2.jpg"],
    specs: [
      "Đế: Cao su chống trượt",
      "Đệm: Êm và ổn định",
      "Phù hợp: Sân trong nhà",
    ],
    description: [
      "<strong>Asics Netburner</strong> cho cảm giác linh hoạt, hỗ trợ đổi hướng nhanh.",
      "Đệm ổn định, phù hợp tập luyện cường độ cao.",
    ],
  },
  {
    id: "giay3",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền Động Lực Pro",
    price: 650000,
    images: ["giay3.jpg"],
    specs: [
      "Đế: Bám sân tốt",
      "Upper: Thoáng khí",
      "Phù hợp: Tập luyện/thi đấu phong trào",
    ],
    description: [
      "<strong>Động Lực Pro</strong> cân bằng giữa độ êm và độ bám sân.",
      "Thoáng khí, phù hợp mang lâu khi tập luyện.",
    ],
  },
  {
    id: "giay4",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền cổ thấp Elite",
    price: 720000,
    images: ["giay4.jpg"],
    specs: [
      "Cổ giày: Cổ thấp, linh hoạt",
      "Đế: Chống trượt",
      "Phù hợp: Di chuyển nhanh",
    ],
    description: [
      "<strong>Elite cổ thấp</strong> giúp linh hoạt cổ chân khi di chuyển.",
      "Đế bám tốt, hợp với lối chơi tốc độ.",
    ],
  },
  {
    id: "giay5",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền EVA Power",
    price: 690000,
    images: ["giay5.jpg"],
    specs: ["Đệm: EVA êm", "Đế: Cao su chống mài mòn", "Phù hợp: Tập luyện"],
    description: [
      "<strong>EVA Power</strong> êm chân, giảm mỏi khi tập thời gian dài.",
      "Đế bền, phù hợp người chơi phong trào.",
    ],
  },
  {
    id: "giay6",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền nam Fast Court",
    price: 780000,
    images: ["giay6.jpg"],
    specs: ["Form: Nam", "Đế: Bám sân", "Phù hợp: Thi đấu phong trào"],
    description: [
      "<strong>Fast Court</strong> hỗ trợ di chuyển nhanh, ổn định khi bật nhảy.",
      "Phù hợp nhiều vị trí chơi trong đội hình.",
    ],
  },
  {
    id: "giay7",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền nữ Soft Lite",
    price: 750000,
    images: ["giay7.jpg"],
    specs: ["Form: Nữ", "Upper: Nhẹ, thoáng", "Đế: Chống trượt"],
    description: [
      "<strong>Soft Lite</strong> nhẹ chân, thoáng khí, phù hợp tập luyện thường xuyên.",
      "Đế bám tốt giúp tự tin khi xoay trở và phòng thủ.",
    ],
  },
  {
    id: "giay8",
    category: "Giày bóng chuyền",
    title: "Giày bóng chuyền thi đấu Pro Max",
    price: 1350000,
    images: ["giay8.jpg"],
    specs: ["Đệm: Giảm chấn tốt", "Đế: Bám sân cao", "Phù hợp: Thi đấu"],
    description: [
      "<strong>Pro Max</strong> thiết kế hướng đến thi đấu, giảm chấn tốt khi tiếp đất.",
      "Độ bám cao, hỗ trợ bật nhảy và đổi hướng nhanh.",
    ],
  },

  // ===== BÓ GỐI / BẢO VỆ GỐI =====
  {
    id: "bogoi1",
    category: "Bó gối – Bảo vệ gối",
    title: "Bó gối bóng chuyền dày 2 lớp",
    price: 120000,
    images: ["bogoi1.jpg"],
    specs: [
      "Chất liệu: Vải đàn hồi + đệm mút",
      "Thiết kế: Dày 2 lớp",
      "Công dụng: Giảm chấn khi quỳ/đổ người",
    ],
    description: [
      "<strong>Bó gối dày 2 lớp</strong> hỗ trợ bảo vệ gối khi phòng thủ và cứu bóng.",
      "Đệm êm, ôm vừa vặn, hạn chế trượt khi vận động mạnh.",
    ],
  },
  {
    id: "bogoi2",
    category: "Bó gối – Bảo vệ gối",
    title: "Bó gối thể thao đàn hồi",
    price: 95000,
    images: ["bogoi2.jpg"],
    specs: [
      "Chất liệu: Vải co giãn",
      "Thiết kế: Ôm gọn, thoáng",
      "Công dụng: Hỗ trợ khớp gối",
    ],
    description: [
      "<strong>Bó gối đàn hồi</strong> giúp cố định và hỗ trợ khớp gối khi vận động.",
      "Thoáng khí, phù hợp đeo lâu khi tập luyện.",
    ],
  },
  {
    id: "bogoi3",
    category: "Bó gối – Bảo vệ gối",
    title: "Bó gối bảo vệ chuyên nghiệp",
    price: 150000,
    images: ["bogoi3.jpg"],
    specs: [
      "Đệm: Dày, êm",
      "Thiết kế: Bảo vệ tốt khi đổ người",
      "Phù hợp: Tập luyện/thi đấu",
    ],
    description: [
      "<strong>Bó gối chuyên nghiệp</strong> tăng độ an toàn khi cứu bóng và tiếp đất.",
      "Ôm chắc, hạn chế xoay/trượt khi di chuyển nhanh.",
    ],
  },
  {
    id: "bogoi4",
    category: "Bó gối – Bảo vệ gối",
    title: "Bó gối chống trượt thoáng khí",
    price: 110000,
    images: ["bogoi4.jpg"],
    specs: [
      "Tính năng: Chống trượt",
      "Chất liệu: Thoáng khí",
      "Công dụng: Bảo vệ gối",
    ],
    description: [
      "<strong>Bó gối chống trượt</strong> giúp bám chắc, thoải mái khi vận động.",
      "Thoáng khí, phù hợp cho cả tập luyện và thi đấu phong trào.",
    ],
  },

  // ===== BÓNG CHUYỀN HƠI =====
  {
    id: "hoi1",
    category: "Bóng chuyền hơi",
    title: "Bóng chuyền hơi Geru Star",
    price: 55000,
    images: ["hoi1.jpg"],
    specs: [
      "Chất liệu: Nhựa mềm",
      "Đặc điểm: Nhẹ, êm tay",
      "Phù hợp: Người mới/thi đấu phong trào",
    ],
    description: [
      "<strong>Bóng chuyền hơi Geru Star</strong> nhẹ, dễ chơi, phù hợp nhiều độ tuổi.",
      "Chạm bóng êm tay, thích hợp tập luyện và vui chơi.",
    ],
  },
  {
    id: "hoi2",
    category: "Bóng chuyền hơi",
    title: "Bóng chuyền hơi Động Lực",
    price: 50000,
    images: ["hoi2.jpg"],
    specs: [
      "Chất liệu: Nhựa mềm",
      "Đặc điểm: Dễ kiểm soát",
      "Phù hợp: Sinh hoạt, phong trào",
    ],
    description: [
      "<strong>Bóng chuyền hơi Động Lực</strong> bền, nhẹ, phù hợp chơi giải trí.",
      "Dễ bơm, dễ kiểm soát bóng, phù hợp mọi người.",
    ],
  },
  {
    id: "hoi3",
    category: "Bóng chuyền hơi",
    title: "Bóng chuyền hơi World Star",
    price: 52000,
    images: ["hoi3.jpg"],
    specs: [
      "Chất liệu: Nhựa mềm",
      "Đặc điểm: Ổn định, êm tay",
      "Phù hợp: Chơi phong trào",
    ],
    description: [
      "<strong>World Star</strong> cho cảm giác đánh ổn định, phù hợp luyện tập nhẹ nhàng.",
      "Bền và dễ sử dụng trong sinh hoạt thể thao.",
    ],
  },
  {
    id: "hoi4",
    category: "Bóng chuyền hơi",
    title: "Bóng chuyền hơi Supper Soft",
    price: 60000,
    images: ["hoi4.jpg"],
    specs: [
      "Chất liệu: Nhựa siêu mềm",
      "Đặc điểm: Êm tay",
      "Phù hợp: Người lớn tuổi/giải trí",
    ],
    description: [
      "<strong>Supper Soft</strong> mềm, êm tay, phù hợp chơi lâu không đau tay.",
      "Thích hợp chơi giải trí, rèn luyện sức khỏe.",
    ],
  },

  // ===== QUẦN ÁO BÓNG CHUYỀN =====
  {
    id: "ao1",
    category: "Quần áo bóng chuyền",
    title: "Áo bóng chuyền CLB Nam",
    price: 150000,
    images: ["ao1.jpg"],
    specs: [
      "Chất liệu: Thun lạnh co giãn",
      "Form: Nam",
      "Tính năng: Thoáng khí, thấm hút",
    ],
    description: [
      "<strong>Áo bóng chuyền CLB Nam</strong> thoáng mát, co giãn tốt khi vận động.",
      "Phù hợp tập luyện/thi đấu phong trào, dễ phối đồ.",
    ],
  },
  {
    id: "ao2",
    category: "Quần áo bóng chuyền",
    title: "Áo bóng chuyền Nữ Fit Body",
    price: 160000,
    images: ["ao2.jpg"],
    specs: [
      "Chất liệu: Thun lạnh",
      "Form: Nữ ôm nhẹ",
      "Tính năng: Co giãn, thoáng",
    ],
    description: [
      "<strong>Áo bóng chuyền Nữ Fit Body</strong> ôm vừa vặn, tôn dáng nhưng vẫn thoải mái.",
      "Thoáng khí, phù hợp tập luyện và thi đấu.",
    ],
  },
  {
    id: "ao3",
    category: "Quần áo bóng chuyền",
    title: "Bộ đồ bóng chuyền nam cao cấp",
    price: 230000,
    images: ["ao3.jpg"],
    specs: [
      "Bộ gồm: Áo + quần",
      "Chất liệu: Co giãn, thấm hút",
      "Phù hợp: Tập luyện/thi đấu",
    ],
    description: [
      "<strong>Bộ đồ bóng chuyền nam cao cấp</strong> chất vải nhẹ, thoáng, vận động linh hoạt.",
      "Đường may chắc chắn, phù hợp mặc thường xuyên.",
    ],
  },
  {
    id: "ao4",
    category: "Quần áo bóng chuyền",
    title: "Bộ đồ bóng chuyền nữ Elite",
    price: 240000,
    images: ["ao4.jpg"],
    specs: ["Bộ gồm: Áo + quần", "Chất liệu: Thoáng khí", "Form: Nữ"],
    description: [
      "<strong>Bộ đồ bóng chuyền nữ Elite</strong> thiết kế gọn gàng, thoải mái khi vận động.",
      "Phù hợp tập luyện và thi đấu phong trào.",
    ],
  },

  // ===== PHỤ KIỆN BÓNG CHUYỀN =====
  {
    id: "pk1",
    category: "Phụ kiện bóng chuyền",
    title: "Băng cổ tay thể thao",
    price: 35000,
    images: ["pk1.jpg"],
    specs: [
      "Chất liệu: Vải thun co giãn",
      "Công dụng: Thấm mồ hôi, hỗ trợ cổ tay",
      "Phù hợp: Tập luyện/thi đấu",
    ],
    description: [
      "<strong>Băng cổ tay thể thao</strong> thấm hút mồ hôi, tạo cảm giác chắc tay khi đánh bóng.",
      "Co giãn tốt, dễ mang, phù hợp nhiều kích cỡ.",
    ],
  },
  {
    id: "pk2",
    category: "Phụ kiện bóng chuyền",
    title: "Bảo vệ cổ chân chuyên dụng",
    price: 45000,
    images: ["pk2.jpg"],
    specs: [
      "Chất liệu: Đàn hồi",
      "Công dụng: Hỗ trợ cổ chân, giảm chấn",
      "Phù hợp: Vận động mạnh",
    ],
    description: [
      "<strong>Bảo vệ cổ chân</strong> hỗ trợ cố định, giúp an toàn hơn khi bật nhảy và tiếp đất.",
      "Co giãn, ôm vừa vặn, dễ mang khi tập luyện.",
    ],
  },
  {
    id: "pk3",
    category: "Phụ kiện bóng chuyền",
    title: "Tất thể thao cổ trung",
    price: 30000,
    images: ["pk3.jpg"],
    specs: [
      "Chất liệu: Cotton pha",
      "Tính năng: Thấm hút, êm chân",
      "Độ dài: Cổ trung",
    ],
    description: [
      "<strong>Tất thể thao cổ trung</strong> thấm hút tốt, hạn chế trơn trượt trong giày.",
      "Êm chân, phù hợp mang khi tập luyện và thi đấu.",
    ],
  },
  {
    id: "pk4",
    category: "Phụ kiện bóng chuyền",
    title: "Bơm bóng + kim tiêu chuẩn",
    price: 50000,
    images: ["pk4.jpg"],
    specs: [
      "Bộ gồm: Bơm + kim",
      "Chất liệu: Nhựa/kim loại",
      "Công dụng: Bơm bóng nhanh",
    ],
    description: [
      "<strong>Bơm bóng + kim tiêu chuẩn</strong> tiện lợi, dễ sử dụng và mang theo.",
      "Phù hợp bơm bóng chuyền da và bóng chuyền hơi.",
    ],
  },

  // ===== LƯỚI BÓNG CHUYỀN =====
  {
    id: "luoi1",
    category: "Lưới bóng chuyền",
    title: "Lưới bóng chuyền tiêu chuẩn",
    price: 350000,
    images: ["luoi1.jpg"],
    specs: [
      "Chất liệu: Sợi dù bền",
      "Kích thước: Tiêu chuẩn",
      "Phù hợp: Sân tập/thi đấu phong trào",
    ],
    description: [
      "<strong>Lưới bóng chuyền tiêu chuẩn</strong> bền, dễ lắp đặt.",
      "Phù hợp sân tập, trường học và thi đấu phong trào.",
    ],
  },
  {
    id: "luoi2",
    category: "Lưới bóng chuyền",
    title: "Lưới bóng chuyền dây cáp thép",
    price: 420000,
    images: ["luoi2.jpg"],
    specs: [
      "Viền lưới: Gia cố chắc",
      "Dây: Cáp thép",
      "Phù hợp: Lắp đặt lâu dài",
    ],
    description: [
      "<strong>Lưới bóng chuyền dây cáp thép</strong> chắc chắn, phù hợp lắp cố định.",
      "Độ bền cao, chịu lực tốt khi sử dụng thường xuyên.",
    ],
  },
  {
    id: "luoi3",
    category: "Lưới bóng chuyền",
    title: "Lưới bóng chuyền thi đấu cao cấp",
    price: 520000,
    images: ["luoi3.jpg"],
    specs: [
      "Chất liệu: Sợi bền cao",
      "Thiết kế: Chuẩn thi đấu",
      "Phù hợp: Thi đấu/CLB",
    ],
    description: [
      "<strong>Lưới bóng chuyền thi đấu cao cấp</strong> đường may chắc, độ bền tốt.",
      "Phù hợp thi đấu phong trào và CLB chuyên luyện.",
    ],
  },
  {
    id: "luoi4",
    category: "Lưới bóng chuyền",
    title: "Lưới bóng chuyền chống đứt",
    price: 380000,
    images: ["luoi4.jpg"],
    specs: [
      "Chất liệu: Sợi dày, bền",
      "Tính năng: Chống đứt",
      "Phù hợp: Sân tập",
    ],
    description: [
      "<strong>Lưới bóng chuyền chống đứt</strong> phù hợp tập luyện cường độ cao.",
      "Bền và ổn định, dễ lắp và sử dụng.",
    ],
  },
];

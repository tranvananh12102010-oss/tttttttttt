export type RegionId = 'all' | 'yen-my' | 'pho-hien' | 'lan-can';

export type Scene3DType =
  | 'dinh-lang'
  | 'chua-thien-tam'
  | 'lang-nghe-hoan-long'
  | 'lang-nghe'
  | 'van-mieu'
  | 'chua-co'
  | 'ho-den'
  | 'lang-co'
  | 'che-long-nhan'
  | 'bun-thang'
  | 'ga-dong-tao'
  | 'ech-om'
  | 'tuong-ban'
  | 'canh-ca-banh-day';

export interface Hotspot3D {
  id: string;
  label: string;
  description: string;
  cameraPosition: [number, number, number];
  target: [number, number, number];
}

export interface DestinationItem {
  id: string;
  name: string;
  region: Exclude<RegionId, 'all'>;
  regionLabel: string;
  categoryLabel: string;
  highlightSpot: string;
  mustTryFood: string;
  shortDesc: string;
  image?: string;
  galleryImages?: string[];
  svgVariant?: 'hoan-long' | 'pho-noi' | 'chua-chuong' | 'den-da-hoa';
  historyCulture: string[];
  architectureHighlights: string[];
  travelTips: string[];
  bestTime: string;
  scene3dType: Scene3DType;
  hotspots3d: Hotspot3D[];
}

export interface CulinaryItem {
  id: string;
  name: string;
  originLabel: string;
  whereToEat: string;
  shortDesc: string;
  image?: string;
  galleryImages?: string[];
  svgVariant?: 'ga-dong-tao' | 'ech-om' | 'tuong-ban' | 'canh-ca';
  flavorDesc: string;
  simpleRecipe: string[];
  howToEnjoy: string;
  travelTips: string[];
  scene3dType: Scene3DType;
  hotspots3d: Hotspot3D[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const REGION_FILTERS: { id: RegionId; label: string }[] = [
  { id: 'all', label: 'Tất cả địa điểm' },
  { id: 'yen-my', label: 'Huyện Yên Mỹ' },
  { id: 'pho-hien', label: 'TP. Hưng Yên (Phố Hiến)' },
  { id: 'lan-can', label: 'Vùng di sản lân cận' },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dinh-trai-trang',
    name: 'Đình – Chùa Trai Trang',
    region: 'yen-my',
    regionLabel: 'Thị trấn Yên Mỹ, Yên Mỹ',
    categoryLabel: 'Di tích lịch sử văn hóa',
    highlightSpot: 'Mái đình cong chạm khắc tứ linh, cây đa cổ thụ sân gạch đỏ',
    mustTryFood: 'Bánh dày Làng Gầu & Giò chả Trai Trang',
    shortDesc:
      'Ngôi đình cổ kính nằm giữa trung tâm huyện Yên Mỹ, lưu giữ nét kiến trúc gỗ chạm khắc tinh xảo và lễ hội truyền thống vùng đồng bằng Bắc Bộ.',
    image: '/src/assets/images/yen_my_trai_trang_village_1796201736382.jpg',
    historyCulture: [
      'Đình Trai Trang là công trình tín ngưỡng dân gian tiêu biểu của thị trấn Yên Mỹ, nơi thờ Thành hoàng làng có công khai khẩn đất đai và che chở cho nhân dân vùng bãi bồi sông Bắc Hưng Hải.',
      'Trong các cuộc kháng chiến, khuôn viên đình và chùa còn là điểm hội họp bí mật, nuôi giấu cán bộ cách mạng của huyện Yên Mỹ.',
      'Hằng năm vào mùa xuân, lễ hội truyền thống thu hút đông đảo học sinh và du khách về dâng hương, xem rước kiệu và tham gia các trò chơi dân gian như kéo co, đấu vật, hát trống quân.',
    ],
    architectureHighlights: [
      'Kết cấu gỗ lim vững chãi với hệ thống vì kèo, đầu dư chạm trổ rồng phượng mềm mại.',
      'Sân đình lát gạch Bát Tràng đỏ au dưới tán cây đa cổ thụ tỏa bóng mát quanh năm.',
      'Khu nội tự trang nghiêm lưu giữ nhiều sắc phong, câu đối và hoành phi sơn son thếp vàng.',
    ],
    travelTips: [
      'Di chuyển thuận lợi từ Hà Nội theo Quốc lộ 5A hoặc cao tốc Hà Nội – Hải Phòng, rẽ vào đường 39A hướng thị trấn Yên Mỹ (khoảng 35 km).',
      'Nên ghé thăm vào buổi sáng sớm hoặc dịp lễ hội tháng Giêng – tháng Ba âm lịch để cảm nhận rõ không khí sinh hoạt văn hóa làng quê.',
      'Khi vào đình chùa, học sinh và du khách cần mặc trang phục lịch sự, giữ trật tự và bảo vệ cảnh quan di tích.',
    ],
    bestTime: 'Tháng 1 – Tháng 3 âm lịch & mùa thu mát mẻ',
    scene3dType: 'dinh-lang',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Đình cổ',
        description: 'Quan sát tổng thể mái ngói mũi hài hai tầng cong vút và sân gạch đỏ truyền thống.',
        cameraPosition: [7.2, 4.6, 7.6],
        target: [0, 1.2, 0],
      },
      {
        id: 'roof',
        label: 'Mái đao & Tứ linh',
        description: 'Góc nhìn cận cảnh bờ nóc, đầu đao uốn lượn mang nét mỹ thuật đặc trưng đồng bằng Bắc Bộ.',
        cameraPosition: [3.8, 4.4, 4.2],
        target: [0, 2.3, 0],
      },
      {
        id: 'courtyard',
        label: 'Sân gạch & Cây đa',
        description: 'Không gian sân đình nơi diễn ra lễ rước và trò chơi dân gian mỗi dịp đầu xuân.',
        cameraPosition: [-5.5, 2.2, 6.2],
        target: [0.2, 0.8, 0.5],
      },
    ],
  },
  {
    id: 'chua-thien-tam',
    name: 'Chùa Thiên Tâm (Yên Mỹ)',
    region: 'yen-my',
    regionLabel: 'Huyện Yên Mỹ, Hưng Yên',
    categoryLabel: 'Di tích Tâm linh & Kiến trúc chùa cổ',
    highlightSpot:
      'Chính điện mái ngói đỏ gắn bánh xe Pháp luân, thềm tam cấp đỏ, đèn lồng vàng & đôi cột đồng trụ câu đối',
    mustTryFood: 'Canh cá rô đồng Yên Mỹ & Chè hạt sen long nhãn',
    shortDesc:
      'Ngôi cổ tự thanh tịnh tại Yên Mỹ nổi bật với tòa Chính điện mái ngói đỏ rộng thoáng, thềm bậc đỏ, hàng cột hiên trang nghiêm cùng đôi cột đồng trụ đá chạm hoa sen.',
    image: '/src/assets/images/hoan_long_thien_tam_1796202306995.jpg',
    svgVariant: 'hoan-long',
    historyCulture: [
      'Chùa Thiên Tâm là điểm sinh hoạt văn hóa tâm linh gắn bó lâu đời với cộng đồng cư dân huyện Yên Mỹ, nơi gửi gắm ước vọng bình an, hướng thiện và giữ gìn nếp sống thuần hậu vùng châu thổ sông Hồng.',
      'Khuôn viên chùa được quy hoạch hài hòa gồm tòa Tam Bảo chính điện uy nghi ở trung tâm và dãy nhà Tổ – nhà khách tường xám cổ kính mái vòm bên phía tay phải.',
      'Vào các dịp rằm, mùng một và mùa lễ hội đầu xuân, học sinh và người dân địa phương thường đến vãn cảnh, chiêm bái và tìm hiểu nét đẹp kiến trúc Phật giáo Bắc Bộ.',
    ],
    architectureHighlights: [
      'Chính điện lợp ngói đỏ rộng dốc thẳng kiểu tường hồi bít đốc giật cấp bậc thang hai bên, chính giữa đỉnh nóc đặt biểu tượng Bánh xe Pháp luân vàng.',
      'Hiên trước gồm bậc thềm đỏ cao rộng, hàng cột tròn xám nâng đỡ mái hiên, vách trong sơn nâu đỏ điểm cửa sổ tròn chữ Thọ và dãy đèn lồng vàng ấm áp.',
      'Hai bên thềm chính là đôi cột đồng trụ đá chạm đài sen, thân cột khắc câu đối nền vàng chữ đen cùng hai bức tranh sơn thủy lớn ở hai đầu hồi.',
      'Sân chùa lát phẳng rộng rãi bày các chậu cây cảnh bonsai gọn gàng, phía bên phải là ngôi nhà ngang tường xám cửa vòm thanh nhã dưới tán cây xanh.',
    ],
    travelTips: [
      'Thời điểm vãn cảnh đẹp nhất là buổi sáng sớm hoặc đầu giờ chiều khi ánh sáng chiếu rõ mặt tiền mái đỏ và sân chùa thanh vắng.',
      'Du khách và học sinh khi vào lễ Phật chú ý mặc trang phục kín đáo, đi nhẹ nói khẽ và giữ gìn vệ sinh khuôn viên.',
      'Có thể kết hợp tham quan Chùa Thiên Tâm cùng Đình Trai Trang và các làng nghề truyền thống tại Yên Mỹ trong cùng một buổi.',
    ],
    bestTime: 'Rằm, mùng 1 âm lịch & Mùa xuân – thu mát mẻ',
    scene3dType: 'chua-thien-tam',
    hotspots3d: [
      {
        id: 'front',
        label: 'Chính diện Tam Bảo',
        description:
          'Mái ngói đỏ dốc thẳng với bánh xe Pháp luân ở đỉnh nóc, thềm bậc đỏ, đèn lồng vàng và chậu bonsai.',
        cameraPosition: [0.3, 2.7, 8.6],
        target: [0, 1.35, -0.3],
      },
      {
        id: 'pillars',
        label: 'Cột đồng trụ & Hiên chùa',
        description:
          'Góc nghiêng chiêm ngưỡng đôi cột đồng trụ đá đế hoa sen, câu đối vàng chữ đen và bức tranh sơn thủy bên hiên.',
        cameraPosition: [5.4, 2.4, 6.2],
        target: [1.5, 1.35, 0.2],
      },
      {
        id: 'sidehall',
        label: 'Sân chùa & Nhà Tổ bên phải',
        description:
          'Toàn cảnh khoảng sân rộng, cây xanh bóng mát và khu nhà ngang tường xám cửa vòm phía bên phải chùa.',
        cameraPosition: [7.6, 3.6, 4.8],
        target: [2.2, 1.0, -0.2],
      },
    ],
  },
  {
    id: 'hoan-long-lang-nghe',
    name: 'Làng nghề truyền thống Hoàn Long',
    region: 'yen-my',
    regionLabel: 'Xã Hoàn Long, Yên Mỹ',
    categoryLabel: 'Làng nghề đan đó & Mây tre truyền thống',
    highlightSpot:
      'Sân gạch đỏ cổ phơi hàng trăm chiếc đó, nơm tre kết chùm như hoa và bàn tay tài hoa của nghệ nhân đan lát',
    mustTryFood: 'Canh cá rô đồng Yên Mỹ & Bánh dày quê',
    shortDesc:
      'Làng nghề thủ công đậm hồn quê Bắc Bộ tại Yên Mỹ, gây ấn tượng mạnh với sân gạch đỏ ngập tràn những chùm đó tre vàng óng, nâu hun khói được nghệ nhân đan tay tỉ mỉ.',
    image: '/assets/aistudio/_nh_ch_p_m_n_h_nh_2026-12-02_161335_ec54d530.png',
    galleryImages: [
      '/assets/aistudio/_nh_ch_p_m_n_h_nh_2026-12-02_161335_ec54d530.png',
      '/assets/aistudio/_nh_ch_p_m_n_h_nh_2026-12-02_161246_2281078c.png',
    ],
    svgVariant: 'hoan-long',
    historyCulture: [
      'Nghề đan đó, nơm, giỏ tre thủ công gắn liền với nền văn minh lúa nước đồng bằng sông Hồng, giúp người nông dân tạo ra ngư cụ đánh bắt tôm cá tự nhiên bền chắc.',
      'Tại các hộ làm nghề truyền thống ở Hoàn Long (Yên Mỹ), nhiều thế hệ từ các cụ cao niên đến lớp trẻ vẫn miệt mài vót nan tre nứa, đan từng chiếc đó hình thoi cân đối và hun khói để chống mối mọt.',
      'Đây là điểm học tập trải nghiệm ngoại khóa cực kỳ sinh động giúp học sinh hiểu rõ quy trình lao động thủ công truyền thống và giá trị của sản phẩm thân thiện môi trường.',
    ],
    architectureHighlights: [
      'Khoảng sân gạch Bát Tràng đỏ cổ kính rợp bóng cây là nơi nghệ nhân quây quần chẻ nan, uốn cạp và đan lát mỗi ngày.',
      'Những chiếc đó tre thuôn dài hai đầu (màu vàng rơm tự nhiên và nâu sẫm hun khói) được buộc túm thành từng chùm xòe tròn như những bông hoa lớn phơi kín sân và treo cao trên giàn.',
      'Xen kẽ là các chồng giỏ tre, nơm úp cá hình nón và những bó nan tre uốn cong tạo nên khung cảnh làng nghề mộc mạc mà giàu tính nghệ thuật.',
    ],
    travelTips: [
      'Nên ghé thăm vào những ngày nắng ráo buổi sáng hoặc đầu giờ chiều để tận mắt chiêm ngưỡng cảnh phơi đó kết chùm rực rỡ khắp sân gạch.',
      'Học sinh đi tham quan có thể xin phép nghệ nhân trải nghiệm cầm nan tre đan thử một vài mắt đan cơ bản và chụp ảnh từ góc trên cao.',
      'Có thể mua các sản phẩm mây tre đan mini (giỏ tre, đó trang trí, đèn lồng tre) làm đồ thủ công mỹ nghệ hoặc quà lưu niệm.',
    ],
    bestTime: 'Những ngày nắng ráo quanh năm (sáng 8h–11h, chiều 14h–17h)',
    scene3dType: 'lang-nghe-hoan-long',
    hotspots3d: [
      {
        id: 'aerial-yard',
        label: 'Toàn cảnh Sân gạch phơi đó',
        description:
          'Góc nhìn từ trên cao xuống sân gạch đỏ cổ với các chùm đó tre xếp xòe hình hoa và giá treo phơi kín sân.',
        cameraPosition: [4.6, 6.2, 5.4],
        target: [0, 0.6, 0],
      },
      {
        id: 'flower-clusters',
        label: 'Chùm hoa Đó tre thủ công',
        description:
          'Cận cảnh những chùm đó màu vàng rơm và nâu hun khói buộc túm xòe tròn đều đặn trên mặt gạch.',
        cameraPosition: [2.8, 2.2, 3.6],
        target: [0.4, 0.4, 0.4],
      },
      {
        id: 'hanging-racks',
        label: 'Giàn treo & Nơm giỏ xếp chồng',
        description:
          'Các bó đó treo cao hong nắng phía trên cùng những chồng giỏ tre, nơm nón bên thềm đá cổ.',
        cameraPosition: [-4.4, 2.8, 4.6],
        target: [-0.8, 1.4, -0.4],
      },
    ],
  },
  {
    id: 'tu-ho-pho-noi',
    name: 'Di tích Từ Hồ & Không gian Phố Nối',
    region: 'yen-my',
    regionLabel: 'Xã Yên Phú – Phố Nối, Yên Mỹ',
    categoryLabel: 'Lịch sử cách mạng & Giao thương',
    highlightSpot: 'Đình – Đền Từ Hồ cổ kính và trục giao thương Phố Nối sầm uất',
    mustTryFood: 'Ếch om Phượng Tường & Bún thang lươn',
    shortDesc:
      'Cửa ngõ kết nối sôi động của Yên Mỹ, nơi giao thoa giữa truyền thống hiếu học, dấu ấn lịch sử làng Từ Hồ và nhịp sống hiện đại Phố Nối.',
    image: '/src/assets/images/tu_ho_pho_noi_yen_my_1796203463701.jpg',
    svgVariant: 'pho-noi',
    historyCulture: [
      'Từ Hồ (Yên Phú, Yên Mỹ) là vùng đất cổ giàu truyền thống văn hiến và tinh thần yêu nước. Cụm di tích đình, đền tại đây gắn liền với lịch sử đấu tranh bảo vệ quê hương qua nhiều thời kỳ.',
      'Khu vực Phố Nối giáp ranh giữa Yên Mỹ và Mỹ Hào từ xưa đã là trạm dừng chân, tụ điểm buôn bán tấp nập trên trục đường nối kinh thành Thăng Long với vùng duyên hải.',
      'Ngày nay, Phố Nối là trung tâm dịch vụ – ẩm thực nhộn nhịp, nơi du khách dễ dàng thưởng thức đủ đặc sản Hưng Yên sau chuyến tham quan.',
    ],
    architectureHighlights: [
      'Quần thể di tích Từ Hồ giữ được nét cổ phong với hoành phi, bia đá và những hàng cây lưu niên rợp bóng.',
      'Phố Nối mang diện mạo trẻ trung với nhiều quán ăn gia truyền đặc sản Hưng Yên nằm dọc trục Quốc lộ 5 và Đường 39.',
    ],
    travelTips: [
      'Rất thuận tiện làm điểm dừng chân ăn trưa hoặc nghỉ ngơi trong hành trình khám phá từ Hà Nội đi Phố Hiến.',
      'Buổi tối khu vực Phố Nối có nhiều quán bún thang lươn, lẩu gà Đông Tảo và chè long nhãn ngon nổi tiếng.',
    ],
    bestTime: 'Quanh năm (thuận tiện di chuyển mọi mùa)',
    scene3dType: 'ho-den',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Di tích',
        description: 'Mặt tiền công trình cổ bên hồ nước tĩnh lặng phản chiếu ánh đèn lồng.',
        cameraPosition: [7.2, 4.3, 7.6],
        target: [0, 1.1, 0],
      },
      {
        id: 'pavilion',
        label: 'Nghi môn & Thềm đá',
        description: 'Bậc thềm đá xanh và hàng cột gỗ đỏ đặc trưng của kiến trúc đền phủ Bắc Bộ.',
        cameraPosition: [3.6, 2.2, 4.6],
        target: [0, 1.2, 0.4],
      },
      {
        id: 'aerial',
        label: 'Góc nhìn từ trên cao',
        description: 'Quan sát bố cục cân đối giữa kiến trúc, cây xanh và mặt hồ điều hòa.',
        cameraPosition: [0.5, 8.2, 4.8],
        target: [0, 0.5, 0],
      },
    ],
  },
  {
    id: 'van-mieu-xich-dang',
    name: 'Văn Miếu Xích Đằng',
    region: 'pho-hien',
    regionLabel: 'Phường Lam Sơn, TP. Hưng Yên',
    categoryLabel: 'Di tích Quốc gia – Biểu tượng hiếu học',
    highlightSpot: 'Cổng Tam Quan cổ kính, Gác Khuê Văn và 9 tấm bia đá Tiến sĩ',
    mustTryFood: 'Chè hạt sen long nhãn Hưng Yên',
    shortDesc:
      'Ngôi Văn Miếu hơn 300 năm tuổi – biểu tượng cho truyền thống khoa bảng, trọng đạo lý và tinh thần hiếu học rạng danh của vùng đất Sơn Nam xưa.',
    image: '/src/assets/images/van_mieu_xich_dang_1796201742098.jpg',
    historyCulture: [
      'Văn Miếu Xích Đằng được xây dựng từ cuối thế kỷ XVII (khoảng năm 1701) và trùng tu quy mô lớn vào năm 1839 dưới triều Minh Mạng.',
      'Tại hai dãy nhà bia trong khuôn viên, hiện còn lưu giữ 9 tấm bia đá khắc tên 138 vị đại khoa (Tiến sĩ, Trạng nguyên) của trấn Sơn Nam – Hưng Yên từ thời Trần đến thời Nguyễn.',
      'Đối với các thế hệ học sinh Hưng Yên, đây là địa chỉ đỏ linh thiêng thường lui tới báo công, tìm hiểu lịch sử giáo dục Nho học và tiếp thêm động lực học tập trước mỗi kỳ thi quan trọng.',
    ],
    architectureHighlights: [
      'Cổng Tam Quan hai tầng mái đao thanh thoát bằng gạch đỏ, điểm xuyết phù điêu cổ.',
      'Tòa Phương Đình, Đại Bái và Hậu Cung nối tiếp hài hòa theo trục thần đạo rợp bóng cây muỗm, cây đại trăm năm tuổi.',
      'Hệ thống 9 tấm bia đá đặt trên bệ đá vuông trang nghiêm, chạm khắc hoa văn tinh tế.',
    ],
    travelTips: [
      'Mở cửa hằng ngày, học sinh đi theo đoàn nên liên hệ trước để nghe thuyết minh viên kể chuyện về các vị Trạng nguyên quê hương.',
      'Kết hợp tham quan Văn Miếu cùng Chùa Chuông và Hồ Bán Nguyệt chỉ cách vài phút di chuyển.',
      'Giữ không gian trang nghiêm, không sờ tay lên bề mặt bia đá cổ để bảo tồn di sản.',
    ],
    bestTime: 'Mùa xuân (khai bút đầu năm) & Tháng 5–6',
    scene3dType: 'van-mieu',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Văn Miếu',
        description: 'Trục kiến trúc từ Tam Quan dẫn vào sân bia Tiến sĩ và Phương Đình trung tâm.',
        cameraPosition: [7.6, 4.8, 8.0],
        target: [0, 1.2, 0],
      },
      {
        id: 'gate',
        label: 'Cổng Tam Quan',
        description: 'Cổng ba lối đi bằng gạch nung cổ với mái chồng diêm uy nghiêm.',
        cameraPosition: [4.2, 2.5, 5.4],
        target: [0, 1.5, 1.6],
      },
      {
        id: 'steles',
        label: 'Vườn bia Tiến sĩ',
        description: 'Những tấm bia đá lưu danh 138 bậc hiền tài vùng Sơn Nam – Hưng Yên.',
        cameraPosition: [-4.4, 2.3, 4.2],
        target: [-1.4, 0.8, 0.2],
      },
    ],
  },
  {
    id: 'chua-chuong',
    name: 'Chùa Chuông (Kim Chung Tự)',
    region: 'pho-hien',
    regionLabel: 'Phường Hiến Nam, TP. Hưng Yên',
    categoryLabel: 'Phố Hiến đệ nhất danh lam',
    highlightSpot: 'Cầu đá xanh ba nhịp, Tháp chuông và 18 tượng La Hán sống động',
    mustTryFood: 'Bún thang lươn Phố Hiến',
    shortDesc:
      'Ngôi cổ tự được mệnh danh là "Phố Hiến đệ nhất danh lam" với kiến trúc Nội công ngoại quốc hoàn chỉnh và nghệ thuật tạc tượng đỉnh cao.',
    image: '/src/assets/images/chua_chuong_pho_hien_1796202305818.jpg',
    svgVariant: 'chua-chuong',
    historyCulture: [
      'Chùa Chuông (Kim Chung Tự) tương truyền được khởi dựng từ thời Hậu Lê và trùng tu lớn vào thế kỷ XVIII, gắn liền với truyền thuyết quả chuông vàng trôi dạt trên sông Hồng về bến Phố Hiến.',
      'Chùa là một trong những di tích quan trọng nhất thuộc Quần thể Di tích Quốc gia đặc biệt Phố Hiến – thương cảng quốc tế phồn hoa một thời "Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến".',
      'Không gian chùa nổi tiếng với hệ thống tượng Thập Bát La Hán mỗi vị một thần thái sinh động và cầu đá xanh chạm khắc niên đại 1702.',
    ],
    architectureHighlights: [
      'Bố cục kiến trúc "Nội công ngoại quốc" cân xứng hoàn hảo qua Tiền đường, Thượng điện, Nhà Tổ và hai dãy hành lang.',
      'Cây cầu đá xanh bắc qua ao Mắt Rồng cùng cột đá, hương án chạm hoa sen tinh xảo.',
    ],
    travelTips: [
      'Thời điểm đẹp nhất để tham quan là buổi sáng sớm khi nắng chiếu qua hàng cây cổ thụ và mặt ao trước sân chùa.',
      'Đừng quên chiêm ngưỡng cây hương đá và tấm bia cổ khắc lịch sử thương cảng Phố Hiến ngay trong sân chùa.',
    ],
    bestTime: 'Mùa xuân & Mùa thu (tháng 9 – 11)',
    scene3dType: 'chua-co',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Kim Chung Tự',
        description: 'Tòa Tam Bảo mái ngói rêu phong soi bóng xuống ao Mắt Rồng phía trước.',
        cameraPosition: [7.4, 4.6, 7.8],
        target: [0, 1.2, 0],
      },
      {
        id: 'bridge',
        label: 'Cầu đá & Ao sen',
        description: 'Cây cầu đá xanh cổ kính nối từ Tam Quan vào sân chính của chùa.',
        cameraPosition: [3.8, 2.0, 5.2],
        target: [0, 0.6, 1.8],
      },
      {
        id: 'roof',
        label: 'Chính điện mái cong',
        description: 'Hệ mái chồng diêm uốn lượn mang vẻ uy nghi, trầm mặc của cổ tự Phố Hiến.',
        cameraPosition: [-4.8, 3.8, 4.5],
        target: [0, 2.0, -0.4],
      },
    ],
  },
  {
    id: 'lang-nom',
    name: 'Cụm di tích Làng Nôm',
    region: 'lan-can',
    regionLabel: 'Xã Đại Đồng, Văn Lâm, Hưng Yên',
    categoryLabel: 'Làng cổ Bắc Bộ nguyên sơ',
    highlightSpot: 'Cầu đá 9 nhịp rêu phong, Cổng làng cổ, Chùa Nôm & Chợ Nôm',
    mustTryFood: 'Tương Bần & Bánh cuốn Làng Kênh',
    shortDesc:
      'Ngôi làng cổ hàng trăm năm tuổi còn giữ gần như trọn vẹn dáng dấp làng quê Việt xưa với cổng gạch, cầu đá 9 nhịp và hơn 100 pho tượng đất nung.',
    image: '/src/assets/images/lang_nom_hung_yen_1796201736814.jpg',
    historyCulture: [
      'Làng Nôm (xưa gọi là Đồng Cầu) từng là một làng buôn đồng nổi tiếng giàu có, để lại quần thể di tích văn hóa quy mô hiếm có tại đồng bằng Bắc Bộ.',
      'Điểm nhấn độc đáo nhất là cây cầu đá 9 nhịp bắc qua sông Nguyệt Đức với những đầu rồng đá mòn theo dấu chân người qua nhiều thế kỷ.',
      'Chùa Nôm bên cạnh nổi danh với hơn 100 pho tượng cổ bằng đất nung sơn thếp, trải qua bao trận lụt lịch sử vẫn nguyên vẹn sắc thái trang nghiêm.',
    ],
    architectureHighlights: [
      'Cổng làng Nôm đồ sộ bằng gạch trần nhuốm màu thời gian, mở ra con đường lát gạch nghiêng.',
      'Cầu đá 9 nhịp ghép từ những phiến đá xanh nguyên khối chạm khắc hình mây, đầu rồng.',
      'Khu chợ Nôm mái ngói âm dương họp bên bến nước tạo nên khung cảnh hoài niệm hiếm thấy.',
    ],
    travelTips: [
      'Từ Yên Mỹ di chuyển lên Làng Nôm theo trục đường 385 chỉ mất khoảng 25–30 phút.',
      'Ghé thăm vào ngày phiên chợ Nôm (các ngày có đuôi 1, 4, 6, 9 âm lịch) để cảm nhận không khí chợ quê truyền thống.',
      'Chuẩn bị máy ảnh hoặc sổ ghi chép thực địa nếu học sinh đi tìm hiểu kiến trúc làng cổ.',
    ],
    bestTime: 'Buổi sáng sớm quanh năm & các ngày phiên chợ',
    scene3dType: 'lang-co',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Làng Nôm',
        description: 'Cổng làng gạch cổ, cầu đá 9 nhịp bắc qua dòng sông Nguyệt Đức và mái nhà cổ.',
        cameraPosition: [8.0, 4.5, 7.6],
        target: [0, 1.0, 0],
      },
      {
        id: 'bridge',
        label: 'Cầu đá 9 nhịp',
        description: 'Cây cầu đá xanh nguyên khối uốn cong nối đôi bờ sông làng cổ.',
        cameraPosition: [3.2, 2.2, 5.2],
        target: [0, 0.8, 0.2],
      },
      {
        id: 'gate',
        label: 'Cổng làng gạch cổ',
        description: 'Lối vào làng Nôm với vòm cuốn cổ kính và hàng cây xanh soi bóng nước.',
        cameraPosition: [-4.6, 2.6, 4.8],
        target: [-1.8, 1.3, 0],
      },
    ],
  },
  {
    id: 'den-da-hoa',
    name: 'Đền Đa Hòa – Bãi Tự Nhiên',
    region: 'lan-can',
    regionLabel: 'Xã Bình Minh, Khoái Châu, Hưng Yên',
    categoryLabel: 'Di sản Tứ Bất Tử',
    highlightSpot: '18 nóc lầu uy nghi bên bờ sông Hồng & thiên tình sử Chử Đồng Tử',
    mustTryFood: 'Gà Đông Tảo Khoái Châu',
    shortDesc:
      'Ngôi đền linh thiêng gắn với huyền tích Chử Đồng Tử – Tiên Dung, nổi bật với kiến trúc "trùng thiềm điệp ốc" độc đáo giữa vườn nhãn xanh ngát.',
    image: '/src/assets/images/den_da_hoa_hung_yen_1796202308192.jpg',
    svgVariant: 'den-da-hoa',
    historyCulture: [
      'Đền Đa Hòa thờ Đức Thánh Chử Đồng Tử (một trong Tứ Bất Tử của tín ngưỡng dân gian Việt Nam) cùng hai phu nhân là Công chúa Tiên Dung và Tây Sa.',
      'Nơi đây lưu giữ câu chuyện nhân văn sâu sắc về tình yêu vượt qua rào cản giàu nghèo và tinh thần khai hoang, mở mang nghề nông, giao thương của người Việt cổ.',
      'Lễ hội Chử Đồng Tử – Tiên Dung (từ mùng 10 đến 12 tháng Hai âm lịch) là một trong những lễ hội lớn và đặc sắc nhất đồng bằng Bắc Bộ.',
    ],
    architectureHighlights: [
      '18 tòa kiến trúc lớn nhỏ mái chồng nóc, đầu đao cong vút như hình những con thuyền rẽ sóng trên sông Hồng.',
      'Sân đền rộng thoáng với hàng trăm cây nhãn cổ thụ và nhiều cổ vật quý như đôi lọ Bách Thọ bằng gốm sứ.',
    ],
    travelTips: [
      'Từ Yên Mỹ đi về hướng Khoái Châu theo đê sông Hồng rất thoáng mát, phong cảnh hữu tình.',
      'Trên đường về có thể ghé xã Đông Tảo (Khoái Châu) hoặc các trang trại để tham quan giống gà quý hiếm chân to nổi tiếng cả nước.',
    ],
    bestTime: 'Mùa lễ hội tháng 2 âm lịch & mùa nhãn tháng 7–8',
    scene3dType: 'ho-den',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Đền Đa Hòa',
        description: 'Tòa đền cổ mái cong uy nghi soi bóng bên hồ nước và vườn nhãn sông Hồng.',
        cameraPosition: [7.5, 4.5, 7.6],
        target: [0, 1.2, 0],
      },
      {
        id: 'facade',
        label: 'Tiền tế & Cột gỗ',
        description: 'Mặt tiền đền với hàng cột son đỏ và bậc thềm đá chạm trổ.',
        cameraPosition: [3.8, 2.2, 4.8],
        target: [0, 1.2, 0.2],
      },
      {
        id: 'aerial',
        label: 'Góc nhìn tổng thể',
        description: 'Bố cục hài hòa giữa điện thờ, vườn cây xanh và hồ bán nguyệt trước đền.',
        cameraPosition: [0, 8.2, 5.2],
        target: [0, 0.5, 0],
      },
    ],
  },
];

export const CULINARY_ITEMS: CulinaryItem[] = [
  {
    id: 'che-nhan-long',
    name: 'Nhãn lồng & Chè hạt sen long nhãn',
    originLabel: 'Đặc sản tiến Vua · TP. Hưng Yên & Yên Mỹ',
    whereToEat: 'Chợ Phố Hiến, các nhà vườn Hồng Nam (TP. Hưng Yên) & vùng vườn Yên Mỹ',
    shortDesc:
      'Quả nhãn cùi dày giòn, vị ngọt thanh thơm dịu kết hợp cùng hạt sen bở bùi tạo nên thức quà giải nhiệt tinh tế bậc nhất đất Bắc.',
    image: '/src/assets/images/cuisine_nhan_long_sen_1796201736500.jpg',
    flavorDesc:
      'Khi thưởng thức, vị ngọt thanh mát như mật hoa của lớp cùi nhãn giòn sần sật hòa quyện trọn vẹn với hạt sen bùi thơm, nước đường phèn thanh dịu thoang thoảng hương hoa nhài.',
    simpleRecipe: [
      'Bước 1: Luộc chín mềm 150g hạt sen tươi (đã bỏ tâm sen) với chút đường phèn để hạt sen ngấm vị ngọt dịu.',
      'Bước 2: Bóc vỏ nhãn lồng Hưng Yên, dùng mũi dao nhỏ khéo léo tách bỏ hạt mà vẫn giữ nguyên phần cùi tròn.',
      'Bước 3: Lồng từng hạt sen đã nấu chín vào bên trong cùi nhãn.',
      'Bước 4: Đun sôi lại nước luộc sen với đường phèn, thả nhãn bọc sen vào nấu nhanh 2 phút rồi tắt bếp, dùng nóng hoặc thêm đá mát.',
    ],
    howToEnjoy:
      'Ngon nhất khi để ngăn mát tủ lạnh khoảng 1 tiếng hoặc thêm vài viên đá nhỏ vào mùa hè; nhấp từng thìa để cảm nhận độ giòn của long nhãn ôm trọn hạt sen bùi.',
    travelTips: [
      'Mùa nhãn tươi chính vụ rơi vào cuối tháng 7 đến đầu tháng 9 dương lịch; ngoài mùa có thể mua long nhãn sấy khô làm quà.',
      'Chọn chùm nhãn lồng có vỏ màu vàng sậm tự nhiên, quả tròn đều, cùi dày và hạt nhỏ.',
    ],
    scene3dType: 'che-long-nhan',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Bát chè',
        description: 'Bát gốm men ngọc đựng những viên long nhãn bọc hạt sen vàng trong.',
        cameraPosition: [4.6, 3.6, 4.8],
        target: [0, 0.8, 0],
      },
      {
        id: 'detail',
        label: 'Cận cảnh Long nhãn',
        description: 'Từng trái nhãn lồng cùi dày mọng nước ôm trọn hạt sen vàng bùi.',
        cameraPosition: [2.5, 2.2, 2.8],
        target: [0, 0.9, 0],
      },
      {
        id: 'top',
        label: 'Góc nhìn từ trên',
        description: 'Bố cục hài hòa với lá dứa xanh và đôi thìa gỗ mộc mạc.',
        cameraPosition: [0.2, 5.2, 1.8],
        target: [0, 0.6, 0],
      },
    ],
  },
  {
    id: 'bun-thang-luon',
    name: 'Bún thang lươn Phố Hiến',
    originLabel: 'Tinh hoa Phố Hiến · TP. Hưng Yên & Phố Nối (Yên Mỹ)',
    whereToEat: 'Đường Điện Biên, khu vực Hồ Bán Nguyệt (TP. Hưng Yên) & ngã tư Phố Nối (Yên Mỹ)',
    shortDesc:
      'Bát bún rực rỡ sắc màu với lươn đồng chiên giòn rụm, trứng tráng chỉ vàng ươm, giò lụa, thịt ba chỉ và nước dùng ngọt thanh hương cua biển, xương ống.',
    image: '/src/assets/images/cuisine_bun_thang_luon_1796201737727.jpg',
    flavorDesc:
      'Nước dùng trong vắt đậm vị ngọt tự nhiên của xương ninh cùng sá sùng và tôm khô, nổi bật trên nền sợi bún trắng là thịt lươn đồng giòn rụm bên ngoài, mềm ngọt bên trong, điểm chút mắm tôm dậy hương quyến rũ.',
    simpleRecipe: [
      'Bước 1: Ninh xương ống heo cùng khô mực hoặc tôm khô, gừng nướng trong 2 giờ, hớt bọt kỹ để nước dùng thật trong và ngọt.',
      'Bước 2: Làm sạch lươn đồng, lọc xương, ướp nghệ và gia vị rồi tẩm chút bột mỏng chiên giòn vàng ruộm.',
      'Bước 3: Tráng trứng thật mỏng thái chỉ nhỏ; giò lụa và thịt ba chỉ luộc cũng thái sợi mảnh đều tay.',
      'Bước 4: Chần bún tươi vào bát, xếp đều trứng, giò, lươn giòn, hành lá, rau răm lên trên rồi chan nước dùng đang sôi.',
    ],
    howToEnjoy:
      'Thưởng thức khi còn nóng hổi; vắt thêm lát chanh tươi, chút ớt chưng và nửa thìa mắm tôm đánh bông (tùy khẩu vị) để món ăn bùng nổ hương vị truyền thống Phố Hiến.',
    travelTips: [
      'Các quán bún thang lươn ngon thường đông khách vào buổi sáng (6h30 – 9h30), nên đi sớm để thưởng thức mẻ lươn mới chiên giòn nhất.',
      'Nếu đi từ Hà Nội qua Yên Mỹ, có thể ghé các quán lâu năm tại khu vực Phố Nối hoặc chạy thẳng xuống trung tâm TP. Hưng Yên.',
    ],
    scene3dType: 'bun-thang',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Bát bún',
        description: 'Bát bún thang đầy đặn với lươn chiên giòn, trứng thái chỉ và nước dùng nghi ngút khói.',
        cameraPosition: [4.6, 3.8, 4.8],
        target: [0, 0.8, 0],
      },
      {
        id: 'toppings',
        label: 'Lươn giòn & Trứng chỉ',
        description: 'Sự hòa quyện sắc màu từ nghệ vàng của lươn đồng, trứng gà và hành rau thơm.',
        cameraPosition: [2.4, 2.5, 2.6],
        target: [0.2, 0.9, 0],
      },
      {
        id: 'top',
        label: 'Góc nhìn Bàn ăn',
        description: 'Quan sát cách bài trí ngũ sắc đặc trưng của ẩm thực Phố Hiến.',
        cameraPosition: [0.1, 5.4, 1.6],
        target: [0, 0.6, 0],
      },
    ],
  },
  {
    id: 'ga-dong-tao',
    name: 'Gà Đông Tảo (Gà Tiến Vua & Gà ủ muối)',
    originLabel: 'Di sản ẩm thực · Khoái Châu & Yên Mỹ',
    whereToEat: 'Xã Đông Tảo (Khoái Châu) & các cơ sở đặc sản dọc đường 39A Yên Mỹ',
    shortDesc:
      'Giống gà quý hiếm trứ danh với đôi chân to sần sùi độc đáo, da vàng ươm giòn sần sật, thịt săn chắc ngọt đậm — đặc biệt nổi tiếng với món gà ủ muối thảo mộc.',
    image: '/src/assets/images/cuisine_ga_dong_tao_1796203694315.jpg',
    svgVariant: 'ga-dong-tao',
    flavorDesc:
      'Thịt gà Đông Tảo thớ săn chắc, mọng ngọt, ít mỡ; khi ủ muối hoa tiêu và nghệ tươi, lớp da chuyển màu vàng cam óng ả giòn sần sật, đặc biệt cặp chân gà to sần sùi giàu collagen mang vị béo ngậy đậm đà thơm hương lá chanh, quất tươi.',
    simpleRecipe: [
      'Bước 1: Chọn gà Đông Tảo thuần chủng làm sạch, xát gừng, rượu trắng và chút muối hạt cho ráo da.',
      'Bước 2: Ủ gà cùng muối hột rang, sả đập dập, lá chanh, gừng, hành tím, hoa hồi và bột nghệ để da gà thấm sắc vàng tự nhiên.',
      'Bước 3: Hấp cách thủy hoặc ủ muối trên lửa nhỏ khoảng 45–60 phút tùy trọng lượng để thịt chín tới, giữ trọn độ ngọt mọng.',
      'Bước 4: Để nguội bớt cho lớp da săn giòn, bày nguyên con cùng quất cắt lát, lá chanh và ớt đỏ, chấm muối tiêu chanh ớt.',
    ],
    howToEnjoy:
      'Gà ủ muối Đông Tảo ngon nhất khi chặt miếng vừa ăn (không bỏ sót phần chân gà giòn sần sật), chấm cùng muối tiêu quất ớt hoặc sốt chấm hoa tiêu cay dịu.',
    travelTips: [
      'Gà ủ muối Đông Tảo đóng hộp hút chân không rất tiện mang làm quà biếu trang trọng khi ghé qua Khoái Châu và Yên Mỹ.',
      'Nếu thưởng thức tại nhà hàng theo nhóm 4–6 người, có thể gọi mâm gà Đông Tảo 4–5 món: gà ủ muối, chân gà hầm thuốc bắc, da gà bóp thính và xôi nếp.',
    ],
    scene3dType: 'ga-dong-tao',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Hộp gà ủ muối',
        description: 'Gà ủ muối Đông Tảo vàng óng bày trên lớp rơm vàng trong hộp quà đen sang trọng.',
        cameraPosition: [4.6, 3.9, 4.8],
        target: [0, 0.5, 0],
      },
      {
        id: 'detail',
        label: 'Đôi chân Đông Tảo đặc trưng',
        description: 'Cận cảnh cặp chân gà to sần sùi vàng ươm cùng quất thái lát, lá chanh và ớt đỏ.',
        cameraPosition: [2.2, 2.0, 3.0],
        target: [0, 0.45, 0.85],
      },
      {
        id: 'top',
        label: 'Góc nhìn từ trên xuống',
        description: 'Cách bài trí đặc sản tiến Vua trang trọng với hương thơm lá chanh, quất tươi và tiêu đỏ.',
        cameraPosition: [0, 5.4, 1.3],
        target: [0, 0.45, 0],
      },
    ],
  },
  {
    id: 'ech-om-phuong-tuong',
    name: 'Ếch om Phượng Tường',
    originLabel: 'Đặc sản dân dã · Yên Mỹ & Tiên Lữ',
    whereToEat: 'Các quán đồng quê tại Phố Nối, Thị trấn Yên Mỹ & Làng Phượng Tường',
    shortDesc:
      'Món ăn trứ danh từ ếch đồng béo ngọt om chậm trong niêu đất cùng tương Bần, sả tươi, hành tây, nghệ vàng và ớt thơm dậy vị.',
    image: '/src/assets/images/cuisine_ech_om_phuong_tuong_1796203953275.jpg',
    svgVariant: 'ech-om',
    flavorDesc:
      'Thịt đùi ếch săn chắc thấm đẫm nước sốt vàng nâu sánh mịn, quyện giữa vị ngọt đậm của tương Bần lên men, hương sả gừng ấm nồng, hành tây thanh ngọt và chút cay dịu từ ớt tươi.',
    simpleRecipe: [
      'Bước 1: Làm sạch ếch đồng, chặt miếng vừa ăn, ướp với nghệ giã nhỏ, mắm ngon, tỏi băm, sả và một chút tương Bần trong 20 phút.',
      'Bước 2: Phi thơm hành tỏi và sả đập dập, cho thịt ếch vào đảo săn vàng với lửa lớn.',
      'Bước 3: Chuyển ếch sang niêu đất, thêm nước mẻ lọc hoặc nước dùng, om liu riu 15 phút cho nước sánh óng.',
      'Bước 4: Thêm hành tây múi cau, ớt sừng đỏ và rau mùi lên trên, đặt niêu nóng lên đế cói rồi thưởng thức.',
    ],
    howToEnjoy:
      'Dùng nóng trực tiếp trong niêu đất giữ nhiệt, ăn kèm cơm trắng dẻo hoặc bún rối, chấm thêm chén ớt xanh đỏ và tỏi tươi để dậy trọn hương đồng quê.',
    travelTips: [
      'Món này ngon nhất vào mùa thu – đông khi tiết trời se lạnh, rất hợp cho bữa tối sum họp cùng gia đình.',
      'Nhiều nhà hàng dọc đường 39A qua huyện Yên Mỹ phục vụ món niêu ếch nóng hổi chuẩn vị truyền thống.',
    ],
    scene3dType: 'ech-om',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Niêu ếch & Đế cói',
        description: 'Niêu đất gốm mộc đặt trên đế cói bện và thớt gỗ cùng thân sả tươi và nắp niêu phía sau.',
        cameraPosition: [4.6, 3.5, 4.8],
        target: [0.1, 0.7, 0],
      },
      {
        id: 'pot',
        label: 'Cận cảnh Thịt ếch om sánh',
        description: 'Những miếng thịt ếch vàng óng hòa quyện cùng hành tây, ớt đỏ và rau mùi xanh.',
        cameraPosition: [2.2, 2.5, 2.6],
        target: [0.2, 0.8, 0.1],
      },
      {
        id: 'spice',
        label: 'Chén ớt tỏi & Sả tươi',
        description: 'Chén gốm sẫm đựng ớt xanh, ớt đỏ, tỏi trắng và nhánh sả đập dập bên cạnh.',
        cameraPosition: [-3.4, 2.2, 3.6],
        target: [-1.1, 0.45, 0.3],
      },
    ],
  },
  {
    id: 'tuong-ban',
    name: 'Tương Bần Yên Nhân',
    originLabel: 'Làng nghề gia truyền · Giáp ranh Yên Mỹ',
    whereToEat: 'Các cơ sở làm tương truyền thống tại Phường Bần Yên Nhân & Chợ Trai Trang (Yên Mỹ)',
    shortDesc:
      'Thức chấm vàng óng sóng sánh được ủ trong chum sành phơi nắng từ gạo nếp cái hoa vàng, đỗ tương và muối sạch châu thổ sông Hồng.',
    image: '/src/assets/images/cuisine_tuong_ban_yen_nhan_1796204195412.jpg',
    svgVariant: 'tuong-ban',
    flavorDesc:
      'Tương Bần có màu vàng cánh gián óng ánh, độ sánh mịn tự nhiên, vị ngọt thanh hậu dịu của nếp lên men và đỗ tương rang thơm, hoàn toàn không gắt mặn.',
    simpleRecipe: [
      'Bước 1: Đồ xôi nếp cái hoa vàng chín tơi, dàn ra nong nia sạch ủ mốc vàng tự nhiên.',
      'Bước 2: Đỗ tương chọn hạt mẩy, rang chín thơm, xay vỡ đôi rồi ngâm trong chum nước sạch 7 ngày.',
      'Bước 3: Trộn mốc xôi với nước đỗ tương và muối hạt sạch vào chum sành lớn.',
      'Bước 4: Đem chum phơi nắng tự nhiên từ 1–2 tháng, dùng muôi khuấy đều mỗi ngày cho tương chín ngấu sánh mịn.',
    ],
    howToEnjoy:
      'Dùng chấm trực tiếp với rau muống luộc, cà pháo, thịt ba chỉ luộc, đậu phụ rán hoặc dùng làm gia vị kho cá trắm, om ếch.',
    travelTips: [
      'Nằm ngay sát huyện Yên Mỹ trên trục Quốc lộ 5A, rất dễ ghé mua những chai tương Bần chính hiệu làm quà cho người thân.',
      'Chọn chai tương có màu vàng hổ phách đều, lắc nhẹ thấy sánh mịn và thơm mùi nếp đậu tự nhiên.',
    ],
    scene3dType: 'tuong-ban',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Chum sành khuấy tương',
        description: 'Chum sành cổ mở miệng đầy ắp tương Bần vàng óng sánh mịn dưới nắng sân quê.',
        cameraPosition: [4.6, 3.8, 4.8],
        target: [-0.2, 0.9, 0.1],
      },
      {
        id: 'courtyard',
        label: 'Dãy chum ủ nắng',
        description: 'Những chum sành đậy nắp đất nung xếp đều phơi nắng suốt nhiều tuần cho tương chín ngấu.',
        cameraPosition: [-4.2, 3.2, 4.2],
        target: [-0.6, 0.85, -0.7],
      },
      {
        id: 'bowl',
        label: 'Chén tương vàng óng',
        description: 'Chén tương sánh mịn màu hổ phách múc từ chum sẵn sàng cho bữa cơm quê.',
        cameraPosition: [2.8, 2.0, 3.2],
        target: [1.15, 0.4, 0.8],
      },
    ],
  },
  {
    id: 'canh-ca-ro-yen-my',
    name: 'Canh cá rô đồng & Bánh dày Yên Mỹ',
    originLabel: 'Hương vị đồng quê · Huyện Yên Mỹ',
    whereToEat: 'Chợ Trai Trang, khu vực Yên Phú & các quán ăn sáng tại thị trấn Yên Mỹ',
    shortDesc:
      'Bát canh cá rô đồng vàng thơm nấu rau cải xanh ăn kèm đậu rán, hoa chuối cùng bánh dày trắng mịn nhân đỗ xanh vàng bùi trên lá chuối tươi.',
    image: '/src/assets/images/cuisine_canh_ca_banh_day_1796204456508.jpg',
    galleryImages: [
      '/src/assets/images/cuisine_canh_ca_banh_day_1796204456508.jpg',
      '/assets/aistudio/_nh_ch_p_m_n_h_nh_2026-12-02_163806_51415ce0.png',
      '/assets/aistudio/_nh_ch_p_m_n_h_nh_2026-12-02_163916_65096f10.png',
    ],
    svgVariant: 'canh-ca',
    flavorDesc:
      'Nước canh ninh từ xương cá rô ngọt thanh, miếng cá rô rán vàng vừa giòn vừa bùi hòa cùng rau cải xanh băm nhuyễn và gừng ấm; bên cạnh là đậu phụ rán chấm mắm tôm, hoa chuối giòn mát và bánh dày nếp dẻo quánh ôm nhân đỗ xanh bùi thơm.',
    simpleRecipe: [
      'Bước 1: Cá rô đồng làm sạch, luộc chín với gừng rồi gỡ thịt, giữ xương giã lọc lấy nước dùng ngọt thanh; thịt cá ướp gia vị rán vàng giòn.',
      'Bước 2: Đun sôi nước dùng cá với gừng đập dập, thả rau cải xanh thái nhỏ (và bún hoặc bánh đa sợi) vào nấu chín, xếp cá rán lên trên.',
      'Bước 3: Chuẩn bị thêm đậu phụ rán vàng chấm mắm tôm chanh ớt và rổ hoa chuối thái sợi ăn kèm.',
      'Bước 4: Bánh dày giã từ xôi nếp cái hoa vàng dẻo mịn, gói nhân đỗ xanh đồ chín đánh tơi mịn, bày trên lá chuối xanh tươi.',
    ],
    howToEnjoy:
      'Buổi sáng ở Yên Mỹ, thưởng thức tô canh cá rô rau cải nóng hổi cùng đậu rán giòn và hoa chuối tươi; sau đó nhâm nhi miếng bánh dày nhân đỗ xanh dẻo thơm trên lá chuối.',
    travelTips: [
      'Ghé chợ Trai Trang hoặc các quán ăn sáng quanh ngã tư thị trấn Yên Mỹ từ 6h00 đến 8h30 sáng để thưởng thức tô canh cá rô nóng ngon nhất.',
      'Bánh dày nhân đỗ xanh gói lá chuối rất tiện mua mang theo làm bữa ăn nhẹ khi đi tham quan di tích.',
    ],
    scene3dType: 'canh-ca-banh-day',
    hotspots3d: [
      {
        id: 'overview',
        label: 'Toàn cảnh Bữa sáng Yên Mỹ',
        description: 'Tô canh cá rô rau cải cùng đậu rán mắm tôm, rổ hoa chuối và bánh dày nhân đỗ xanh trên lá chuối.',
        cameraPosition: [4.8, 3.8, 4.8],
        target: [0.1, 0.55, 0],
      },
      {
        id: 'fish',
        label: 'Tô Canh cá rô & Đậu rán',
        description: 'Cá rô chiên vàng nằm trên lớp rau cải xanh đậm đà cạnh đĩa đậu phụ rán vàng và mắm tôm.',
        cameraPosition: [-2.6, 2.5, 3.2],
        target: [-0.55, 0.75, 0.15],
      },
      {
        id: 'cake',
        label: 'Bánh dày nhân đỗ xanh',
        description: 'Những chiếc bánh dày trắng mịn đặt trên lá chuối xanh với một chiếc cắt đôi lộ nhân đỗ xanh vàng.',
        cameraPosition: [2.8, 2.2, 3.2],
        target: [1.35, 0.35, 0.3],
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Câu thành ngữ nổi tiếng nào ca ngợi sự phồn hoa của vùng đất Phố Hiến (Hưng Yên) xưa?',
    options: [
      'Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến',
      'Thứ nhất Đông Đô, thứ nhì Cổ Loa',
      'Nhất cận thị, nhị cận giang',
      'Dù ai đi ngược về xuôi',
    ],
    correctIndex: 0,
    explanation:
      'Vào thế kỷ XVI–XVII, Phố Hiến là thương cảng quốc tế sầm uất bậc nhất Đàng Ngoài, chỉ đứng sau kinh thành Thăng Long nên dân gian truyền tụng: "Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến".',
  },
  {
    id: 2,
    question: 'Trong hành trình khám phá làng nghề truyền thống tại Yên Mỹ, sản phẩm thủ công nổi bật nào được kết thành từng chùm như bông hoa trên sân gạch đỏ?',
    options: [
      'Gốm men rạn cổ',
      'Chiếc đó, nơm mây tre đan thủ công',
      'Lụa tơ tằm nhuộm chàm',
      'Tranh khắc gỗ dân gian',
    ],
    correctIndex: 1,
    explanation:
      'Những chiếc đó, nơm tre đan tay khéo léo sau khi hoàn thiện được buộc túm thành từng chùm xòe tròn màu vàng rơm và nâu hun khói, phơi rực rỡ trên sân gạch đỏ cổ kính.',
  },
  {
    id: 3,
    question: 'Di tích Văn Miếu Xích Đằng ở TP. Hưng Yên hiện lưu giữ bao nhiêu tấm bia đá khắc tên các vị Tiến sĩ?',
    options: ['5 tấm bia đá', '9 tấm bia đá', '15 tấm bia đá', '82 tấm bia đá'],
    correctIndex: 1,
    explanation:
      'Văn Miếu Xích Đằng lưu giữ 9 tấm bia đá ghi danh 138 vị đại khoa của vùng Sơn Nam – Hưng Yên, tượng trưng cho truyền thống hiếu học lâu đời.',
  },
  {
    id: 4,
    question: 'Món đặc sản tiến Vua nào của Hưng Yên nổi tiếng với đôi chân to sần sùi, thịt săn chắc và da giòn?',
    options: ['Vịt cỏ Vân Đình', 'Gà Đông Tảo', 'Cá anh vũ', 'Lươn đồng Phố Hiến'],
    correctIndex: 1,
    explanation:
      'Gà Đông Tảo (xã Đông Tảo, huyện Khoái Châu, tỉnh Hưng Yên) là giống gà quý hiếm nổi tiếng với đôi chân to độc đáo và hương vị thơm ngon đặc biệt.',
  },
  {
    id: 5,
    question: 'Cụm di tích Làng Nôm (Văn Lâm, Hưng Yên) gây ấn tượng đặc biệt với công trình kiến trúc cổ nào bắc qua sông Nguyệt Đức?',
    options: [
      'Cầu gỗ 5 nhịp',
      'Cầu đá xanh 9 nhịp',
      'Cầu ngói Thanh Toàn',
      'Cầu Long Biên',
    ],
    correctIndex: 1,
    explanation:
      'Cầu đá 9 nhịp ở Làng Nôm được ghép từ những phiến đá xanh nguyên khối chạm trổ đầu rồng, trải qua hàng trăm năm vẫn sừng sững nối liền cổng làng với chùa và chợ Nôm.',
  },
];

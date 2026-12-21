/**
 * FILE CẤU HÌNH THÔNG TIN CÁ NHÂN
 */

export const PROFILE = {
  fullName: 'Phan Thị Minh Thanh',
  brandMark: 'MT.',
  roleLine: 'E-COMMERCE STUDENT / ASPIRING E-COMMERCE PROFESSIONAL',
  heroHeadline: 'Vận hành Thương mại điện tử bài bản bằng tư duy quy trình và công cụ số.',
  heroDescription:
    'Sinh viên năm cuối ngành Thương mại điện tử tại Trường Đại học Kinh tế – Đại học Đà Nẵng. Tập trung thực hành quy trình vận hành sàn TMĐT, quản trị đơn hàng, xây dựng website bán hàng và ứng dụng công cụ AI hỗ trợ công việc.',

  university: 'Trường Đại học Kinh tế – Đại học Đà Nẵng',
  major: 'Thương mại điện tử',
  year: 'Sinh viên năm cuối',
  graduation: 'Dự kiến tốt nghiệp: Tháng 06/2027',
  gpa: '3.51 / 4.0',
  english: 'TOEIC L&R 535/990',
  location: 'Đà Nẵng, Việt Nam',
  availability: 'Sẵn sàng làm việc full-time cho vị trí Thực tập sinh Vận hành sàn TMĐT',

  avatarUrl: '/images/avatar.jpg',
  avatarPlaceholderNote: '',

  cvAvailable: true,
  cvUrl: '/cv/Phan-Thi-Minh-Thanh-CV.pdf',

  contact: {
    email: {
      label: 'Email',
      value: 'minhthanh24131@gmail.com',
      href: 'mailto:minhthanh24131@gmail.com',
      isPlaceholder: false,
    },
    phone: {
      label: 'Số điện thoại',
      value: '0837 843 818',
      href: 'tel:+84837843818',
      isPlaceholder: false,
    },
    facebook: {
      label: 'Facebook',
      value: 'fb.com/thanh.phanthiminh.1',
      href: 'https://www.facebook.com/thanh.phanthiminh.1',
      isPlaceholder: false,
    },
    location: {
      label: 'Địa điểm',
      value: 'Đà Nẵng, Việt Nam',
      href: '',
      isPlaceholder: false,
    },
  },

  about: {
    lead: 'Tôi là sinh viên năm cuối chuyên ngành Thương mại điện tử tại Trường Đại học Kinh tế – Đại học Đà Nẵng (GPA 3.51), định hướng phát triển trong lĩnh vực Vận hành sàn TMĐT, TikTok Shop và Digital Commerce.',
    paragraphs: [
      'Trong quá trình học tập, tôi đảm nhiệm vai trò nhóm trưởng điều phối các dự án thực hành từ thiết lập gian hàng đa kênh và xử lý đơn hàng trên Haravan, xây dựng website bán hàng trên WordPress/WooCommerce đến phân tích nghiệp vụ và quản trị dự án hệ thống bảo hành tích hợp Chatbot AI.',
      'Tôi sẵn sàng làm việc full-time theo lịch của doanh nghiệp, có khả năng hỗ trợ quản lý thông tin sản phẩm, theo dõi tồn kho – đơn hàng, tổng hợp dữ liệu bằng Excel/Google Sheets và ứng dụng AI (ChatGPT, Gemini, Google Antigravity) vào tối ưu công việc.',
    ],
    highlights: [
      { label: 'Chuyên ngành', value: 'Thương mại điện tử' },
      { label: 'Trường học', value: 'ĐH Kinh tế – ĐH Đà Nẵng' },
      { label: 'GPA tích lũy', value: '3.51 / 4.0' },
    ],
  },

  careerDirections: [
    {
      id: 'ecom-ops',
      title: 'E-commerce Operations',
      enSubtitle: 'Vận hành sàn TMĐT',
      description:
        'Tham gia quản trị danh mục sản phẩm, theo dõi tồn kho, đối chiếu trạng thái đơn hàng và phối hợp xử lý giao nhận, đổi trả.',
      focusTasks: [
        'Cập nhật SKU, mô tả và hình ảnh sản phẩm',
        'Theo dõi tồn kho & hạn sử dụng (FEFO/FIFO)',
        'Kiểm soát đơn hàng, đối soát COD và SLA giao nhận',
      ],
    },
    {
      id: 'tiktok-shop',
      title: 'TikTok Shop Operations',
      enSubtitle: 'Vận hành gian hàng TikTok Shop',
      description:
        'Hỗ trợ thiết lập gian hàng, chuẩn bị thông tin sản phẩm, theo dõi chiến dịch khuyến mãi và phối hợp vận hành các phiên nội dung bán hàng.',
      focusTasks: [
        'Tối ưu thông tin sản phẩm & giỏ hàng trên kênh',
        'Theo dõi đơn hàng và tỷ lệ giao thành công',
        'Phối hợp chuẩn bị chương trình ưu đãi theo chiến dịch',
      ],
    },
    {
      id: 'koc-kol',
      title: 'KOC / KOL Booking',
      enSubtitle: 'Hợp tác nhà sáng tạo nội dung',
      description:
        'Hỗ trợ tìm kiếm, lập danh sách nhà sáng tạo phù hợp với tệp khách hàng mục tiêu, theo dõi tiến độ triển khai nội dung và tổng hợp kết quả.',
      focusTasks: [
        'Nghiên cứu tệp KOC/KOL theo ngành hàng',
        'Hỗ trợ liên hệ, gửi sản phẩm mẫu và theo dõi lịch đăng',
        'Tổng hợp chỉ số tiếp cận và tương tác vào báo cáo',
      ],
    },
    {
      id: 'affiliate',
      title: 'Affiliate Marketing',
      enSubtitle: 'Tiếp thị liên kết',
      description:
        'Tham gia hỗ trợ triển khai chương trình tiếp thị liên kết, chuẩn bị nội dung cơ bản, theo dõi mã giảm giá và hiệu suất từng kênh.',
      focusTasks: [
        'Chuẩn bị tư liệu sản phẩm và thông điệp ngắn',
        'Theo dõi lượt click, đơn hàng và tỷ lệ chuyển đổi cơ bản',
        'Đề xuất điều chỉnh sản phẩm trọng tâm theo số liệu',
      ],
    },
    {
      id: 'digital-commerce',
      title: 'Digital Commerce',
      enSubtitle: 'Thương mại số & Phân tích cơ bản',
      description:
        'Kết nối trải nghiệm mua sắm trên website, mạng xã hội và chăm sóc sau mua nhằm nâng cao chất lượng dịch vụ khách hàng.',
      focusTasks: [
        'Hỗ trợ tối ưu hành trình mua hàng trên web & mobile',
        'Ứng dụng SEO on-page, Email Marketing cơ bản',
        'Tổng hợp dữ liệu bằng Excel/Sheets & dashboard cơ bản',
      ],
    },
  ],

  copyrightYear: '2026',
};

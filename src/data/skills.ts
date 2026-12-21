import type { SkillGroup } from '../types/portfolio';

/**
 * DANH SÁCH KỸ NĂNG VÀ CÔNG CỤ
 * Không gắn phần trăm hay thanh tiến độ tự đánh giá để đảm bảo tính khách quan, trung thực.
 */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'operations',
    title: 'E-commerce & Operations',
    subtitle: 'Nền tảng kiến thức và nghiệp vụ cốt lõi',
    icon: 'operations',
    items: [
      {
        name: 'Kiến thức vận hành thương mại điện tử',
        description: 'Nắm quy trình từ tiếp nhận đơn, kiểm tra tồn kho, bàn giao vận chuyển đến hậu mãi.',
      },
      {
        name: 'Quản lý thông tin sản phẩm',
        description: 'Chuẩn hóa danh mục, SKU, mô tả, thành phần, giá bán và hình ảnh trên hệ thống.',
      },
      {
        name: 'Quản lý tồn kho',
        description: 'Thực hành cấu hình đa kho, theo dõi lô – hạn sử dụng (FIFO/FEFO) và điều chuyển nội bộ.',
      },
      {
        name: 'Quy trình xử lý đơn hàng',
        description: 'Mô phỏng tiếp nhận, xác thực, đóng gói, tạo vận đơn và theo dõi trạng thái giao nhận.',
      },
      {
        name: 'Phân tích dữ liệu kinh doanh cơ bản',
        description: 'Làm sạch dữ liệu, đọc chỉ số đơn hàng, tỷ lệ giao thành công và doanh số theo danh mục.',
      },
    ],
  },
  {
    id: 'platforms',
    title: 'Platforms & Tools',
    subtitle: 'Nền tảng bán hàng, ERP và văn phòng',
    icon: 'platforms',
    items: [
      {
        name: 'Haravan',
        description: 'Thực hành thiết lập cửa hàng, 43 SKU mỹ phẩm, 2 kho, liên kết GHN và xử lý đơn mô phỏng.',
      },
      {
        name: 'Odoo ERP',
        description: 'Kiến thức nghiệp vụ mua hàng, bán hàng và quản lý tồn kho cơ bản.',
      },
      {
        name: 'WordPress',
        description: 'Quản trị nội dung, cấu trúc URL, media WebP và tối ưu hiển thị đa thiết bị.',
      },
      {
        name: 'WooCommerce',
        description: 'Cấu hình sản phẩm, tùy chọn thuộc tính, giỏ hàng và quy trình thanh toán trực tuyến.',
      },
      {
        name: 'Sapo',
        description: 'Nắm kiến thức sử dụng nền tảng hỗ trợ quản lý bán hàng đa kênh.',
      },
      {
        name: 'Microsoft Office',
        description: 'Soạn thảo báo cáo học thuật, chuẩn hóa bảng biểu và trình bày slide dự án.',
      },
      {
        name: 'Excel / Google Sheets',
        description: 'Tổng hợp dữ liệu khách hàng, sản phẩm, lập Gantt, theo dõi tiến độ và ngân sách.',
      },
    ],
  },
  {
    id: 'design',
    title: 'Design & Content',
    subtitle: 'Hỗ trợ hình ảnh và nội dung số cơ bản',
    icon: 'design',
    items: [
      {
        name: 'Canva',
        description: 'Thiết kế sơ đồ quy trình, hình ảnh minh họa, bố cục bài trình bày và ấn phẩm cơ bản.',
      },
      {
        name: 'CapCut',
        description: 'Chỉnh sửa video ngắn phục vụ nội dung mạng xã hội và thuyết trình dự án.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI Tools',
    subtitle: 'Ứng dụng AI hỗ trợ nghiên cứu và tối ưu công việc',
    icon: 'ai',
    items: [
      {
        name: 'ChatGPT',
        description: 'Hỗ trợ tìm kiếm, hệ thống hóa kiến thức, xây dựng dàn ý báo cáo và gợi ý nội dung.',
      },
      {
        name: 'Gemini',
        description: 'Hỗ trợ phân tích tài liệu, biên tập nội dung và tham gia xây dựng kịch bản Chatbot AI.',
      },
      {
        name: 'Google Antigravity',
        description: 'Công cụ AI hỗ trợ lập trình, xây dựng/chỉnh sửa ứng dụng và tự động hóa một số tác vụ.',
      },
    ],
  },
];

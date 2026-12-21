import type { ProjectDetail } from '../types/portfolio';

/**
 * DỮ LIỆU DỰ ÁN NỔI BẬT
 * Toàn bộ thông tin, số liệu và hình ảnh dưới đây được trích xuất trực tiếp từ 3 tài liệu gốc
 * trong thư mục E:\MY-PORTFOLIO. Tuyệt đối không tự tạo số liệu hoặc vai trò cá nhân.
 */

export const FEATURED_PROJECTS: ProjectDetail[] = [
  {
    id: 'vietcare-ai',
    index: '01',
    slug: 'vietcare-ai',
    title: 'VietCare AI – Hệ thống Quản lý & Hỗ trợ Bảo hành Sau mua',
    shortTitle: 'VietCare AI',
    subtitle: 'Số hóa quy trình bảo hành đa kênh tích hợp Chatbot AI RAG cho Viettronimex Đà Nẵng',
    course: 'Quản trị dự án Thương mại điện tử',
    courseCode: 'ELC3012_49K22.3',
    period: '05/10/2026 – 06/12/2026 (9 tuần)',
    teamInfo: 'Dự án nhóm 02 thành viên (Nhóm 5 – GVHD: ThS. Nguyễn Văn Chức)',
    domainTag: 'Project Management · AI Chatbot',
    coverImage: '/images/projects/vietcare/cskh-dashboard.webp',
    coverAlt: 'Giao diện Quản lý bảo hành của nhân viên CSKH trên hệ thống VietCare AI',
    summary:
      'Dự án MVP xây dựng mô hình quản lý bảo hành lai (Hybrid): kết hợp cổng khách hàng tự phục vụ trên web, bảng điều phối nội bộ theo 5 trạng thái với cảnh báo SLA 4 giờ làm việc và Chatbot AI RAG tư vấn chính sách dựa trên dữ liệu đã phê duyệt.',
    highlightMetrics: [
      { label: 'Thời gian tạo phiếu (thử nghiệm)', value: '~1 phút 40 giây', note: 'Mục tiêu < 2 phút (dữ liệu mẫu)' },
      { label: 'Chuẩn hóa quy trình', value: '5 trạng thái', note: '100% phiếu thử nghiệm có Ticket ID' },
      { label: 'Kiểm thử hệ thống', value: '84 Test Case', note: '7/7 kịch bản E2E đạt sau khi sửa lỗi' },
    ],
    tags: ['Agile / Sprint', 'BRD · DFD · ERD', 'FastAPI · SQLite', 'RAG · Gemini 2.5 Flash', 'UAT'],
    background:
      'Tại Viettronimex Đà Nẵng (theo bối cảnh khảo sát của đề tài), hoạt động tiếp nhận và xử lý bảo hành chủ yếu qua tổng đài điện thoại và ghi chép Excel thủ công. Điều này dẫn đến quá tải hotline, dữ liệu phân tán, dễ sai lệch thông tin và khách hàng không thể chủ động theo dõi tiến độ xử lý.',
    objectives: [
      'Xây dựng cổng đăng ký và tra cứu bảo hành trực tuyến (Web), tự động cấp mã định danh duy nhất BH-MMYY-NNNN.',
      'Phát triển hệ thống quản lý tập trung cho 4 vai trò (Khách hàng, CSKH, Kỹ thuật viên, Admin/Trưởng phòng) theo 5 trạng thái chuẩn.',
      'Tích hợp Chatbot AI RAG chỉ tư vấn chính sách bảo hành đã phê duyệt, giữ quyền quyết định duyệt/từ chối cho con người.',
      'Hoàn thiện tài liệu phân tích – thiết kế, kiểm thử chức năng, E2E và UAT trong phạm vi MVP 9 tuần.',
    ],
    challenges: [
      'Thời gian triển khai ngắn (9 tuần) với nhóm chỉ gồm 2 thành viên kiêm nhiệm nhiều vai trò (PM, BA, Dev, QA).',
      'Kiểm soát rủi ro AI Chatbot trả lời sai chính sách (hallucination) hoặc vượt thẩm quyền quyết định bảo hành.',
      'Duy trì song song kênh tổng đài truyền thống cho nhóm khách hàng lớn tuổi chưa quen thao tác trực tuyến.',
      'Đảm bảo phân quyền truy cập (RBAC) và bảo vệ dữ liệu cá nhân theo tham chiếu Nghị định 13/2023/NĐ-CP.',
    ],
    myRolePlaceholder: 'Nhóm trưởng · Quản lý dự án (PM) kiêm Phân tích nghiệp vụ (BA)',
    myRoleNote:
      'Xây dựng kế hoạch triển khai và phân chia công việc theo Sprint; theo dõi tiến độ, kiểm soát phạm vi và rủi ro; lập Business Case và Project Charter; phân tích quy trình AS-IS/TO-BE, xác định yêu cầu chức năng/phi chức năng, xây dựng BRD (13 quy tắc nghiệp vụ) và Product Backlog ưu tiên MoSCoW; thiết kế bộ Wireframe UI/UX; phối hợp xây dựng DFD/BPMN/ERD, kiểm thử UAT và tổng hợp báo cáo.',
    targetUsers: [
      'Khách hàng mua thiết bị điện máy tại Viettronimex Đà Nẵng',
      'Nhân viên chăm sóc khách hàng (CSKH)',
      'Kỹ thuật viên bảo hành (KTV)',
      'Trưởng phòng bảo hành / Quản trị viên (Admin)',
    ],
    processSteps: [
      {
        phase: 'GĐ 1 – Khởi động (Tuần 1)',
        description: 'Xây dựng Business Case (so sánh 4 phương án PA0–PA3, chọn PA3), Project Charter và Stakeholder Register.',
      },
      {
        phase: 'GĐ 2 – Phân tích nghiệp vụ (Tuần 2–3)',
        description: 'Soạn thảo BRD (13 quy tắc nghiệp vụ), Product Backlog ưu tiên MoSCoW, sơ đồ AS-IS/TO-BE, BFD, DFD và từ điển dữ liệu.',
      },
      {
        phase: 'GĐ 3 – Thiết kế (Tuần 4)',
        description: 'Thiết kế ERD 12 bảng quan hệ, ma trận RBAC 4 vai trò, kiến trúc hệ thống và 7 màn hình Wireframe.',
      },
      {
        phase: 'GĐ 4 – Phát triển MVP & AI (Tuần 5–7)',
        description: 'Hiện thực cổng khách hàng, Admin/CSKH/KTV Portal, cảnh báo SLA 4 giờ làm việc, email tự động và Chatbot RAG.',
      },
      {
        phase: 'GĐ 5 – Kiểm thử & Bàn giao (Tuần 8–9)',
        description: 'Thực hiện 84 test case chức năng, 7 kịch bản E2E, kiểm thử Chatbot, UAT và hoàn thiện báo cáo nghiệm thu.',
      },
    ],
    tools: [
      { name: 'Notion', purpose: 'Quản lý Product Backlog, Kanban theo Sprint, biên bản họp và sổ rủi ro' },
      { name: 'Google Sheets & Drive', purpose: 'Lập biểu đồ Gantt, theo dõi ngân sách dự toán và lưu trữ tài liệu' },
      { name: 'Draw.io', purpose: 'Thiết kế BFD, DFD, ERD, kiến trúc hệ thống và Wireframe' },
      { name: 'FastAPI · SQLite · SQLAlchemy', purpose: 'Backend REST API, quản lý dữ liệu 12 bảng và phân quyền RBAC/JWT' },
      { name: 'TF-IDF / Cosine Similarity + Gemini 2.5 Flash', purpose: 'Bộ truy xuất RAG trên chính sách nội bộ kèm cơ chế Guardrails & Fallback' },
      { name: 'PyCharm · GitHub · Postman', purpose: 'Phát triển, quản lý mã nguồn và kiểm thử API' },
      { name: 'ChatGPT · Claude · Google Gemini', purpose: 'Công cụ AI hỗ trợ nghiên cứu, rà soát sơ đồ và biên tập tài liệu (có khai báo minh bạch)' },
    ],
    deliverables: [
      'Cổng khách hàng Self-service (/customer) đăng nhập SĐT/OTP, gửi phiếu kèm ảnh/video và theo dõi dòng thời gian xử lý.',
      'Cổng nội bộ (/staff, /manager) dành cho CSKH, Kỹ thuật viên và Admin với bộ lọc, tạo phiếu thay khách hotline và cảnh báo SLA 4 giờ.',
      'Chatbot AI tư vấn chính sách bảo hành theo cơ chế Rules-first, LLM-last kèm cảnh báo kết luận cuối cùng thuộc về nhân viên.',
      'Bộ hồ sơ quản trị & phân tích hệ thống (Project Charter, BRD, BPMN, BFD, DFD, ERD, RACI, Gantt, UAT).',
    ],
    results: [
      {
        heading: 'Thời gian tạo một phiếu bảo hành đạt khoảng 1 phút 40 giây',
        detail: 'Đạt mục tiêu đề ra (< 2 phút/yêu cầu) trong môi trường thử nghiệm với dữ liệu mẫu.',
        status: 'simulated',
      },
      {
        heading: '100% yêu cầu thử nghiệm có mã Ticket ID & trạng thái rõ ràng',
        detail: 'Định dạng BH-MMYY-NNNN xuyên suốt 5 trạng thái chính (kèm các trạng thái hỗ trợ: Chờ bổ sung, Từ chối, Đã hủy).',
        status: 'verified',
      },
      {
        heading: 'Kiểm thử chức năng, E2E (7/7) và UAT đều đạt yêu cầu',
        detail: 'Ở lần chạy E2E đầu đạt 5/7 (phát hiện lỗi retry email và tính SLA cả Chủ nhật); sau khi khắc phục đã đạt 7/7 kịch bản.',
        status: 'verified',
      },
      {
        heading: 'Chatbot AI đạt mức cơ bản cho các câu hỏi thường gặp',
        detail: 'Từ chối đúng câu hỏi ngoài phạm vi và gợi ý liên hệ CSKH; tuy nhiên tình huống phức tạp vẫn cần hoàn thiện thêm.',
        status: 'verified',
      },
      {
        heading: 'Mục tiêu giảm 40–50% cuộc gọi lặp lại',
        detail: 'Chưa đủ dữ liệu thực tế để xác nhận vì hệ thống mới thử nghiệm bằng dữ liệu mẫu; cần đo lại sau 3 tháng vận hành.',
        status: 'pending',
      },
    ],
    limitations: [
      'Cần hoàn thiện che số điện thoại khách hàng trên mọi màn hình của kỹ thuật viên.',
      'Một số chi tiết giao diện trên màn hình điện thoại nhỏ vẫn cần tối ưu thêm.',
      'Chức năng xuất báo cáo Excel cho Admin chưa hoàn thành trong phạm vi MVP.',
      'Chưa tích hợp trực tiếp với ERP/kho linh kiện nội bộ và kênh thông báo Zalo/SMS.',
    ],
    externalLinks: [
      {
        label: 'Video Demo trên YouTube',
        url: 'https://youtu.be/kSvNaoGv77w',
        note: 'Liên kết trích từ báo cáo gốc',
      },
      {
        label: 'Mã nguồn tham khảo (GitHub)',
        url: 'https://github.com/ltkly142-due/viettro.baohanh',
        note: 'Liên kết trích từ báo cáo gốc',
      },
    ],
    gallery: [
      {
        src: '/images/projects/vietcare/cskh-dashboard.webp',
        caption: 'Bảng quản lý bảo hành của nhân viên CSKH với thẻ thống kê, bộ lọc và quy tắc cảnh báo SLA 4 giờ.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/admin-overview.webp',
        caption: 'Màn hình tổng quan bảo hành của Admin theo dõi tiến độ toàn bộ phiếu và khối lượng việc từng KTV.',
        category: 'Admin',
      },
      {
        src: '/images/projects/vietcare/customer-products.webp',
        caption: 'Cổng khách hàng hiển thị danh sách sản phẩm đã mua, trạng thái bảo hành và nút thao tác nhanh.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/ai-chatbot-policy.webp',
        caption: 'Chatbot AI RAG trả lời chính sách bảo hành kèm cảnh báo quyền quyết định cuối cùng thuộc về nhân viên.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/chatbot-ticket-status.webp',
        caption: 'Chatbot nhận diện phiếu bảo hành đang mở và điều hướng người dùng xem chi tiết yêu cầu.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/ticket-tracking.webp',
        caption: 'Dòng thời gian theo dõi tiến độ từng bước xử lý của phiếu BH-1126-0005.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/technician-portal.webp',
        caption: 'Cổng công việc của kỹ thuật viên hiển thị ca mới chờ xác nhận với nút nhận việc / từ chối.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/warranty-form.webp',
        caption: 'Biểu mẫu đăng ký bảo hành tận nơi tự điền thông tin thiết bị, số serial và hỗ trợ đính kèm ảnh/video.',
        category: 'UI',
      },
      {
        src: '/images/projects/vietcare/system-architecture.webp',
        caption: 'Sơ đồ kiến trúc tổng thể hệ thống phân lớp (Web Frontend – Cloudflare – FastAPI – SQLite – RAG – SLA).',
        category: 'Diagram',
      },
      {
        src: '/images/projects/vietcare/to-be-flowchart.webp',
        caption: 'Sơ đồ quy trình nghiệp vụ sau cải tiến (TO-BE Swimlane 4 làn).',
        category: 'Diagram',
      },
      {
        src: '/images/projects/vietcare/erd-database.webp',
        caption: 'Sơ đồ thực thể – mối quan hệ (ERD) gồm 12 bảng dữ liệu.',
        category: 'Diagram',
      },
      {
        src: '/images/projects/vietcare/gantt-roadmap.webp',
        caption: 'Biểu đồ Gantt triển khai dự án trong 9 tuần với các cột mốc M1–M7.',
        category: 'Diagram',
      },
    ],
    sourceFileNote: 'Nguồn dữ liệu: QUẢN TRỊ DỰ ÁN THƯƠNG MẠI ĐIỆN TỬ.docx (Nhóm 5 – 49K22.3).',
  },
  {
    id: 'skinfood-haravan',
    index: '02',
    slug: 'skinfood-haravan',
    title: 'Logistics Điện tử – Thế Giới SkinFood trên Haravan',
    shortTitle: 'Thế Giới SkinFood · Haravan',
    subtitle: 'Mô hình hóa hậu cần đầu ra, quản lý đa kho, lô – hạn sử dụng và phân tích dữ liệu mô phỏng bằng Tableau',
    course: 'Logistics điện tử',
    courseCode: 'ELC3001_49K22.3',
    period: '09/2026 – 11/2026',
    teamInfo: 'Dự án nhóm 04 thành viên (Nhóm 8 – GVHD: TS. Lê Diên Tuấn, ThS. Châu Thị Dạ Hương, Anh Hà Ngọc Chung)',
    domainTag: 'E-Logistics · Haravan · Tableau',
    coverImage: '/images/projects/skinfood/tableau-dashboard.webp',
    coverAlt: 'Tableau Sales Dashboard phân tích bộ dữ liệu bán hàng mô phỏng của Thế Giới SkinFood',
    summary:
      'Dự án thực hành vận hành hậu cần đầu ra (Outbound E-Logistics) cho ngành mỹ phẩm trên nền tảng Haravan: thiết lập 43 sản phẩm, cấu hình 2 kho tại Đà Nẵng, quản lý lô – hạn sử dụng theo FIFO/FEFO, liên kết vận chuyển GHN, mô phỏng đơn hàng #DH10002 và trực quan hóa dữ liệu mô phỏng bằng Tableau.',
    highlightMetrics: [
      { label: 'Danh mục thực hành', value: '43 sản phẩm', note: 'Mỹ phẩm, chăm sóc da & trang điểm' },
      { label: 'Mô hình đa kho', value: '02 kho hàng', note: 'Kho TT – Hải Châu & CN – An Hải' },
      { label: 'Bộ dữ liệu mô phỏng', value: '1.800 đơn', note: 'Dashboard Tableau (giả lập học tập)' },
    ],
    tags: ['Haravan', 'GHN Integration', 'Batch & Expiry', 'Order Fulfillment', 'Tableau'],
    background:
      'Ngành mỹ phẩm có đặc thù số lượng SKU lớn (dung tích, màu sắc, phiên bản) và đòi hỏi kiểm soát chặt chẽ số lô – hạn sử dụng để hạn chế hàng cận date hoặc giao nhầm. Báo cáo mô phỏng quy trình e-logistics cho Thế Giới SkinFood nhằm đưa lý thuyết Order Fulfillment vào thực hành trực tiếp trên hệ thống quản lý bán hàng.',
    objectives: [
      'Thiết lập cửa hàng trực tuyến, danh mục sản phẩm, dữ liệu khách hàng (phân nhóm Premium & Thân thiết) và nhà cung cấp trên Haravan.',
      'Mô hình hóa hệ thống 2 kho (Kho TT – Hải Châu, Kho CN – An Hải) kèm sơ đồ mặt bằng 2D và luồng điều chuyển hàng nội bộ.',
      'Quản lý tồn kho theo lô – hạn sử dụng và áp dụng quy trình bổ sung hàng khi tồn kho dưới ngưỡng 50 đơn vị.',
      'Liên kết đơn vị vận chuyển GHN, thiết lập biểu phí theo khu vực và chạy thử trọn luồng xử lý đơn hàng mô phỏng.',
    ],
    challenges: [
      'Đảm bảo tính chính xác tồn kho khi đồng bộ giữa hai kho và các đơn hàng điều chuyển qua kho trung gian.',
      'Xây dựng quy trình kiểm tra hạn sử dụng cho mỹ phẩm (FIFO/FEFO) để tránh xuất nhầm hàng cận date.',
      'Thiết lập SLA rõ ràng cho từng khâu: xác nhận đơn, đóng gói, bàn giao GHN, kiểm tra hàng hoàn và hoàn tiền.',
      'Làm sạch và chuẩn hóa bộ dữ liệu bán hàng mô phỏng trước khi đưa lên Tableau phân tích.',
    ],
    myRolePlaceholder: 'Nhóm trưởng · Điều hành nhóm',
    myRoleNote:
      'Điều phối và phân công nhiệm vụ cho nhóm 4 thành viên; tham gia triển khai gian hàng mô phỏng trên Haravan (đăng tải thông tin sản phẩm, hình ảnh, mô tả, quản lý tồn kho, xử lý đơn hàng và mô phỏng quy trình giao nhận, đối chiếu trạng thái đơn); phân tích dữ liệu bán hàng trên Excel/Google Sheets, xác định nhóm sản phẩm doanh thu nổi bật, tổng hợp báo cáo và đề xuất hướng cải thiện vận hành.',
    targetUsers: [
      'Khách hàng mua mỹ phẩm trực tuyến và tại cửa hàng',
      'Bộ phận bán hàng / CSKH tiếp nhận đơn & xử lý đổi trả',
      'Nhân viên kho tại Hải Châu và An Hải',
      'Đơn vị vận chuyển Giao Hàng Nhanh (GHN)',
    ],
    processSteps: [
      {
        phase: 'Bước 1 – Thiết kế kho & SLA',
        description: 'Vẽ sơ đồ kho 2D gồm 4 khu kệ A–D, khu cách ly hàng lỗi/đổi trả; xây dựng bảng SLA cho xác nhận đơn (30p), soạn gói (1h), GHN lấy hàng (1–2h) và hoàn hàng.',
      },
      {
        phase: 'Bước 2 – Thiết lập dữ liệu nền trên Haravan',
        description: 'Tạo 43 sản phẩm, nhập dữ liệu khách hàng từ Excel, phân nhóm khách hàng, tạo nhà cung cấp và thực hành quy trình mua – nhập hàng – thanh toán công nợ.',
      },
      {
        phase: 'Bước 3 – Quản lý tồn kho nâng cao',
        description: 'Cấu hình 2 kho hàng, gắn mã lô – hạn sử dụng (LO-CAR-001...), lọc hàng sắp hết hạn và thực hiện phiếu điều chuyển từ kho TT sang kho An Hải.',
      },
      {
        phase: 'Bước 4 – Tích hợp GHN & Xử lý đơn #DH10002',
        description: 'Kết nối nhà vận chuyển GHN, thiết lập phí ship theo vùng/giá trị đơn, đặt hàng trên storefront và cập nhật trạng thái đến khi giao thành công.',
      },
      {
        phase: 'Bước 5 – Báo cáo Tableau',
        description: 'Xuất dữ liệu mô phỏng (01/2025–10/2026) dưới dạng Excel, làm sạch và xây dựng dashboard theo dõi doanh số, trạng thái giao hàng, top SKU và khu vực.',
      },
    ],
    tools: [
      { name: 'Haravan', purpose: 'Quản lý sản phẩm, khách hàng, nhà cung cấp, đa kho, lô – HSD và đơn hàng' },
      { name: 'Giao Hàng Nhanh (GHN)', purpose: 'Liên kết kho lấy hàng, tạo vận đơn và cấu hình phí vận chuyển theo khu vực' },
      { name: 'Microsoft Excel', purpose: 'Tập hợp dữ liệu khách hàng để import vào Haravan và chuẩn hóa dữ liệu báo cáo' },
      { name: 'Tableau', purpose: 'Trực quan hóa bộ dữ liệu bán hàng mô phỏng với bộ lọc tương tác' },
      { name: 'Canva', purpose: 'Thiết kế sơ đồ quy trình thực hiện đơn hàng (được dẫn liên kết trong báo cáo)' },
    ],
    deliverables: [
      'Cửa hàng Haravan hoàn chỉnh với 43 sản phẩm mỹ phẩm, trang chi tiết, giỏ hàng và thanh toán.',
      'Mô hình quản lý 2 kho (Kho TT – Hải Châu, Kho CN – An Hải) kèm sơ đồ mặt bằng 2D và luồng FEFO.',
      'Hồ sơ thực hành nghiệp vụ mua hàng, nhập kho, điều chuyển và báo cáo lô – hạn sử dụng.',
      'Luồng thực hành xử lý đơn hàng giả định #DH10002 đồng bộ vận chuyển GHN.',
      'Bảng SLA chi tiết và quy trình giao hàng thành công / đổi hàng / hoàn hàng – hoàn tiền.',
      'Dashboard phân tích dữ liệu bán hàng mô phỏng trên Tableau.',
    ],
    results: [
      {
        heading: 'Hoàn thành mô hình vận hành e-logistics đầu cuối trên Haravan',
        detail: 'Thực hành đủ chuỗi nghiệp vụ: tạo sản phẩm, quản lý nhà cung cấp, nhập kho, lô – HSD, điều chuyển, tạo đơn giao GHN và cập nhật giao thành công.',
        status: 'verified',
      },
      {
        heading: 'Số liệu từ Tableau Dashboard (DỮ LIỆU MÔ PHỎNG)',
        detail: 'Bộ dữ liệu giả lập 01/2025–10/2026 ghi nhận 1.800 đơn hàng, doanh số 754,3 triệu VNĐ, doanh thu thuần đơn thành công 621,3 triệu VNĐ, tỷ lệ giao thành công 88,7% (1.596 đơn), hủy 5,3%, giao thất bại 2,7%, hoàn trả 2,6%. Đây KHÔNG phải số liệu doanh thu thực tế của doanh nghiệp.',
        status: 'simulated',
      },
      {
        heading: 'Đề xuất cải tiến vận hành & CRM dựa trên phân tích',
        detail: 'Tập trung combo nhóm chủ lực (tinh chất dưỡng 18,3%, kem chống nắng 17,6%), xác nhận đơn qua Zalo/SMS và phân nhóm khách hàng bằng Haravan CRM.',
        status: 'planned',
      },
    ],
    limitations: [
      'Toàn bộ đơn hàng (#DH10002) và bộ dữ liệu 1.800 đơn trên Tableau là dữ liệu mô phỏng phục vụ học tập.',
      'Các hoạt động vật lý như kiểm đếm, nhặt hàng, bọc chống sốc và giao hàng thực tế nằm ngoài phạm vi phần mềm.',
      'Trong bản PDF gốc có một lỗi chú thích nhỏ tại Hình 49 (ghi nhầm tên "Hasaki" thay vì Thế Giới SkinFood dù chân trang website thể hiện đúng Thế Giới SkinFood).',
    ],
    gallery: [
      {
        src: '/images/projects/skinfood/tableau-dashboard.webp',
        caption: 'Dashboard phân tích trên Tableau (sử dụng bộ dữ liệu bán hàng mô phỏng giai đoạn 01/2025–10/2026).',
        category: 'Analytics',
      },
      {
        src: '/images/projects/skinfood/warehouse-layout.webp',
        caption: 'Sơ đồ mặt bằng kho 2D phân chia Kệ A–D, khu kiểm tra, soạn hàng FEFO, đóng gói và khu cách ly.',
        category: 'Diagram',
      },
      {
        src: '/images/projects/skinfood/fulfillment-process.webp',
        caption: 'Sơ đồ quy trình thực hiện đơn hàng và các luồng đổi/trả hàng.',
        category: 'Diagram',
      },
      {
        src: '/images/projects/skinfood/two-warehouses.webp',
        caption: 'Cấu hình 2 kho hàng (Kho TT – Hải Châu và Kho CN – An Hải) trên nền tảng Haravan.',
        category: 'Admin',
      },
      {
        src: '/images/projects/skinfood/batch-expiry-report.webp',
        caption: 'Báo cáo quản lý sản phẩm theo lô và hạn sử dụng trên Haravan.',
        category: 'Admin',
      },
      {
        src: '/images/projects/skinfood/order-dh10002.webp',
        caption: 'Giao diện xử lý đơn hàng mô phỏng #DH10002 trên Haravan (đã làm mờ email & số điện thoại thử nghiệm).',
        category: 'Admin',
      },
      {
        src: '/images/projects/skinfood/storefront-preview.webp',
        caption: 'Giao diện gian hàng Thế Giới SkinFood xây dựng trên Haravan.',
        category: 'UI',
      },
      {
        src: '/images/projects/skinfood/delivery-completed.webp',
        caption: 'Minh họa bước hoàn tất giao và nhận hàng trong quy trình thực hành.',
        category: 'UI',
      },
    ],
    sourceFileNote: 'Nguồn dữ liệu: LOGISTICS ĐIỆN TỬ.pdf (Nhóm 8 – 49K22.3, ngày 14/11/2026).',
  },
  {
    id: 'tuc-tac-tea',
    index: '03',
    slug: 'tuc-tac-tea',
    title: 'Phân tích & Thiết kế Website – Túc Tắc Tea',
    shortTitle: 'Túc Tắc Tea Website',
    subtitle: 'Xây dựng website thương hiệu trà sữa take-away, chuẩn hóa UX/UI và kế hoạch truyền thông đa kênh',
    course: 'Phân tích và Thiết kế Web',
    courseCode: 'ELC3018_49K22.3',
    period: '27/01/2026 – 23/04/2026',
    teamInfo: 'Dự án nhóm 05 thành viên (Nhóm I – GVHD: TS. Trương Hồng Tuấn)',
    domainTag: 'WordPress · WooCommerce · UX',
    coverImage: '/images/projects/tuctactea/products-category.webp',
    coverAlt: 'Trang danh mục sản phẩm Trà sữa, Trà trái cây, Topping và Merchandise của Túc Tắc Tea',
    summary:
      'Phân tích hiện trạng website gốc của Túc Tắc Tea, xác định chân dung khách hàng mục tiêu & Customer Journey Map, sau đó thiết kế và triển khai website thương hiệu trên WordPress (Flatsome, WooCommerce, UX Blocks/Elementor) với đầy đủ danh mục, tùy chọn độ đá/độ ngọt, giỏ hàng, thanh toán và kế hoạch truyền thông số.',
    highlightMetrics: [
      { label: 'Google Lighthouse (Desktop)', value: '90 / 96', note: 'Performance 90 · Best Practices 96' },
      { label: 'Accessibility / SEO', value: '89 / 77', note: 'FCP & LCP: 0,7s (ảnh chụp Hình C.39)' },
      { label: 'Chi phí domain & hosting', value: '227.580 đ', note: 'Domain .site (1 năm) + Hosting (3 tháng)' },
    ],
    tags: ['WordPress', 'WooCommerce', 'Flatsome', 'UX Blocks', 'Google Lighthouse', 'Mailchimp'],
    background:
      'Website cũ của Túc Tắc Tea (thương hiệu trà sữa mang đi thuộc Công ty TMDV Thanh Sinh) chủ yếu đóng vai trò giới thiệu thương hiệu và nhận đơn đăng ký nhượng quyền, chưa hỗ trợ mua hàng trực tuyến (thiếu giỏ hàng, thanh toán, mô tả chi tiết và tùy chọn đồ uống). Nhóm phân tích và thiết kế lại website theo định hướng thương mại điện tử cho hai nhóm khách hàng chính: học sinh – sinh viên và nhân viên văn phòng.',
    objectives: [
      'Đánh giá hiện trạng ngành F&B, website gốc của thương hiệu và xây dựng Persona + Customer Journey Map.',
      'Thiết kế cấu trúc phân cấp, điều hướng (Navigation bar, Submenu, Breadcrumbs, Hamburger menu) và wireframe cho 10 trang.',
      'Triển khai website thực tế (tên miền thực hành tuctactea.site) tối ưu hiển thị trên cả Desktop và Mobile.',
      'Kiểm tra hiệu suất bằng Google Lighthouse, xây dựng kế hoạch bảo trì và kế hoạch truyền thông đa kênh (SEO/SEM, Facebook, TikTok, Email).',
    ],
    challenges: [
      'Tối ưu dung lượng hình ảnh sản phẩm đồ uống (WebP) để giữ chất lượng sắc nét nhưng vẫn đảm bảo tốc độ tải.',
      'Cải thiện điểm SEO (77) và Speed Index (4,7s) khi sử dụng nhiều thành phần đồ họa trên WordPress.',
      'Đảm bảo tính nhất quán trải nghiệm giữa Desktop và Mobile cho các thao tác chọn độ đá, độ ngọt, giỏ hàng và thanh toán.',
      'Thiết kế trải nghiệm phù hợp với khách hàng trẻ nhưng vẫn gọn gàng, rõ ràng thông tin cửa hàng và nhượng quyền.',
    ],
    myRolePlaceholder: 'Nhóm trưởng · Điều hành dự án & Thiết kế/Xây dựng Web',
    myRoleNote:
      'Phân công công việc, quản lý dự án; tìm hiểu, liên hệ mua domain, hosting và triển khai website trên WordPress; phân tích yêu cầu, vẽ cấu trúc web, DFD và wireframe; tạo và cập nhật sản phẩm; trực tiếp xây dựng các thành phần giao diện (Loading, Footer, Danh mục sản phẩm, Chi tiết sản phẩm, Đăng ký, Đăng nhập); thực hiện SEO cơ bản, biên tập và chuẩn hóa báo cáo, slide thuyết trình.',
    targetUsers: [
      'Học sinh, sinh viên (15–24 tuổi) ưu tiên giá tầm trung, tiện lợi và dễ đặt online',
      'Nhân viên văn phòng (22–40 tuổi) đặt theo nhóm, quan tâm tốc độ phục vụ & hương vị ổn định',
      'Đối tác quan tâm nhượng quyền thương hiệu Túc Tắc Tea',
    ],
    processSteps: [
      {
        phase: 'Phần A – Nghiên cứu & Định hướng',
        description: 'Phân tích doanh nghiệp, thị trường F&B 2025, đánh giá website cũ, lập 6 bảng đặc điểm khách hàng, Persona và 2 Customer Journey Map.',
      },
      {
        phase: 'Phần B – Kiến trúc & Hệ thống thiết kế',
        description: 'Chọn cấu trúc phân cấp, đặc tả nội dung 10 trang, hệ thống điều hướng, typography sans-serif và bảng màu nhận diện (#c05530, #222e50, #8db4d6, #efe0bc, #ffffff).',
      },
      {
        phase: 'Phần C.1 – Thiết kế & Triển khai WordPress',
        description: 'Dựng wireframe và hiện thực website trên WordPress với Flatsome, WooCommerce, UX Blocks, Elementor, Product Addons; tối ưu ảnh WebP và responsive mobile.',
      },
      {
        phase: 'Phần C.2 – Kiểm thử & Xuất bản',
        description: 'Mua tên miền tuctactea.site + WordPress Hosting (tổng 227.580 đ gồm VAT), đo Google Lighthouse, kiểm tra ngữ nghĩa và lập kế hoạch bảo trì tuần/tháng/năm.',
      },
      {
        phase: 'Phần C.3 – Kế hoạch truyền thông số',
        description: 'Lập kế hoạch SEO/PPC, demo Facebook Ads & TikTok CTA, Email Marketing (Mailchimp) và chu kỳ sự kiện 1 năm theo mô hình AIDA.',
      },
    ],
    tools: [
      { name: 'WordPress', purpose: 'Hệ quản trị nội dung (CMS), permalink thân thiện SEO và thư viện media WebP' },
      { name: 'WooCommerce & Product Addons', purpose: 'Xác minh trên ảnh trang quản trị (Hình C.42) — sản phẩm, tùy chọn độ đá/độ ngọt, giỏ hàng, thanh toán' },
      { name: 'Flatsome & UX Blocks', purpose: 'Xác minh trên ảnh trang quản trị (Hình C.42) — giao diện và khối nội dung trang web' },
      { name: 'Elementor', purpose: 'Xác minh trên ảnh trang quản trị (Hình C.42) — thiết kế bài viết/trang nội dung' },
      { name: 'WPForms · WP Mail SMTP · YayCurrency', purpose: 'Xác minh trên thanh công cụ quản trị (Hình C.42) — biểu mẫu, gửi email thông báo' },
      { name: 'Google Lighthouse · GA4 · Search Console', purpose: 'Đo lường hiệu năng website, SEO và phân tích hành vi truy cập' },
      { name: 'Mailchimp · SEMrush · Facebook Insights', purpose: 'Lập kế hoạch Email Marketing, nghiên cứu từ khóa/đối thủ và phân tích tệp người theo dõi' },
    ],
    deliverables: [
      'Website thương hiệu trên WordPress gồm 10 trang (Trang chủ, Sản phẩm, Về Túc Tắc, Túc Tắc News, Cửa hàng, Nhượng quyền, Chi tiết sản phẩm, Giỏ hàng, Thanh toán, Đăng nhập/Tài khoản) kèm bản responsive Mobile.',
      'Chức năng chọn độ đá/độ ngọt, giỏ hàng tự tính tạm tính/mã giảm giá, thanh toán (VietQR MB Bank / COD), tìm kiếm, blog và widget chat 24/7.',
      'Bộ báo cáo kiểm thử Google Lighthouse, kiểm tra tín hiệu điều hướng/ngữ cảnh và kế hoạch bảo trì định kỳ.',
      'Kế hoạch truyền thông đa kênh (SEO/SEM, Facebook, TikTok, Email Marketing, One-year event cycle AIDA).',
    ],
    results: [
      {
        heading: 'Triển khai website thực tế với chi phí tiết kiệm (227.580 VNĐ)',
        detail: 'Gồm tên miền .site 1 năm (28.000 đ chưa VAT) và gói WordPress Hosting 3 tháng (179.400 đ chưa VAT), có hóa đơn thực tế trong báo cáo.',
        status: 'verified',
      },
      {
        heading: 'Kết quả đo Google Lighthouse (Desktop)',
        detail: 'Performance 90 · Accessibility 89 · Best Practices 96 · SEO 77; First Contentful Paint 0,7s, Largest Contentful Paint 0,7s, CLS 0,011, TBT 10ms, Speed Index 4,7s.',
        status: 'verified',
      },
      {
        heading: 'Các chỉ tiêu truyền thông & tăng trưởng trong báo cáo',
        detail: 'Ví dụ: 5.000 lượt truy cập/tháng, 10 yêu cầu nhượng quyền/tháng, CR 3–4%... Đây là các MỤC TIÊU KẾ HOẠCH cho 3–12 tháng sau triển khai, không phải kết quả thực tế đã đạt được.',
        status: 'planned',
      },
    ],
    limitations: [
      'Điểm SEO (77) và Speed Index (4,7s) còn dư địa cải thiện (tối ưu thẻ meta, alt text, loại bỏ CSS/JS dư thừa).',
      'Một số phân tích trong báo cáo lưu ý website gốc của thương hiệu chưa có tài khoản người dùng & quản lý đơn hàng online — phần này được trình bày như định hướng mở rộng.',
      'Tên miền thực hành tuctactea.site chỉ là domain thử nghiệm học phần có thời hạn 1 năm nên portfolio không gắn liên kết trực tiếp để tránh link hỏng.',
    ],
    gallery: [
      {
        src: '/images/projects/tuctactea/homepage-hero.webp',
        caption: 'Thiết kế trang chủ Túc Tắc Tea với banner sản phẩm, khu vực thông điệp và Top 5 Bestseller.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/homepage-stores.webp',
        caption: 'Banner đếm ngược khuyến mãi, khu vực hệ thống cửa hàng và footer thông tin doanh nghiệp.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/products-category.webp',
        caption: 'Trang danh mục phân tách rõ Trà sữa, Trà trái cây, Topping và Merchandise.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/product-detail.webp',
        caption: 'Trang chi tiết sản phẩm Trà Vải Lài với tùy chọn độ đá, độ ngọt, thêm giỏ hàng và sản phẩm liên quan.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/cart-page.webp',
        caption: 'Trang giỏ hàng hiển thị biến thể độ đá/độ ngọt, mã giảm giá và tính tổng cộng tự động.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/checkout-page.webp',
        caption: 'Trang thanh toán với thông tin giao hàng, phí vận chuyển và tùy chọn VietQR MB Bank / COD.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/mobile-bestseller.webp',
        caption: 'Ảnh chụp giao diện responsive trên điện thoại di động.',
        category: 'UI',
      },
      {
        src: '/images/projects/tuctactea/wordpress-admin.webp',
        caption: 'Trang quản trị WordPress xác minh thực tế các công cụ: Flatsome, WooCommerce, Elementor, UX Blocks, Product Addons.',
        category: 'Admin',
      },
      {
        src: '/images/projects/tuctactea/lighthouse-score.webp',
        caption: 'Kết quả kiểm tra Google Lighthouse Desktop (Performance 90, Accessibility 89, Best Practices 96, SEO 77).',
        category: 'Analytics',
      },
    ],
    sourceFileNote: 'Nguồn dữ liệu: PHÂN TÍCH VÀ THIẾT KẾ WEB - TÚC TẮC TEA.pdf (Nhóm I – 49K22.3, tháng 04/2026).',
  },
];


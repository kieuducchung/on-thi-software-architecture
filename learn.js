/* SE403 – Học tự luận từ đầu: đi từng câu, một khuôn dùng cho mọi đề, ví dụ xuyên suốt là đề ShopSmartS */
'use strict';
(() => {
const {$, $$, LS, esc, ic, rerender} = window.SE, {taskBody} = window.EX, ESSAYS = window.ESSAYS;
const by = id => ESSAYS.find(e => e.id === id);

/* ---------- bài mẫu ShopSmartS, làm đủ mọi câu ---------- */
const P7 = by('P7');
const SHOP = {...P7, alloc: {...P7.alloc, links: P7.alloc.links.map(l => l[3] === 'api' && !l[2] ? [l[0], l[1], 'API', 'api'] : l)},
  fr: [
    ['FR1. The system shall let customers register and log in.', 'Cho khách đăng ký, đăng nhập.'],
    ['FR2. The system shall let customers browse and search products.', 'Cho khách xem, tìm sản phẩm.'],
    ['FR3. The system shall let customers add products to the cart and place orders.', 'Cho khách thêm vào giỏ, đặt hàng.'],
    ['FR4. The system shall let customers pay online.', 'Cho khách thanh toán trực tuyến.'],
    ['FR5. The system shall update the stock after an order is placed.', 'Cập nhật tồn kho sau khi đặt hàng.'],
    ['FR6. The system shall send order confirmation and delivery notifications.', 'Gửi xác nhận đơn và thông báo giao hàng.']],
  drv: [
    ['Availability', 'must operate 24 hours a day, 7 days a week', 'If one server fails, customers must still be able to order.', 'Một server hỏng thì khách vẫn đặt hàng được.'],
    ['Performance', 'support a large number of concurrent users', 'The system must stay fast when many users come at the same time.', 'Nhiều người vào cùng lúc vẫn phải nhanh.'],
    ['Modifiability', 'allow new payment methods and delivery services to be added', 'A new payment method must not change the other modules.', 'Thêm cách thanh toán mới mà không đụng module khác.'],
    ['Security', 'protect customer and order data', 'Only authorized users can see customer data.', 'Chỉ người có quyền mới xem được dữ liệu khách.']],
  qa: [
    {attr: 'Availability', e: ['Hardware failure', 'One application server crashes', 'Normal operation', 'Application servers', 'The load balancer sends all requests to the other server', 'Within 30 seconds'], v: ['Lỗi phần cứng', 'Một server ứng dụng bị sập', 'Vận hành bình thường', 'Các server ứng dụng', 'Load balancer chuyển hết yêu cầu sang server còn lại', 'Trong 30 giây']},
    {attr: 'Performance', e: ['3,000 customers', 'Send requests at the same time', 'Peak load', 'Application servers', 'All requests are processed', 'Within 3 seconds'], v: ['3.000 khách', 'Gửi yêu cầu cùng lúc', 'Giờ cao điểm', 'Các server ứng dụng', 'Xử lý hết yêu cầu', 'Trong 3 giây']},
    {attr: 'Modifiability', e: ['Developer', 'Adds a new payment method', 'Design time', 'Payment module', 'Only the Payment module is changed', 'Within 2 days'], v: ['Lập trình viên', 'Thêm cách thanh toán mới', 'Lúc thiết kế', 'Module Payment', 'Chỉ sửa module Payment', 'Trong 2 ngày']}],
  module: {title: 'Module View – ShopSmartS', layers: [
    {name: '1. Presentation', mods: [{n: 'Web UI'}, {n: 'Mobile App UI'}]},
    {name: '2. Business', mods: [{n: 'Account', r: ['Register, log in']}, {n: 'Product', r: ['Browse, search']}, {n: 'Order', r: ['Cart, place order']}, {n: 'Payment', r: ['Pay online'], ext: 1}, {n: 'Delivery', r: ['Request, status'], ext: 1}, {n: 'Notification', r: ['Email, SMS']}]},
    {name: '3. Data', mods: [{n: 'Customer Data'}, {n: 'Product Data'}, {n: 'Order Data'}]}]},
  modEx: [
    ['M', 'Each module has one responsibility. A new payment method only changes the Payment module, so the system is easy to modify.', 'Mỗi module làm một việc. Thêm cách thanh toán mới chỉ sửa module Payment, nên hệ thống dễ sửa.'],
    ['R', 'The Web UI and the Mobile App UI reuse the same Business modules (reusability).', 'Web và app dùng chung các module nghiệp vụ (tái sử dụng).']],
  allocEx: [
    ['P', 'Performance: the load balancer shares requests between 2 application servers.', 'Load balancer chia yêu cầu cho 2 server ứng dụng.'],
    ['A', 'Availability: if one server fails, the other one takes over. The replica keeps a copy of the data.', 'Một server hỏng thì server kia thay. Database bản sao giữ dữ liệu.'],
    ['S', 'Security: clients use HTTPS and cannot access the database directly.', 'Máy khách dùng HTTPS và không vào thẳng database được.']],
  context: {system: 'ShopSmartS', entities: [
    {n: 'Customer', kind: 'person', in: ['order, payment info'], out: ['products, order status']},
    {n: 'Payment Gateway', kind: 'system', in: ['payment result'], out: ['payment request']},
    {n: 'Inventory Database', kind: 'system', in: ['stock quantity'], out: ['stock update']},
    {n: 'Delivery Service', kind: 'system', in: ['delivery status'], out: ['delivery request']},
    {n: 'Email / SMS Service', kind: 'system', out: ['notification']}]},
  cc: {title: 'C&C View – ShopSmartS', nodes: [
    {id: 'web', x: 85, y: 230, w: 140, kind: 'client', n: 'Web browser', sw: ['Customers']},
    {id: 'mob', x: 85, y: 390, w: 140, kind: 'client', n: 'Mobile app', sw: ['Customers']},
    {id: 'gw', x: 325, y: 310, w: 150, kind: 'comp', n: 'API Gateway', sw: ['Login, routing']},
    {id: 'pay', x: 590, y: 70, w: 190, kind: 'comp', n: 'Payment Service', sw: ['Pay online']},
    {id: 'pro', x: 590, y: 230, w: 190, kind: 'comp', n: 'Product Service', sw: ['Browse, search']},
    {id: 'ord', x: 590, y: 390, w: 190, kind: 'comp', n: 'Order Service', sw: ['Cart, orders']},
    {id: 'not', x: 590, y: 550, w: 190, kind: 'comp', n: 'Notification Service', sw: ['Email, SMS']},
    {id: 'db', x: 815, y: 270, w: 150, kind: 'db', n: 'Shop database', sw: ['Products, orders']},
    {id: 'pg', x: 1000, y: 70, w: 150, kind: 'ext', n: 'Payment Gateway', sw: ['Payments']},
    {id: 'del', x: 1000, y: 430, w: 150, kind: 'ext', n: 'Delivery Service', sw: ['Delivery']},
    {id: 'msg', x: 1000, y: 550, w: 150, kind: 'ext', n: 'Email / SMS Service', sw: ['Messages']}], groups: [],
    links: [['web', 'gw', 'HTTPS'], ['mob', 'gw', 'HTTPS'], ['gw', 'pay', 'REST'], ['gw', 'pro', 'REST'], ['gw', 'ord', 'REST'], ['pro', 'db', 'SQL'], ['ord', 'db', 'SQL'], ['ord', 'not', 'message', 'async'], ['pay', 'pg', 'API', 'api'], ['ord', 'del', 'API', 'api'], ['not', 'msg', 'API', 'api']]},
  ccEx: [['C', 'Clients call the API Gateway over HTTPS. Services use SQL to access the database and call external systems through APIs.', 'Client gọi API Gateway qua HTTPS. Các service dùng SQL vào database và gọi hệ thống ngoài qua API.']]
};

/* ---------- tô 4 màu trong đề ---------- */
const COL = [['who', 'Ai dùng', 'customers, students, staff, operator'], ['do', 'Làm gì (động từ)', 'register, search, pay, send'], ['ext', 'Hệ thống bên ngoài', 'external, existing, gateway, service'], ['qa', 'Yêu cầu chất lượng', '24/7, concurrent, protect, new… added']];
const HL = {
  who: ['customers to purchase', 'Customers can', 'Customers access'],
  do: ['register, log in, browse products, search products, add new products, add products to a shopping cart, and place orders', 'make online payments', 'checks product availability', 'updates the stock', 'sends order confirmation and delivery notifications', 'sends delivery requests', 'receives delivery status'],
  ext: ['external Payment Gateway', 'existing Inventory Database', 'external Email/SMS Service', 'external Delivery Service', '2 Web/Application Servers and 2 Database Servers', 'Web Browser or Mobile App'],
  qa: ['24 hours a day, 7 days a week (24/7)', 'high availability', 'protect customer and order data', 'large number of concurrent users', 'new payment methods and delivery services to be added without significantly changing existing functions', 'data replication for data safety and availability']};
const hl4 = s => { let h = esc(s); for (const c in HL) for (const p of HL[c]) h = h.replace(esc(p), `<mark class="c-${c}">${esc(p)}</mark>`); return h };

/* ---------- bài tập nhận biết từ: câu lấy từ các đề đã gửi ---------- */
const CAT = {fr: 'Chức năng (FR)', con: 'Ràng buộc (Constraint)', av: 'Availability', pe: 'Performance', mo: 'Modifiability', se: 'Security'};
const DRILL = [
  ['Customers can register, log in, browse products, search products.', 'fr', 'register, search', 'Khách đăng ký, đăng nhập, xem, tìm sản phẩm. Có động từ làm việc gì đó → chức năng.'],
  ['The system must operate 24 hours a day, 7 days a week.', 'av', '24 hours a day', 'Chạy 24/7, không được ngừng.'],
  ['The system should support a large number of concurrent users.', 'pe', 'concurrent users', 'Nhiều người dùng cùng lúc.'],
  ['SCRS must integrate with the existing SIS and Payment System.', 'con', 'existing', 'Bắt buộc nối với hệ thống có sẵn.'],
  ['The system should allow new payment methods to be added without significantly changing existing functions.', 'mo', 'new … added', 'Thêm cái mới mà không sửa nhiều.'],
  ['The system must protect customer and order data.', 'se', 'protect', 'Bảo vệ dữ liệu.'],
  ['The operator can set values for when alarms should be fired off.', 'fr', 'can set', 'Người vận hành đặt ngưỡng báo động → một chức năng.'],
  ['A registration request should receive a response within 3 seconds.', 'pe', 'within 3 seconds', 'Trả lời trong 3 giây → tốc độ.'],
  ['Only authenticated users can access the system.', 'se', 'Only authenticated', 'Chỉ người đã đăng nhập mới vào được.'],
  ['SCRS must be a web-based application.', 'con', 'must be a web-based', 'Bắt buộc là ứng dụng web.'],
  ['The hardware unit will use sensors from various vendors.', 'mo', 'various vendors', 'Nhiều hãng khác nhau → phải dễ thay, dễ thêm.'],
  ['The system must be available 24×7, except during scheduled maintenance.', 'av', 'available 24×7', 'Luôn sẵn sàng, trừ lúc bảo trì.'],
  ['The Training Office manages curricula and creates timetables.', 'fr', 'manages, creates', 'Phòng đào tạo quản lý, tạo lịch → chức năng.'],
  ['The university prefers ASP.NET Core and Microsoft SQL Server.', 'con', 'ASP.NET, SQL Server', 'Chỉ định công nghệ → ràng buộc kỹ thuật.'],
  ['It must serve thousands of users during sale campaigns.', 'pe', 'thousands of users', 'Hàng nghìn người trong đợt khuyến mãi → chịu tải.'],
  ['Students can only view their own registration information.', 'se', 'only … their own', 'Chỉ xem được thông tin của mình → bảo mật.']
];
const drill = {i: 0, ok: 0, pick: null};

/* ---------- tờ học thuộc ---------- */
const MEMO = [
  ['Functional requirement', [['The system shall let [customers] [search products].', 'Hệ thống phải cho [ai] [làm gì].']]],
  ['Constraints', [
    ['Technical: Must integrate with the existing [Payment Gateway].', 'Phải kết nối với [hệ thống có sẵn].'],
    ['Technical: Must run on [web browsers and a mobile app].', 'Phải chạy trên [web, app].'],
    ['Business: Must protect [customer] data as required by law.', 'Phải bảo vệ dữ liệu [khách] theo luật.'],
    ['Business: Must be finished on time and within the budget.', 'Phải xong đúng hạn, trong ngân sách.']]],
  ['Architectural drivers (vì sao quan trọng)', [
    ['Availability: If one server fails, users must still be able to [order].', 'Một server hỏng, người dùng vẫn [đặt hàng] được.'],
    ['Performance: The system must stay fast when many users come at the same time.', 'Nhiều người vào cùng lúc vẫn phải nhanh.'],
    ['Modifiability: A new [payment method] must not change the other modules.', 'Thêm [cái mới] không được đụng module khác.'],
    ['Security: Only authorized users can see [customer] data.', 'Chỉ người có quyền mới xem dữ liệu [khách].']]],
  ['Scenario Availability (6 dòng)', [
    ['Source: Hardware failure', 'Nguồn: lỗi phần cứng'], ['Stimulus: One application server crashes', 'Kích thích: một server bị sập'], ['Environment: Normal operation', 'Môi trường: chạy bình thường'],
    ['Artifact: Application servers', 'Chỗ bị tác động: các server'], ['Response: The load balancer sends all requests to the other server', 'Phản ứng: chuyển hết sang server kia'], ['Response measure: Within 30 seconds', 'Đo: trong 30 giây']]],
  ['Câu viết dưới Module view', [['Each module has one responsibility. A new [payment method] only changes the [Payment] module, so the system is easy to modify.', 'Mỗi module làm một việc. Thêm [cái mới] chỉ sửa module [đó], nên dễ sửa.']]],
  ['Câu viết dưới Allocation view', [
    ['Performance: the load balancer shares requests between 2 application servers.', 'Load balancer chia yêu cầu cho 2 server.'],
    ['Availability: if one server fails, the other one takes over.', 'Một server hỏng thì server kia thay.'],
    ['Security: clients use HTTPS and cannot access the database directly.', 'Máy khách dùng HTTPS, không vào thẳng database.']]]
];

/* ---------- mảnh giao diện ---------- */
const fill = s => esc(s).replace(/\[(.+?)\]/g, '<mark class="blank">$1</mark>');
const sec = (h, body, cls = '') => `<section class="block ${cls}"><h2 style="font-size:19px">${h}</h2><div style="margin-top:12px">${body}</div></section>`;
const list = (a, tag = 'ol') => `<${tag} class="lst">${a.map(x => `<li>${x}</li>`).join('')}</${tag}>`;
const ask = a => a.map(([en, v]) => `<div class="askq"><b>${esc(en)}</b><span class="mute">${esc(v)}</span></div>`).join('');
const tpl = a => `<div class="stack" style="gap:8px">${a.map(([en, v]) => `<div class="tplx"><b>${fill(en)}</b><span>${fill(v)}</span></div>`).join('')}</div><p class="small mute" style="margin-top:10px">Chữ tô vàng là chỗ thay theo đề. Phần còn lại chép y nguyên.</p>`;
const table = (head, rows) => `<div style="overflow-x:auto"><table class="t"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const demo = k => sec('Làm mẫu với đề ShopSmartS', taskBody(SHOP, {k}));
const tips = a => sec('Mẹo và lỗi dễ mất điểm', list(a, 'ul'));
const practise = (k, ids) => sec('Tự làm với đề khác', `<p class="mute" style="margin-bottom:10px">Viết hoặc vẽ ra giấy trước, rồi mở đáp án để so.</p>` + ids.map(id => { const e = by(id); return `
  <details class="more prac"><summary>${esc(e.title)}</summary><p class="desc" style="margin:10px 0">${esc(e.desc)}</p>${e.descv ? `<p class="small mute">${esc(e.descv)}</p>` : ''}
  <details class="more"><summary>Mở đáp án</summary><div style="margin-top:12px">${taskBody(e, {k})}</div></details></details>` }).join(''));

/* ---------- các bước ---------- */
const STEPS = [
['Đọc đề', () => sec('Tự luận là gì?', `<p>Đề cho <b>một đoạn tiếng Anh tả một phần mềm</b> (bán hàng, bệnh viện, thư viện…), rồi hỏi 4 câu. Đoạn văn mỗi năm một khác, nhưng <b>4 câu hỏi và cách trả lời gần như giống nhau</b>. Bạn chỉ cần thuộc khuôn, rồi thay tên theo đề.</p>`)
  + sec('Đề hỏi câu nào thì làm gì?', table(['Thấy chữ này', 'Làm', 'Điểm'], [
    ['<b>Functional Requirements</b>', 'Viết 5 đến 6 câu “The system shall…” (bước 2)', '0,5'],
    ['<b>Constraints</b>', '2 câu Technical, 2 câu Business (bước 3)', '0,5'],
    ['<b>Architectural Drivers</b>', 'Bảng ít nhất 3 thuộc tính chất lượng (bước 4)', '0,5 hoặc 1'],
    ['<b>Quality Attribute Scenario</b>', 'Bảng 6 dòng (bước 5)', '0,75 hoặc 1'],
    ['<b>Module View</b>', 'Vẽ các tầng (bước 6)', '1 đến 2,25'],
    ['<b>Allocation View</b>', 'Vẽ các máy chủ (bước 7)', '1 đến 2,25'],
    ['<b>System Context Diagram</b>', 'Vẽ 1 hộp ở giữa (bước 8)', '1'],
    ['<b>Component &amp; Connector</b>', 'Vẽ các phần đang chạy (bước 9)', '1']]) + '<p class="small mute" style="margin-top:10px">Điểm theo file ôn tập 2026 của thầy và ghi chú của bạn. Câu vẽ hình chiếm nhiều điểm nhất, nên học kỹ bước 6 và 7.</p>')
  + sec('Mẹo đọc đề: chỉ tìm 4 loại chữ', `<p>Không cần dịch cả đoạn. Cầm bút gạch 4 loại chữ này:</p><div class="col4">${COL.map(([c, t, x]) => `<div><mark class="c-${c}">${t}</mark><small class="mute">${x}</small></div>`).join('')}</div>
    <p class="desc" style="margin-top:14px">${hl4(SHOP.desc)}</p><details class="more"><summary>Xem nghĩa tiếng Việt của đề</summary><p class="desc" style="margin-top:8px">${esc(SHOP.descv)}</p></details>`)
  + sec('Gạch xong thì dùng vào đâu?', table(['Loại chữ', 'Dùng cho'], [
    ['<mark class="c-who">Ai dùng</mark>', 'Chủ ngữ trong câu a. Hình người trong Context. Khung bên trái trong Allocation.'],
    ['<mark class="c-do">Làm gì</mark>', 'Mỗi động từ là 1 câu FR và 1 module ở tầng Business.'],
    ['<mark class="c-ext">Bên ngoài</mark>', 'Constraints. Các hộp bên phải trong hình.'],
    ['<mark class="c-qa">Chất lượng</mark>', 'Drivers, Scenario và câu giải thích dưới hình.']]))
  + `<section class="block" id="drill"></section>`],

['FR', () => sec('Đề hỏi', ask([['List the functional requirements.', 'Liệt kê các chức năng của hệ thống.']]))
  + sec('Cách làm', list(['Tìm các <b>động từ</b> đã gạch: register, search, pay, send…', 'Mỗi động từ (hoặc 2 động từ gần nhau) viết thành 1 câu theo khuôn.', 'Viết <b>5 đến 6 câu</b>, đánh số FR1, FR2…']))
  + sec('Khuôn để thuộc', tpl([['The system shall let [customers] [search products].', 'Hệ thống phải cho [ai] [làm gì].'], ['The system shall [send order confirmation].', 'Hệ thống phải tự [làm gì]. Dùng khi không có người làm.']]))
  + demo('fr')
  + sec('Nếu đề hỏi chi tiết 1 chức năng', `<p style="margin-bottom:10px">Đề giữa kỳ từng hỏi: <b>describe “add new products” in detail</b>. Viết 4 mục: Actor (ai), Input (nhập gì), Processing (kiểm tra rồi lưu), Output (báo thành công hoặc báo lỗi).</p>` + taskBody(SHOP, {k: 'frspec'}))
  + tips(['<b>Đừng ghi</b> “fast”, “secure”, “24/7” vào đây. Đó là chất lượng, không phải chức năng.', 'Đề có sẵn động từ thì <b>chép lại động từ của đề</b>, không cần nghĩ từ mới.', 'Gần như đề nào cũng có: <b>log in</b>, <b>search</b>, <b>manage</b>, <b>send notifications</b>. Nhìn xem đề có không để khỏi sót.'])
  + practise('fr', ['P1', 'P2'])],

['Constraints', () => sec('Đề hỏi', ask([['Identify the constraints (technical and business).', 'Nêu các ràng buộc, tức là những điều bắt buộc phải theo.']]))
  + sec('Cách làm', list(['Tìm các chữ: <b>must, existing, external, integrate with, deployed, web-based</b>, tên công nghệ, số máy chủ.', '<b>Technical</b> (kỹ thuật): phải dùng công nghệ, hệ thống, thiết bị nào.', '<b>Business</b> (kinh doanh): luật, bảo vệ dữ liệu, thời hạn, tiền, giờ hoạt động.', 'Viết <b>2 câu mỗi loại</b>, câu nào cũng bắt đầu bằng <b>Must</b>.']))
  + sec('Khuôn để thuộc', tpl(MEMO[1][1]))
  + demo('cons')
  + tips(['Câu “on time and within the budget” dùng khi đề <b>không cho</b> ràng buộc kinh doanh. Đề có sẵn thì ưu tiên chép của đề.', 'Phân biệt nhanh: hệ thống <b>làm được</b> gì là FR, hệ thống <b>bị bắt buộc</b> gì là Constraint.'])
  + practise('cons', ['P8', 'P1'])],

['Drivers', () => sec('Đề hỏi', ask([['Determine the architectural drivers (at least 3 quality attributes). You must point out the specific requirements.', 'Nêu ít nhất 3 thuộc tính chất lượng quan trọng nhất, và chỉ ra câu nào trong đề nói điều đó.']]))
  + sec('Cách làm', list(['Kẻ bảng <b>3 cột</b>: Quality attribute, Requirement in the text, Why.', 'Cột 2: <b>chép nguyên câu trong đề</b> có chữ gạch màu chất lượng.', 'Cột 3: chép câu thuộc sẵn bên dưới.', 'Nếu còn giờ, ghi thêm 1 đến 2 constraint ở cuối, vì ràng buộc cũng là driver.']))
  + sec('Thấy chữ gì thì chọn thuộc tính nào?', table(['Chữ trong đề', 'Chọn'], [
    ['24/7, always, failure, alarm, life critical, backup', '<b>Availability</b> (luôn sẵn sàng)'],
    ['concurrent users, thousands of users, within … seconds, peak', '<b>Performance</b> (nhanh, chịu tải)'],
    ['new … added, various vendors, versions, easy to extend', '<b>Modifiability</b> (dễ sửa, dễ thêm)'],
    ['protect, personal data, login, payment, only authorized', '<b>Security</b> (bảo mật)']]))
  + sec('Khuôn để thuộc', tpl(MEMO[2][1]))
  + demo('drv')
  + tips(['Gần như đề nào cũng chọn được <b>Availability, Performance, Security</b>. Bí thì lấy 3 cái này.', 'Bỏ trống cột “câu trong đề” là mất điểm, vì thầy ghi rõ <b>must point out the specific requirements</b>.'])
  + practise('drv', ['P1', 'P3'])],

['Scenario', () => sec('Đề hỏi', ask([['Construct a complete Quality Attribute Scenario.', 'Viết một kịch bản chất lượng đầy đủ 6 phần.']]))
  + sec('Nhớ 6 phần bằng 6 câu hỏi', table(['Phần (viết tiếng Anh)', 'Tự hỏi', 'Ví dụ'], [
    ['<b>Source</b>', 'Ai, cái gì gây ra?', 'Hardware failure'], ['<b>Stimulus</b>', 'Chuyện gì xảy ra?', 'One server crashes'], ['<b>Environment</b>', 'Lúc nào?', 'Normal operation'],
    ['<b>Artifact</b>', 'Chỗ nào bị?', 'Application servers'], ['<b>Response</b>', 'Hệ thống làm gì?', 'Switch to the other server'], ['<b>Response measure</b>', 'Bao nhiêu? (<b>có số</b>)', 'Within 30 seconds']]))
  + sec('3 kịch bản để thuộc', `<p style="margin-bottom:4px">Cột <b>Availability</b> dùng được cho mọi đề chạy trên máy chủ, chép y nguyên. Hai cột kia chỉ đổi tên theo đề.</p>` + taskBody(SHOP, {k: 'qa'}))
  + tips(['<b>Response measure phải có con số.</b> Thiếu số là lỗi hay mất điểm nhất.', 'Đề có sẵn số (3,000 users, 3 seconds) thì <b>dùng số của đề</b>.', 'Đề hỏi 1 kịch bản: viết <b>Availability</b>. Hỏi nhiều: thêm Performance, rồi Modifiability.', 'Thiết bị như máy HSMP không có 2 server. Đổi thành: <b>The software crashes → The watchdog restarts it → Within 5 seconds</b>.'])
  + practise('qa', ['P1', 'P8'])],

['Module view', () => sec('Đề hỏi', ask([['Construct and present a Module View.', 'Vẽ hình các khối code, chia theo tầng.'], ['Explain how your design improves modifiability.', 'Giải thích vì sao thiết kế này dễ sửa.']]))
  + sec('Nhớ 3 tầng: Màn hình, Việc, Dữ liệu', table(['Tầng', 'Vẽ gì vào', 'Lấy từ đâu trong đề'], [
    ['<b>1. Presentation</b> (màn hình)', 'Web UI, Mobile App UI', 'web browser, mobile app, từng loại người dùng'],
    ['<b>2. Business</b> (việc)', 'Account, Product, Order, Payment…', 'mỗi động từ ở câu a là 1 module'],
    ['<b>3. Data</b> (dữ liệu)', 'Customer Data, Order Data…', 'các danh từ cần lưu']]))
  + sec('Làm mẫu: bấm “Vẽ từng bước” rồi vẽ theo', taskBody(SHOP, {k: 'mod'}))
  + tips(['<b>Legend</b> (khung chú thích) là bắt buộc. Đề tiếng Anh thì ghi: khung to = <b>Layer</b>, hộp nhỏ = <b>Module</b>, mũi tên = <b>Uses</b>.', 'Mũi tên chỉ đi <b>từ trên xuống</b>: tầng trên dùng tầng dưới.', 'Đừng vẽ server, máy tính vào hình này. Đó là Allocation view.', 'Đề ghi <b>MVC</b>: vẽ 3 khung tên <b>View</b> (màn hình), <b>Controller</b> (nhận lệnh), <b>Model</b> (dữ liệu và xử lý). Xem đề HSMP bên dưới.', 'Đề ghi <b>Layered</b>: dùng đúng 3 tầng ở trên.'])
  + practise('mod', ['P1', 'P3'])],

['Allocation view', () => sec('Đề hỏi', ask([['Construct and present an Allocation View (deployment).', 'Vẽ phần mềm được đặt trên những máy nào.'], ['Briefly explain how your design improves availability, security, performance.', 'Giải thích ngắn vì sao thiết kế giúp luôn sẵn sàng, bảo mật, nhanh.']]))
  + sec('Nhớ 1 hàng: Khách, Chia tải, 2 server, 2 database', `<div class="flow"><span>Clients</span><i>→</i><span>Load balancer</span><i>→</i><span>2 Application servers</span><i>→</i><span>2 Database servers</span></div>
    <p style="margin-top:12px">Hệ thống ngoài (Payment, SMS…) vẽ <b>bên phải, viền nét đứt</b>. Hình này gần như <b>không đổi giữa các đề</b>, chỉ đổi tên hệ thống ngoài và dữ liệu trong database.</p>`)
  + sec('Làm mẫu: bấm “Vẽ từng bước” rồi vẽ theo', taskBody(SHOP, {k: 'alloc'}))
  + tips(['Đề ghi “Allocation <b>or</b> Module”: chọn <b>Allocation</b> vì khuôn ít phải đổi nhất. Đề ghi “<b>and</b>” thì vẽ cả hai.', 'Luôn vẽ <b>2 application server</b> và <b>2 database</b> (primary, replica). Nhờ vậy mới có cái để giải thích performance và availability.', 'Ghi chữ trên mũi tên: <b>HTTPS</b> (khách đến server), <b>SQL</b> (server đến database), <b>replication</b> (giữa 2 database).', '<b>Legend</b> ghi tiếng Anh: <b>Client, Load balancer, Server, Database, External system, Request</b>.', 'Phải có <b>3 câu giải thích dưới hình</b>. Vẽ đẹp mà quên giải thích vẫn mất điểm.', 'Đề là <b>thiết bị</b> (HSMP): giữa là main board, trái là sensors và input, phải là output, thêm watchdog.'])
  + practise('alloc', ['P2', 'P1'])],

['Context', () => sec('Đề hỏi', ask([['Construct and present a System Context Diagram.', 'Vẽ hệ thống và những ai, những gì ở bên ngoài trao đổi dữ liệu với nó.']]))
  + sec('Cách vẽ', list(['Vẽ <b>1 hộp ở giữa</b>, ghi số 0 và tên hệ thống. Không vẽ gì bên trong.', 'Xung quanh vẽ <b>người dùng</b> và <b>hệ thống ngoài</b> đã gạch trong đề.', 'Nối bằng mũi tên, <b>mũi tên nào cũng ghi tên dữ liệu</b>.', 'Vẽ Legend, ghi tiếng Anh: <b>System, External entity, Data flow</b>.']))
  + sec('Làm mẫu: bấm “Vẽ từng bước” rồi vẽ theo', taskBody(SHOP, {k: 'ctx'}))
  + sec('Cặp dữ liệu có sẵn để ghi lên mũi tên', table(['Bên ngoài', 'Đi vào hệ thống', 'Hệ thống gửi ra'], [
    ['Payment Gateway, Bank', 'payment result', 'payment request'], ['Email / SMS Service', '(không có)', 'notification'], ['Delivery Service', 'delivery status', 'delivery request'], ['Database có sẵn', 'data', 'data request / update'], ['Người dùng', 'login, request', 'result, status']]))
  + tips(['Tên trên mũi tên là <b>danh từ</b> (payment result), không phải động từ (pays).', '<b>Không vẽ</b> database của chính hệ thống. Chỉ vẽ database <b>existing</b> hoặc của nơi khác.', 'Không nối hai bên ngoài với nhau. Mũi tên nào cũng phải chạm hộp ở giữa.'])
  + practise('ctx', ['P2', 'P3'])],

['C&C', () => sec('Đề hỏi', ask([['Construct and present a Module View (Component & Connector diagram).', 'Vẽ các phần đang chạy và đường nối giữa chúng.']]))
  + sec('Nhớ: App, Gateway, Service, Database', `<div class="flow"><span>Web / Mobile app</span><i>→</i><span>API Gateway</span><i>→</i><span>Các Service</span><i>→</i><span>Database</span></div>
    <p style="margin-top:12px">Lấy lại các module ở tầng Business, thêm chữ <b>Service</b>: Order → Order Service. Điểm khác là <b>đường nối phải ghi cách nối</b>: HTTPS, REST, SQL.</p>`)
  + sec('Làm mẫu: bấm “Vẽ từng bước” rồi vẽ theo', taskBody(SHOP, {k: 'cc'}))
  + tips(['Vẽ <b>khoảng 6 component</b> trở lên, có cả database và hệ thống ngoài.', 'Đường nối <b>không ghi chữ</b> là mất điểm phần connector.', '<b>Legend</b> ghi tiếng Anh: hộp = <b>Component</b>, hình trụ = <b>Database</b>, mũi tên liền = <b>Request</b>, nét đứt = <b>API call</b>.'])
  + practise('cc', ['P4', 'P2'])],

['Vào thi', () => sec('Thứ tự làm bài', list(['<b>3 phút</b>: đọc 4 câu hỏi trước, rồi gạch 4 loại chữ trong đoạn văn.', '<b>10 phút</b>: viết FR, Constraints hoặc Drivers.', '<b>5 phút</b>: viết Scenario theo khuôn.', '<b>20 phút</b>: vẽ hình, Legend và câu giải thích.', '<b>2 phút</b>: soát lại danh sách bên dưới.']) + '<p class="small mute" style="margin-top:10px">Đây là cách chia gợi ý, khoảng 40 phút cho phần tự luận. Thời gian thật tùy đề.</p>')
  + sec('Soát trước khi nộp', list(['Hình nào cũng có <b>tên hình</b> và <b>Legend</b>.', 'Mũi tên nào cũng có <b>chữ</b> (trừ Module view).', 'Scenario đủ <b>6 dòng</b>, dòng cuối có <b>con số</b>.', 'Drivers có <b>chép câu trong đề</b>.', 'Dưới hình có <b>câu giải thích</b>.', 'Tên hệ thống và tên chức năng là <b>của đề này</b>, không lẫn đề đã học.'], 'ul'))
  + sec('Tờ học thuộc', `<div class="row" style="margin-bottom:10px"><button class="chip${LS.get('memohide', false) ? ' on' : ''}" data-memo aria-pressed="${LS.get('memohide', false)}">Che tiếng Anh</button><span class="small mute">Che rồi tự viết ra giấy, bấm vào câu để xem.</span></div>
    <div class="memo${LS.get('memohide', false) ? ' hid' : ''}">${MEMO.map(([h, a]) => `<h3>${h}</h3>${a.map(([en, v]) => `<button class="tplx"><span>${fill(v)}</span><b>${fill(en)}</b></button>`).join('')}`).join('')}</div>`)
  + sec('Làm thử trọn một đề', `<p>Lấy giấy, làm hết 4 câu rồi so đáp án và tự chấm. Nên làm 2 đề này trước:</p><div class="row" style="margin-top:12px"><a class="btn acc" href="#/tu/P4">Đề bán hàng trực tuyến</a><a class="btn" href="#/tu/P1">Đề HSMP</a><a class="btn" href="#/tu/P2">Đề quản lý đào tạo</a></div>`)]
];

function drawDrill() {
  const box = $('#drill'); if (!box) return;
  const d = DRILL[drill.i];
  if (!d) {
    box.innerHTML = `<h2 style="font-size:19px">Xong! Đúng ${drill.ok}/${DRILL.length} câu</h2><p style="margin-top:8px">${drill.ok >= 13 ? 'Bạn nhận ra loại chữ rồi, sang bước 2 nhé.' : 'Làm lại một lần nữa cho quen mắt.'}</p><button class="btn tint" data-again style="margin-top:12px">Làm lại</button>`;
    $('[data-again]', box).onclick = () => { drill.i = drill.ok = 0; drill.pick = null; drawDrill() };
    return;
  }
  const open = drill.pick !== null;
  box.innerHTML = `<h2 style="font-size:19px">Tập nhận biết: câu này là loại nào?</h2><p class="small mute" style="margin-top:4px">Câu ${drill.i + 1}/${DRILL.length}, lấy từ các đề bạn gửi</p>
    <p class="desc" style="font-weight:600;font-size:17px;margin:12px 0">${esc(d[0])}</p>
    <div class="drillops">${Object.entries(CAT).map(([k, t]) => `<button class="opt${open ? (k === d[1] ? ' ok' : k === drill.pick ? ' no' : '') : ''}" data-c="${k}" ${open ? 'disabled' : ''}><span class="t">${t}</span></button>`).join('')}</div>
    ${open ? `<div class="expl${drill.pick === d[1] ? '' : ' bad'}"><b>${drill.pick === d[1] ? 'Đúng rồi' : 'Chưa đúng, đáp án là ' + CAT[d[1]]}</b>Nhìn chữ <mark class="blank">${esc(d[2])}</mark>. ${esc(d[3])}</div><button class="btn acc" data-nx style="margin-top:12px">Câu tiếp</button>` : ''}`;
  $$('[data-c]', box).forEach(b => b.onclick = () => { drill.pick = b.dataset.c; if (drill.pick === d[1]) drill.ok++; drawDrill() });
  const n = $('[data-nx]', box); if (n) n.onclick = () => { drill.i++; drill.pick = null; drawDrill() };
}

window.learnTab = (box, c) => {
  const i = Math.min(Math.max((parseInt(c) || LS.get('hocstep', 1)) - 1, 0), STEPS.length - 1); LS.set('hocstep', i + 1);
  const nav = j => STEPS[j] ? `<a class="btn${j > i ? ' acc' : ''}" href="#/tu/hoc/${j + 1}">${j < i ? ic('left') : ''}${j + 1}. ${esc(STEPS[j][0])}${j > i ? ic('right') : ''}</a>` : '<span></span>';
  box.innerHTML = `<nav class="chips" aria-label="Các bước">${STEPS.map(([t], j) => `<a class="chip${j === i ? ' on' : ''}" href="#/tu/hoc/${j + 1}">${j + 1}. ${esc(t)}</a>`).join('')}</nav>
    <div class="tbox vi-on learn">${STEPS[i][1]()}</div><div class="row" style="margin-top:20px;justify-content:space-between">${nav(i - 1)}${nav(i + 1)}</div>`;
  drawDrill();
  const m = $('[data-memo]', box); if (m) m.onclick = () => { LS.set('memohide', !LS.get('memohide', false)); rerender() };
  $$('.memo .tplx', box).forEach(b => b.onclick = () => b.classList.toggle('on'));
};
})();

/* Tự luận 4 điểm: A FR 0,5 · B Constraints 0,5 · C QA scenarios 0,75 · D1 Module view 1 · D2 Allocation view 1 (hoặc Context diagram).
   Mỗi câu có [tiếng Anh, tiếng Việt]. Hình vẽ theo bố cục slide Lecture 4.2 (slide 19, 51) và bài giải HSMP trong file Ôn tập.
   alloc: x, y = tâm node (px, khung rộng 1100). Kiểu link: '' mũi tên yêu cầu, 'api' nét đứt hai chiều, 'rep' replication. */

window.ESSAYS = [
/* ============================================================ HSMP */
{id:'P1', title:'HSMP – Theo dõi sức khỏe bệnh nhân', src:'Đề mẫu trong file Ôn tập',
 desc:'The HSMP hardware unit is used at Hoan My hospitals to monitor the health of patients. The unit receives signals from various sensors e.g. temperature, blood pressure and pulse, which will be displayed on an LCD display, a screen or printed out on an on-device mini printer. The unit can be operated by buttons, a keyboard or a touch-based screen, depending on the version of the unit the customer buys. The operator can set values for when alarms should be fired off and enter data about the patient. The hardware unit will use sensors from various vendors. At given extreme values specified by the operator or by default values, the unit will initiate an alarm using text or symbols on the screen and high sound to warn that the patient is in a life critical state and needs immediate help. A more expensive version of the unit will also notify nurses or doctors by sending an SMS to registered cell phone numbers.',
 descv:'Máy HSMP theo dõi bệnh nhân: nhận tín hiệu cảm biến (nhiệt độ, huyết áp, mạch), hiển thị trên LCD, màn hình hoặc in ra. Điều khiển bằng nút, bàn phím hoặc cảm ứng tùy phiên bản. Người vận hành đặt ngưỡng báo động, nhập thông tin bệnh nhân. Cảm biến nhiều hãng. Vượt ngưỡng thì báo động bằng chữ, ký hiệu và âm thanh. Bản đắt tiền gửi thêm SMS cho y tá, bác sĩ.',
 keys:['various sensors','LCD display, a screen or printed','buttons, a keyboard or a touch-based screen','sensors from various vendors','life critical state','more expensive version','SMS'],
 fr:[
  ['FR1. The system shall read temperature, blood pressure and pulse from the sensors.','Đọc nhiệt độ, huyết áp, mạch từ cảm biến.'],
  ['FR2. The system shall display the values on the LCD or screen, or print them.','Hiển thị giá trị trên LCD, màn hình hoặc in ra.'],
  ['FR3. The system shall let the operator set alarm limits and enter patient data.','Cho người vận hành đặt ngưỡng báo động và nhập thông tin bệnh nhân.'],
  ['FR4. The system shall raise an alarm (text, symbol and sound) when a value passes a limit.','Báo động (chữ, ký hiệu, âm thanh) khi giá trị vượt ngưỡng.'],
  ['FR5. The expensive version shall send an SMS to registered nurses and doctors.','Bản đắt tiền gửi SMS cho y tá, bác sĩ đã đăng ký.']],
 cons:[
  ['Technical','Runs on an embedded hardware unit with limited memory and processor.','Chạy trên thiết bị nhúng, bộ nhớ và bộ xử lý hạn chế.'],
  ['Technical','Must support sensors from many vendors and several input and output devices.','Phải hỗ trợ cảm biến nhiều hãng và nhiều thiết bị vào, ra.'],
  ['Business','Sold as a basic and an expensive version built from one code base.','Bán bản thường và bản đắt tiền từ cùng một mã nguồn.'],
  ['Business','Must meet medical device safety regulations.','Phải tuân thủ quy định an toàn thiết bị y tế.']],
 qa:[
  {attr:'Availability', e:['Internal software fault','The monitoring process crashes','Normal operation','Monitoring software','The watchdog detects it and restarts the process','Restored within 5 seconds'], v:['Lỗi phần mềm bên trong','Tiến trình theo dõi bị sập','Vận hành bình thường','Phần mềm theo dõi','Watchdog phát hiện và khởi động lại tiến trình','Phục hồi trong 5 giây']},
  {attr:'Modifiability', e:['Developer','Adds a sensor from a new vendor','Design time','Sensor package','A new subclass of Sensor is added','2 person-days, only 1 package changed'], v:['Lập trình viên','Thêm cảm biến của hãng mới','Lúc thiết kế','Gói Sensor','Thêm một lớp con của Sensor','2 ngày công, chỉ đổi 1 gói']},
  {attr:'Performance', e:['Pulse sensor','Sends a value over the alarm limit','Normal operation','Alarm handling in the Model','The alarm is raised on screen and with sound','Within 1 second'], v:['Cảm biến mạch','Gửi giá trị vượt ngưỡng','Vận hành bình thường','Phần xử lý báo động trong Model','Bật báo động trên màn hình và âm thanh','Trong 1 giây']}],
 module:{title:'Module View (MVC) – HSMP', layers:[
   {name:'1. View', mods:[{n:'User Interface',r:['Common output interface'],ext:1},{n:'LCD Display'},{n:'Screen'},{n:'Printer'},{n:'Sound Alarm'}]},
   {name:'2. Controller', mods:[{n:'Input Handler',r:['Buttons, keyboard, touch screen'],ext:1},{n:'Alarm Controller',r:['Compare values with limits']},{n:'Settings Controller',r:['Alarm limits, patient data']}]},
   {name:'3. Model', mods:[{n:'Patient',r:['Patient data']},{n:'Vital Signs',r:['Pulse, blood pressure, temperature']},{n:'Alarm Limits',r:['Operator or default values']}]},
   {name:'4. Device & Communication', mods:[{n:'Sensor Interface',r:['One driver per vendor'],ext:1},{n:'SMS Manager',r:['Expensive version only'],ext:1},{n:'Watch Personnel',r:['Registered phone numbers']}]}]},
 modEx:[
  ['M','A new sensor vendor, input device or output device is one new module behind Sensor Interface, Input Handler or User Interface; Model and Controller do not change.','Thêm cảm biến hãng mới, thiết bị vào hoặc ra = thêm 1 module sau Sensor Interface, Input Handler hoặc User Interface; Model và Controller không đổi.'],
  ['R','Reusability: the Model does not depend on any device, so every version reuses it; the expensive version only adds the Advanced package.','Tái sử dụng: Model không phụ thuộc thiết bị nên mọi phiên bản dùng chung; bản đắt tiền chỉ thêm gói Advanced.']],
 alloc:{title:'Allocation view – HSMP', h:520, nodes:[
   {id:'sen', x:110, y:110, kind:'device', n:'Sensors', sw:['Pulse, blood pressure, temperature']},
   {id:'inp', x:110, y:330, kind:'device', n:'Input devices', sw:['Buttons, keyboard, touch screen']},
   {id:'unit', x:430, y:200, w:250, kind:'server', n:'HSMP main board', sw:['Sensor drivers','Alarm handling (highest priority)','User interface, input','Patient data (flash memory)']},
   {id:'wd', x:430, y:430, kind:'server', n:'Watchdog unit', sw:['Heartbeat monitor','Restart logic']},
   {id:'out', x:760, y:110, kind:'device', n:'Output devices', sw:['LCD, screen, printer, speaker']},
   {id:'gsm', x:760, y:330, kind:'device', n:'GSM modem', sw:['Send SMS (expensive version)']},
   {id:'sms', x:985, y:330, w:170, kind:'ext', n:'SMS gateway', sw:['Mobile operator']}],
  groups:[],
  links:[['sen','unit','signals'],['inp','unit','commands'],['unit','out','values, alarms'],['unit','wd','heartbeat'],['unit','gsm','alarm'],['gsm','sms','SMS','api']],
  marks:{unit:'P', wd:'A'}},
 allocEx:[
  ['P','Alarm handling runs as the highest-priority task on the main board, so an alarm is raised within 1 second.','Xử lý báo động chạy ưu tiên cao nhất trên bo mạch chính nên báo động trong 1 giây.'],
  ['A','A separate watchdog unit checks the heartbeat and restarts the software if it stops.','Bộ watchdog riêng kiểm tra heartbeat, khởi động lại phần mềm khi nó ngừng.']],
 context:{system:'HSMP Unit', entities:[
   {n:'Sensors', kind:'device', in:['vital signals']},
   {n:'Operator (nurse)', kind:'person', in:['patient data, alarm limits'], out:['values, alarm']},
   {n:'Printer', kind:'device', out:['printed report']},
   {n:'SMS gateway', kind:'system', out:['alarm SMS']}]}
},

/* ============================================================ University */
{id:'P2', title:'Quản lý đào tạo – Trường Đại học X', src:'Bài tập cuối slide Context Diagram',
 desc:'University X deploys a Training Management System to support students and lecturers: (1) Students and lecturers log in to look up class schedules, exam schedules and study results. (2) The Training Office manages curricula, assigns lecturers and creates timetables. (3) The system connects to the national student database (managed by the Ministry of Education) to synchronize admission information and personal data. (4) The system connects to Bank A to check the tuition payment status of students. (5) The system is linked with an international e-library system (third party) to provide learning materials to students. (6) Automatic attendance via cameras.',
 descv:'Trường ĐH X: sinh viên, giảng viên đăng nhập xem lịch học, lịch thi, kết quả; Phòng đào tạo quản lý chương trình, phân công giảng viên, lập thời khóa biểu; kết nối CSDL sinh viên quốc gia; kết nối Ngân hàng A kiểm tra học phí; liên thông thư viện điện tử quốc tế; điểm danh tự động qua camera.',
 keys:['log in','look up','manages curricula','national student database','Bank A','e-library','cameras'],
 fr:[
  ['FR1. The system shall let students and lecturers log in and view schedules, exam schedules and results.','Cho sinh viên, giảng viên đăng nhập xem lịch học, lịch thi, kết quả.'],
  ['FR2. The system shall let the Training Office manage curricula, assign lecturers and create timetables.','Cho Phòng đào tạo quản lý chương trình, phân công giảng viên, lập thời khóa biểu.'],
  ['FR3. The system shall synchronize student data with the national student database.','Đồng bộ dữ liệu sinh viên với CSDL sinh viên quốc gia.'],
  ['FR4. The system shall check the tuition payment status with Bank A.','Kiểm tra tình trạng đóng học phí với Ngân hàng A.'],
  ['FR5. The system shall provide e-library materials and record attendance from cameras.','Cung cấp tài liệu thư viện điện tử và điểm danh qua camera.']],
 cons:[
  ['Technical','Must connect to the national student database, Bank A and the e-library through their existing interfaces.','Phải kết nối CSDL quốc gia, Ngân hàng A, thư viện điện tử qua giao diện có sẵn của họ.'],
  ['Technical','Must use the existing classroom cameras.','Phải dùng camera có sẵn trong lớp.'],
  ['Business','Must protect student personal data as required by law.','Phải bảo vệ dữ liệu cá nhân sinh viên theo luật.'],
  ['Business','Must be ready before the next semester, within the budget.','Phải xong trước học kỳ tới, trong ngân sách.']],
 qa:[
  {attr:'Performance', e:['20,000 students','View exam schedules at the same time','Exam week (peak load)','Web and application servers','All requests are processed','95% answered within 2 seconds'], v:['20.000 sinh viên','Cùng xem lịch thi','Tuần thi (tải cao nhất)','Server web và ứng dụng','Xử lý hết yêu cầu','95% trả lời trong 2 giây']},
  {attr:'Availability', e:['Hardware','One application server crashes','Normal operation','Application servers','The load balancer sends requests to the other server','Switch within 30 seconds; 99.9% per year'], v:['Phần cứng','Một server ứng dụng bị sập','Vận hành bình thường','Các server ứng dụng','Load balancer chuyển yêu cầu sang server còn lại','Chuyển trong 30 giây; 99,9% mỗi năm']},
  {attr:'Security', e:['Unauthorized user','Tries to change study results','Online','Result data','The request is rejected and logged','100% blocked; administrator alerted within 1 minute'], v:['Người không có quyền','Cố sửa điểm','Trực tuyến','Dữ liệu điểm','Từ chối và ghi nhật ký','Chặn 100%; báo quản trị trong 1 phút']}],
 module:{title:'Module view – Training Management System', layers:[
   {name:'1. Presentation', mods:[{n:'Student Portal',r:['Schedules, results']},{n:'Lecturer Portal',r:['Classes, grades']},{n:'Training Office UI',r:['Curricula, timetable']}]},
   {name:'2. Business', mods:[{n:'Authentication',r:['Login, roles']},{n:'Schedule',r:['Timetable, exams']},{n:'Curriculum',r:['Programs, lecturers']},{n:'Result',r:['Grades']},{n:'Attendance',r:['Face recognition']},{n:'Tuition',r:['Payment status']}]},
   {name:'3. Data & Integration', mods:[{n:'Student Data'},{n:'Course Data'},{n:'Result Data'},{n:'National DB Adapter',ext:1},{n:'Bank Adapter',ext:1},{n:'E-library Adapter',ext:1}]},
   {name:'4. External services', mods:[{n:'National student DB'},{n:'Bank A'},{n:'E-library'},{n:'Cameras'}]}]},
 modEx:[
  ['M','Each external system is used only through its own adapter; changing Bank A to Bank B only replaces the Bank Adapter.','Mỗi hệ thống ngoài chỉ được dùng qua adapter riêng; đổi Ngân hàng A sang B chỉ thay Bank Adapter.'],
  ['T','Testability: adapters can be replaced by fake ones to test the business modules without the real bank.','Dễ kiểm thử: thay adapter bằng bản giả để test module nghiệp vụ mà không cần ngân hàng thật.']],
 alloc:{title:'Allocation view – Training Management System', h:640, nodes:[
   {id:'cli', x:105, y:120, w:170, kind:'client', n:'Clients', sw:['Web browser','Mobile app']},
   {id:'cam', x:105, y:380, w:170, kind:'device', n:'Classroom cameras', sw:['Image stream']},
   {id:'lb', x:330, y:120, w:170, kind:'lb', n:'Load balancer', sw:['Distribute traffic','Health check']},
   {id:'app', x:600, y:120, w:230, kind:'server', multi:1, n:'Application servers ×2', sw:['Web portals','Business modules','Adapters']},
   {id:'att', x:330, y:380, w:170, kind:'server', n:'Attendance server', sw:['Face recognition']},
   {id:'db1', x:500, y:560, kind:'db', n:'DB server 1 (primary)', sw:['Students, courses, results']},
   {id:'db2', x:760, y:560, kind:'db', n:'DB server 2 (replica)', sw:['Copy of DB server 1']},
   {id:'nat', x:985, y:90, w:170, kind:'ext', n:'National student DB', sw:['Ministry of Education']},
   {id:'bank', x:985, y:220, w:170, kind:'ext', n:'Bank A', sw:['Tuition status']},
   {id:'lib', x:985, y:350, w:170, kind:'ext', n:'E-library', sw:['Learning materials']}],
  groups:[{label:'Database servers (2 servers)', ids:['db1','db2']},{label:'External systems', ids:['nat','bank','lib']}],
  links:[['cli','lb','HTTPS'],['lb','app','requests'],['cam','att','images'],['att','db1',''],['app','db1','SQL'],['db1','db2','replication','rep'],['app','nat','','api'],['app','bank','','api'],['app','lib','','api']],
  marks:{lb:'P', app:'PA', att:'P', db2:'A'}},
 allocEx:[
  ['P','The load balancer spreads requests over 2 application servers; face recognition runs on its own server.','Load balancer chia yêu cầu cho 2 server ứng dụng; nhận diện khuôn mặt chạy trên server riêng.'],
  ['A','Two application servers and a replica database: if one fails, the other takes over.','Hai server ứng dụng và CSDL bản sao: một cái hỏng thì cái còn lại thay thế.']],
 context:{system:'Training Management System', entities:[
   {n:'Student', kind:'person', in:['login, requests'], out:['schedules, results']},
   {n:'Lecturer', kind:'person', in:['grades'], out:['class lists']},
   {n:'Training Office', kind:'person', in:['curricula, timetable'], out:['reports']},
   {n:'National student DB', kind:'system', in:['student data'], out:['sync request']},
   {n:'Bank A', kind:'system', in:['tuition status'], out:['status request']},
   {n:'E-library', kind:'system', in:['materials'], out:['search request']},
   {n:'Classroom camera', kind:'device', in:['face images']}]}
},

/* ============================================================ ATM */
{id:'P3', title:'ATM – Econ MiniBank', src:'Practice 4, slide Context Diagram',
 desc:'Your client, Econ MiniBank, requests a simple ATM system. The system must accept a customer\'s ATM card via a card reader and validate the account number using an account numbers file. The customer\'s transaction information is entered via a key panel and also validated. For valid account holders issuing valid transactions, the system determines the transaction type: display of account statement, hardcopy of account statement, cash transfers and requests for cheque book. For account statement requests, the system retrieves the account information from a customer database and formats it for display or hardcopy. For cash transfer requests, the cash amount and the transferee\'s account number must be specified. For cheque book requests, the system uses the account number to determine the collection center and collection date from a collection schedule log and prints a collection slip.',
 descv:'ATM cho Econ MiniBank: nhận thẻ qua đầu đọc, kiểm tra số tài khoản; khách nhập giao dịch qua bàn phím; 4 loại giao dịch: xem sao kê, in sao kê, chuyển tiền, yêu cầu sổ séc (in phiếu nhận ghi trung tâm và ngày nhận).',
 keys:['card reader','key panel','account statement','cash transfers','cheque book','customer database','prints a collection slip'],
 fr:[
  ['FR1. The system shall read the ATM card and validate the account number.','Đọc thẻ ATM và kiểm tra số tài khoản.'],
  ['FR2. The system shall let the customer enter a transaction on the key panel and validate it.','Cho khách nhập giao dịch trên bàn phím và kiểm tra hợp lệ.'],
  ['FR3. The system shall display or print the account statement.','Hiển thị hoặc in sao kê tài khoản.'],
  ['FR4. The system shall transfer cash to another account.','Chuyển tiền sang tài khoản khác.'],
  ['FR5. The system shall accept cheque book requests and print a collection slip.','Nhận yêu cầu sổ séc và in phiếu nhận.']],
 cons:[
  ['Technical','Must use the bank\'s card reader, key panel, screen and printer.','Phải dùng đầu đọc thẻ, bàn phím, màn hình, máy in của ngân hàng.'],
  ['Technical','Must use the existing customer database and account numbers file.','Phải dùng CSDL khách hàng và tệp số tài khoản có sẵn.'],
  ['Business','Must follow banking security rules.','Phải theo quy định an ninh ngân hàng.'],
  ['Business','A simple ATM: limited budget, only four transaction types.','ATM đơn giản: ngân sách hạn chế, chỉ 4 loại giao dịch.']],
 qa:[
  {attr:'Security', e:['Attacker with a stolen card','Enters wrong PIN codes','ATM online','Authentication service','The card is blocked after 3 tries and the event is logged','100% blocked; bank told within 1 minute'], v:['Kẻ gian có thẻ bị mất','Nhập sai mã PIN','ATM đang trực tuyến','Dịch vụ xác thực','Khóa thẻ sau 3 lần sai, ghi nhật ký','Chặn 100%; báo ngân hàng trong 1 phút']},
  {attr:'Availability', e:['Network','The link to the bank server is lost','Normal operation','ATM communication','Detects it, rolls back the transfer, reconnects','Detected within 5 seconds; no money lost'], v:['Mạng','Mất kết nối tới server ngân hàng','Vận hành bình thường','Kênh liên lạc của ATM','Phát hiện, hoàn tác giao dịch, kết nối lại','Phát hiện trong 5 giây; không mất tiền']},
  {attr:'Performance', e:['Customer','Requests an account statement','Normal load','Transaction server','The statement is shown','Within 3 seconds'], v:['Khách hàng','Yêu cầu sao kê','Tải bình thường','Server giao dịch','Hiển thị sao kê','Trong 3 giây']}],
 module:{title:'Module view – ATM system', layers:[
   {name:'1. Presentation (ATM client)', mods:[{n:'Session Controller',r:['Card in, menu, card out']},{n:'Screen UI',r:['Menus, messages']}]},
   {name:'2. Business (bank server)', mods:[{n:'Authentication',r:['Card, PIN']},{n:'Statement',r:['Display, hardcopy'],ext:1},{n:'Transfer',r:['Cash transfer'],ext:1},{n:'Cheque Book',r:['Collection slip'],ext:1}]},
   {name:'3. Data & Device Access', mods:[{n:'Card Reader Driver',ext:1},{n:'Key Panel Driver'},{n:'Printer Driver'},{n:'Account Data'},{n:'Customer Data'},{n:'Collection Schedule'}]}]},
 modEx:[
  ['M','Each transaction type is a separate module behind one Transaction interface, so a new type is one new module; device drivers hide the hardware.','Mỗi loại giao dịch là một module sau giao diện Transaction, thêm loại mới là thêm 1 module; driver giấu phần cứng.'],
  ['S','Security: only the Authentication module handles PIN data, so the checks are in one place.','Bảo mật: chỉ module Authentication xử lý mã PIN nên việc kiểm tra nằm ở một chỗ.']],
 alloc:{title:'Allocation view – ATM system', h:520, nodes:[
   {id:'atm', x:115, y:150, w:200, kind:'client', n:'ATM machine', sw:['Card reader, key panel','Screen, printer','ATM client software']},
   {id:'net', x:380, y:150, w:190, kind:'lb', n:'Bank network (VPN)', sw:['Encrypted channel','Heartbeat']},
   {id:'app', x:650, y:150, w:220, kind:'server', multi:1, n:'Transaction servers ×2', sw:['Authentication','Transaction services']},
   {id:'db1', x:560, y:390, kind:'db', n:'DB server 1 (primary)', sw:['Accounts, customers','Collection schedule']},
   {id:'db2', x:820, y:390, kind:'db', n:'DB server 2 (replica)', sw:['Copy of DB server 1']}],
  groups:[{label:'Database servers (2 servers)', ids:['db1','db2']}],
  links:[['atm','net','encrypted'],['net','app','requests'],['app','db1','SQL'],['db1','db2','replication','rep']],
  marks:{net:'A', app:'PA', db2:'A'}},
 allocEx:[
  ['P','Two transaction servers share the load of many ATMs.','Hai server giao dịch chia tải từ nhiều ATM.'],
  ['A','Two servers, a replica database and a heartbeat on the network link: one failure does not stop the service.','Hai server, CSDL bản sao và heartbeat trên đường mạng: một chỗ hỏng không làm ngừng dịch vụ.']],
 context:{system:'ATM System', entities:[
   {n:'Customer', kind:'person', in:['card, PIN, transaction'], out:['statement, receipt, slip']},
   {n:'Customer database', kind:'system', in:['account information'], out:['account query']},
   {n:'Collection schedule log', kind:'system', in:['collection center, date']}]}
},

/* ============================================================ Online shop */
{id:'P4', title:'Bán hàng trực tuyến (Shopping Online)', src:'Ví dụ trong slide Module / Allocation View',
 desc:'An online shopping system lets customers register, browse and search products, add products to a cart, place orders and pay online by card, e-wallet or QR code. Customers receive order confirmation by email and SMS (OTP) and can track shipping. Administrators manage products, categories, stock and orders. The system integrates with a payment gateway, a shipping service, an email service and an SMS service. It must serve thousands of users during sale campaigns.',
 descv:'Web bán hàng: khách đăng ký, xem và tìm sản phẩm, giỏ hàng, đặt hàng, thanh toán thẻ, ví, QR; nhận email, SMS OTP; theo dõi vận chuyển. Quản trị viên quản lý sản phẩm, danh mục, tồn kho, đơn hàng. Tích hợp cổng thanh toán, vận chuyển, email, SMS. Phải chịu hàng nghìn người khi khuyến mãi.',
 keys:['register','search products','cart','pay online','email and SMS','track shipping','thousands of users'],
 fr:[
  ['FR1. The system shall let customers register, log in and manage their profile.','Cho khách đăng ký, đăng nhập, quản lý hồ sơ.'],
  ['FR2. The system shall let customers search and view products.','Cho khách tìm và xem sản phẩm.'],
  ['FR3. The system shall let customers use a cart, place orders and pay online.','Cho khách dùng giỏ hàng, đặt hàng, thanh toán trực tuyến.'],
  ['FR4. The system shall send email and SMS confirmations and show the shipping status.','Gửi xác nhận qua email, SMS và cho xem trạng thái giao hàng.'],
  ['FR5. The system shall let administrators manage products, stock and orders.','Cho quản trị viên quản lý sản phẩm, tồn kho, đơn hàng.']],
 cons:[
  ['Technical','Must use the APIs of the payment gateway, shipping, email and SMS providers.','Phải dùng API của cổng thanh toán, vận chuyển, email, SMS.'],
  ['Technical','Must run on web browsers and a mobile app.','Phải chạy trên trình duyệt và ứng dụng di động.'],
  ['Business','Must launch before the next sale campaign.','Phải ra mắt trước đợt khuyến mãi tới.'],
  ['Business','Card data is handled only by the payment gateway (payment security rules).','Dữ liệu thẻ chỉ do cổng thanh toán xử lý (quy định an toàn thanh toán).']],
 qa:[
  {attr:'Performance', e:['5,000 customers','Search and order at the same time','Flash sale (peak load)','Web and application servers','All requests are processed','Average response under 2 seconds'], v:['5.000 khách','Cùng tìm kiếm và đặt hàng','Đợt flash sale (tải cao)','Server web và ứng dụng','Xử lý hết yêu cầu','Phản hồi trung bình dưới 2 giây']},
  {attr:'Availability', e:['Hardware','The primary database server fails','Normal operation','Database','The replica becomes the primary','Within 1 minute; no order lost'], v:['Phần cứng','Server CSDL chính hỏng','Vận hành bình thường','Cơ sở dữ liệu','Bản sao lên làm bản chính','Trong 1 phút; không mất đơn']},
  {attr:'Modifiability', e:['Product manager','Wants a new e-wallet payment','Design time','Payment module','A new payment adapter is added','3 person-days; only Payment changed'], v:['Quản lý sản phẩm','Muốn thêm ví điện tử mới','Lúc thiết kế','Module Payment','Thêm adapter thanh toán mới','3 ngày công; chỉ đổi Payment']}],
 module:{title:'Module view – Shopping Online System', layers:[
   {name:'1. Presentation Module', mods:[{n:'Web UI'},{n:'Mobile App'},{n:'Public APIs'}]},
   {name:'2. API Gateway Module', mods:[{n:'Request Routing'},{n:'Authentication'},{n:'Rate Limiting'},{n:'Logging'}]},
   {name:'3. Business Modules', mods:[{n:'Customer',r:['Registration, profile']},{n:'Product Catalog',r:['Search, details']},{n:'Order Management',r:['Cart, orders']},{n:'Payment',r:['Payment methods'],ext:1},{n:'Inventory',r:['Stock']},{n:'Notification',r:['Email, SMS, push'],ext:1}]},
   {name:'4. Data & Infrastructure Modules', mods:[{n:'User Data'},{n:'Product Data'},{n:'Order Data'},{n:'Payment Data'},{n:'Message Queue'}]},
   {name:'5. External Services', mods:[{n:'Payment Gateway'},{n:'Shipping Service'},{n:'Email Service'},{n:'SMS Service'}]}]},
 modEx:[
  ['M','Each module hides its work behind an interface; a new payment method is a new adapter inside Payment only.','Mỗi module giấu xử lý sau giao diện; thêm cách thanh toán mới chỉ thêm adapter trong Payment.'],
  ['R','Reusability: Product Catalog and Customer are reused by the Web UI, the Mobile App and the Public APIs.','Tái sử dụng: Product Catalog và Customer được Web UI, Mobile App, Public APIs dùng chung.']],
 alloc:{title:'Allocation view (deployment view) – Shopping Online System', h:620, nodes:[
   {id:'cli', x:105, y:150, w:170, kind:'client', n:'Clients', sw:['Mobile app','Web browser']},
   {id:'lb', x:330, y:150, w:170, kind:'lb', n:'Load balancer', sw:['Load balancing device']},
   {id:'web', x:600, y:150, w:230, kind:'server', multi:1, n:'Web servers ×N', sw:['Front end (Nginx, web app)','Back end (REST API, business logic)']},
   {id:'mq', x:760, y:360, w:190, kind:'server', n:'Message queue server', sw:['Order events','Email, SMS worker']},
   {id:'db1', x:390, y:540, kind:'db', n:'DB server 1 (primary)', sw:['MySQL / PostgreSQL']},
   {id:'db2', x:640, y:540, kind:'db', n:'DB server 2 (replica)', sw:['MySQL / PostgreSQL']},
   {id:'pay', x:985, y:90, w:170, kind:'ext', n:'Payment gateway', sw:['Card, e-wallet, QR']},
   {id:'ship', x:985, y:220, w:170, kind:'ext', n:'Shipping service', sw:['Create, track shipment']},
   {id:'mail', x:985, y:360, w:170, kind:'ext', n:'Email / SMS service', sw:['Order email, OTP']}],
  groups:[{label:'Database servers (2 servers)', ids:['db1','db2']},{label:'External systems', ids:['pay','ship','mail']}],
  links:[['cli','lb','HTTPS'],['lb','web','requests'],['web','db1','SQL'],['db1','db2','replication','rep'],['web','mq','events'],['web','pay','','api'],['web','ship','','api'],['mq','mail','','api']],
  marks:{lb:'P', web:'PA', mq:'P', db2:'A'}},
 allocEx:[
  ['P','The load balancer spreads requests over several web servers; email and SMS go through a message queue.','Load balancer chia yêu cầu cho nhiều web server; email, SMS đi qua hàng đợi.'],
  ['A','Several web servers and DB server 2 (replica): one server failing does not stop the shop.','Nhiều web server và DB server 2 (bản sao): một server hỏng không làm ngừng cửa hàng.']],
 context:{system:'Online Shopping System', entities:[
   {n:'Customer', kind:'person', in:['order, payment info'], out:['confirmation, status']},
   {n:'Administrator', kind:'person', in:['products, stock'], out:['reports']},
   {n:'Payment gateway', kind:'system', in:['payment result'], out:['payment request']},
   {n:'Shipping service', kind:'system', in:['tracking status'], out:['shipping order']},
   {n:'Email / SMS service', kind:'system', out:['email, OTP']}]}
},
/* ============================================================ Đề kiểm tra trên lớp: Bệnh viện (ảnh đề số 2) */
{id:'P5', title:'Quản lý bệnh viện và đặt lịch khám trực tuyến', src:'Đề kiểm tra trên lớp (đề số 2)', lang:'vi',
 desc:'Một bệnh viện muốn xây dựng hệ thống quản lý bệnh viện và đặt lịch khám bệnh trực tuyến nhằm hỗ trợ bệnh nhân đăng ký khám, quản lý hồ sơ bệnh án và giúp nhân viên bệnh viện thực hiện các nghiệp vụ khám chữa bệnh. Bệnh nhân dùng điện thoại để tìm bác sĩ theo chuyên khoa, xem lịch làm việc, đặt lịch khám và thanh toán chi phí khám trực tuyến; sau khi đặt lịch thành công nhận thông báo xác nhận và mã số khám bệnh. Khi đến bệnh viện, bệnh nhân dùng mã số khám để tiếp nhận. Bác sĩ xem thông tin bệnh nhân, tra cứu lịch sử khám, ghi nhận kết quả khám, chẩn đoán và chỉ định xét nghiệm hoặc thuốc. Sau khi có kết quả xét nghiệm, hệ thống cập nhật vào hồ sơ bệnh án. Bệnh nhân xem kết quả khám, đơn thuốc và lịch tái khám. Nhân viên quản lý thông tin bệnh nhân, lịch khám, phòng khám, bác sĩ, thuốc và dịch vụ y tế; bộ phận quản lý theo dõi hoạt động, thống kê doanh thu và lập báo cáo. Hệ thống kết nối với hệ thống bên ngoài để thanh toán, gửi thông báo và tiếp nhận kết quả xét nghiệm từ thiết bị hoặc hệ thống chuyên môn. Ràng buộc: (1) ít nhất 3.000 bệnh nhân dùng đồng thời; (2) ít nhất 2 máy chủ ứng dụng dự phòng hoặc cân bằng tải; (3) bệnh nhân dùng ứng dụng điện thoại; (4) nhân viên dùng phần mềm desktop hoặc trình duyệt web; (5) bệnh án và kết quả khám lưu trữ an toàn; (6) dễ mở rộng thêm chuyên khoa, dịch vụ y tế mới; (7) cấu trúc phân rã theo kiến trúc MVC.',
 keys:['điện thoại','thanh toán','thông báo','kết quả xét nghiệm','3.000 bệnh nhân','2 máy chủ ứng dụng','desktop hoặc trình duyệt web','an toàn','dễ mở rộng','MVC'],
 tasks:[{k:'ctx', n:'Câu 1', p:3},{k:'alloc', n:'Câu 2', p:3},{k:'mod', n:'Câu 3A', p:3, grp:'c3', t:'Module view (MVC)'},{k:'cc', n:'Câu 3B', p:3, grp:'c3'},{k:'pres', n:'Câu 4', p:1}],
 context:{system:'Hospital Management & Online Booking System', entities:[
   {n:'Patient', kind:'person', in:['booking, payment, check-in code'], out:['confirmation, results, prescription']},
   {n:'Doctor', kind:'person', in:['diagnosis, test orders, prescriptions'], out:['patient records, history']},
   {n:'Hospital staff', kind:'person', in:['patients, schedules, rooms, medicines'], out:['schedules, patient lists']},
   {n:'Manager', kind:'person', in:['report request'], out:['revenue statistics, reports']},
   {n:'Payment gateway', kind:'system', in:['payment result'], out:['payment request']},
   {n:'Notification service', kind:'system', out:['confirmation, reminders']},
   {n:'Lab system / devices', kind:'device', in:['test results']}]},
 alloc:{title:'Allocation View – Hospital Management System', nodes:[
   {id:'mob', x:105, y:110, w:170, kind:'client', n:'Patient phones', sw:['Mobile app (Android, iOS)']},
   {id:'pc', x:105, y:330, w:170, kind:'client', n:'Staff computers', sw:['Desktop app','Web browser']},
   {id:'lb', x:330, y:220, w:170, kind:'lb', n:'Load balancer', sw:['Distribute requests','Health check']},
   {id:'web', x:590, y:110, w:210, kind:'server', n:'Web server (front end)', sw:['Staff web pages','Static files']},
   {id:'app', x:590, y:330, w:210, kind:'server', multi:1, n:'Application servers ×2 (back end)', sw:['REST API (controllers)','Booking, records, payment']},
   {id:'db1', x:470, y:560, kind:'db', n:'DB server 1 (primary)', sw:['Medical records (encrypted)']},
   {id:'db2', x:730, y:560, kind:'db', n:'DB server 2 (replica)', sw:['Copy of DB server 1']},
   {id:'pay', x:985, y:110, w:170, kind:'ext', n:'Payment gateway', sw:['Online payment']},
   {id:'msg', x:985, y:260, w:170, kind:'ext', n:'SMS / Email service', sw:['Notifications']},
   {id:'lab', x:985, y:410, w:170, kind:'ext', n:'Lab system / devices', sw:['Test results']}],
  groups:[{label:'Database servers (2 servers)', ids:['db1','db2']},{label:'External systems', ids:['pay','msg','lab']}],
  links:[['mob','lb','HTTPS'],['pc','lb','HTTPS'],['lb','web','pages'],['lb','app','API'],['web','app','REST'],['app','db1','SQL'],['db1','db2','replication','rep'],['app','pay','','api'],['app','msg','','api'],['lab','app','','api']],
  marks:{lb:'P', app:'PA', db2:'A'}},
 allocEx:[
  ['P','The load balancer spreads 3,000 concurrent users over 2 application servers.','Load balancer chia 3.000 người dùng đồng thời cho 2 server ứng dụng.'],
  ['A','If one application server fails, the health check removes it and the other server keeps working; DB server 2 is a replica.','Một server ứng dụng hỏng thì health check loại nó ra, server còn lại vẫn chạy; DB server 2 là bản sao.']],
 module:{title:'Module View (MVC) – Hospital Management System', layers:[
   {name:'1. View', mods:[{n:'Patient Mobile App UI',r:['Search doctor, book, pay']},{n:'Staff Desktop / Web UI',r:['Check-in, examination']},{n:'Manager Dashboard',r:['Statistics, reports']}]},
   {name:'2. Controller', mods:[{n:'Appointment Controller'},{n:'Medical Record Controller'},{n:'Payment Controller'},{n:'Catalog Controller',r:['Doctors, rooms, services']},{n:'Report Controller'}]},
   {name:'3. Model', mods:[{n:'Patient'},{n:'Doctor & Schedule'},{n:'Appointment'},{n:'Medical Record',r:['Diagnosis, tests, prescriptions']},{n:'Specialty & Service',ext:1},{n:'Payment'}]},
   {name:'4. Data Access & Integration', mods:[{n:'Repositories',r:['Encrypted SQL access']},{n:'Payment Gateway Adapter',ext:1},{n:'Notification Adapter'},{n:'Lab System Adapter',ext:1}]}]},
 modEx:[
  ['M','A new specialty or medical service is new data in the Specialty & Service model; a new external system is a new adapter. Views and other models do not change.','Thêm chuyên khoa, dịch vụ mới là thêm dữ liệu ở model Specialty & Service; thêm hệ thống ngoài là thêm adapter. View và model khác không đổi.']],
 cc:{title:'C&C View – Hospital Management System', nodes:[
   {id:'mob', x:105, y:160, w:170, kind:'client', n:'Patient Mobile App', sw:['Runs on phones']},
   {id:'staff', x:105, y:340, w:170, kind:'client', n:'Staff Desktop / Web App', sw:['Reception, doctors']},
   {id:'gw', x:330, y:250, w:170, kind:'comp', n:'API Gateway', sw:['Login, routing']},
   {id:'appt', x:560, y:70, w:190, kind:'comp', n:'Appointment Service', sw:['Schedules, booking']},
   {id:'rec', x:560, y:190, w:190, kind:'comp', n:'Medical Record Service', sw:['Results, prescriptions']},
   {id:'rep', x:560, y:310, w:190, kind:'comp', n:'Report Service', sw:['Revenue, statistics']},
   {id:'pays', x:560, y:430, w:190, kind:'comp', n:'Payment Service', sw:['Examination fees']},
   {id:'db', x:790, y:250, w:160, kind:'db', n:'Hospital Database', sw:['SQL Server']},
   {id:'not', x:790, y:560, w:180, kind:'comp', n:'Notification Service', sw:['Confirmations']},
   {id:'lab', x:985, y:150, w:170, kind:'ext', n:'Lab system', sw:['Test results']},
   {id:'pay', x:985, y:430, w:170, kind:'ext', n:'Payment gateway', sw:['Card, e-wallet']},
   {id:'sms', x:985, y:560, w:170, kind:'ext', n:'SMS / Email service', sw:['Send messages']}],
  groups:[],
  links:[['mob','gw','HTTPS / REST'],['staff','gw','HTTPS / REST'],['gw','appt','REST'],['gw','rec','REST'],['gw','rep','REST'],['gw','pays','REST'],['appt','db','SQL'],['rec','db','SQL'],['rep','db','SQL'],['pays','db','SQL'],['pays','not','message','async'],['lab','rec','','api'],['pays','pay','','api'],['not','sms','','api']]},
 ccEx:[
  ['C','Patient app and staff app call the API Gateway over HTTPS / REST; services read and write the database over SQL; external systems are called through HTTPS APIs; notifications are sent as asynchronous messages.','App bệnh nhân và app nhân viên gọi API Gateway qua HTTPS / REST; các service đọc ghi CSDL qua SQL; hệ thống ngoài gọi qua HTTPS API; thông báo gửi bằng message bất đồng bộ.']]
},

/* ============================================================ Đề kiểm tra trên lớp: Thư viện thông minh (ảnh đề số 4) */
{id:'P6', title:'Thư viện thông minh', src:'Đề kiểm tra trên lớp (đề số 4)', lang:'vi',
 desc:'Một trường đại học muốn xây dựng hệ thống quản lý thư viện thông minh, cho phép sinh viên và giảng viên tra cứu tài liệu, đăng ký mượn sách, gia hạn thời gian mượn và theo dõi tình trạng mượn trả. Người dùng dùng ứng dụng trên điện thoại để: tìm kiếm sách, giáo trình, tài liệu điện tử theo tên, tác giả, chủ đề; xem thông tin sách, số lượng còn có thể mượn và vị trí lưu trữ; đăng ký mượn hoặc đặt trước sách đang được người khác mượn; quét mã QR tại thư viện để xác nhận nhận sách và trả sách; theo dõi lịch sử mượn sách, thời hạn trả và các khoản phí quá hạn. Nhân viên thư viện dùng ứng dụng web hoặc máy tính để bàn để: quản lý thông tin sách, tài liệu, tác giả và danh mục; xác nhận mượn, trả sách và xử lý trường hợp sách hư hỏng hoặc mất; quản lý yêu cầu đặt trước, gia hạn và phí quá hạn; theo dõi tình trạng sách và lập báo cáo thống kê. Hệ thống trao đổi dữ liệu với các dịch vụ bên ngoài để xác thực thành viên, gửi thông báo và xử lý thanh toán các khoản phí phát sinh. Thư viện có thiết bị quét mã QR và thiết bị kiểm soát ra vào. Yêu cầu: (1) phục vụ tối thiểu 3.000 người dùng đồng thời trong giờ cao điểm; (2) triển khai tối thiểu 2 Application Server, có cân bằng tải hoặc dự phòng để vẫn hoạt động khi một Application Server gặp sự cố; (3) người dùng dùng ứng dụng điện thoại, nhân viên và quản trị viên dùng web hoặc máy tính để bàn; (4) bảo vệ thông tin cá nhân, lịch sử mượn và thanh toán; (5) dễ mở rộng thêm loại tài liệu, dịch vụ và thiết bị mới; (6) thiết kế theo Layered Architecture Pattern.',
 keys:['ứng dụng trên điện thoại','quét mã QR','web hoặc máy tính để bàn','xác thực thành viên','gửi thông báo','thanh toán','3.000 người dùng đồng thời','2 Application Server','dễ mở rộng','Layered Architecture Pattern'],
 tasks:[{k:'ctx', n:'Câu 1', p:3},{k:'alloc', n:'Câu 2', p:3, t:'Allocation view (front end và back end riêng)'},{k:'mod', n:'Câu 3A', p:3, grp:'c3', t:'Module view (Layered)'},{k:'cc', n:'Câu 3B', p:3, grp:'c3'},{k:'pres', n:'Câu 4', p:1}],
 context:{system:'Smart Library Management System', entities:[
   {n:'Student / Lecturer', kind:'person', in:['search, borrow, reserve, renew'], out:['book info, due dates, fines']},
   {n:'Librarian', kind:'person', in:['books, loans, returns'], out:['reports, book status']},
   {n:'Administrator', kind:'person', in:['users, settings'], out:['system status']},
   {n:'QR scanner / gate', kind:'device', in:['QR code, entry events'], out:['open gate signal']},
   {n:'Authentication service', kind:'system', in:['member verified'], out:['verify request']},
   {n:'Payment service', kind:'system', in:['payment result'], out:['fine payment request']},
   {n:'Notification service', kind:'system', out:['due date, reservation notices']}]},
 alloc:{title:'Allocation View – Smart Library System', nodes:[
   {id:'cli', x:105, y:110, w:170, kind:'client', n:'User devices', sw:['Mobile app (students)','Web, desktop (staff)']},
   {id:'qr', x:105, y:360, w:170, kind:'device', n:'QR scanners & gates', sw:['Scan QR, control entry']},
   {id:'lb', x:330, y:110, w:170, kind:'lb', n:'Load balancer', sw:['Distribute requests','Health check']},
   {id:'web', x:590, y:110, w:210, kind:'server', n:'Web server (front end)', sw:['Web UI for staff','Static files']},
   {id:'app', x:590, y:330, w:210, kind:'server', multi:1, n:'Application servers ×2 (back end)', sw:['REST API, business logic','Borrowing, reservation, fines']},
   {id:'db1', x:470, y:560, kind:'db', n:'DB server 1 (primary)', sw:['Books, members, loans']},
   {id:'db2', x:730, y:560, kind:'db', n:'DB server 2 (replica)', sw:['Copy of DB server 1']},
   {id:'auth', x:985, y:110, w:170, kind:'ext', n:'Authentication service', sw:['Verify members']},
   {id:'pay', x:985, y:260, w:170, kind:'ext', n:'Payment service', sw:['Pay fines']},
   {id:'msg', x:985, y:410, w:170, kind:'ext', n:'Notification service', sw:['Email, SMS, push']}],
  groups:[{label:'Database servers (2 servers)', ids:['db1','db2']},{label:'External systems', ids:['auth','pay','msg']}],
  links:[['cli','lb','HTTPS'],['lb','web','pages'],['lb','app','API'],['web','app','REST'],['qr','app','scan events'],['app','db1','SQL'],['db1','db2','replication','rep'],['app','auth','','api'],['app','pay','','api'],['app','msg','','api']],
  marks:{lb:'P', app:'PA', db2:'A'}},
 allocEx:[
  ['P','Front end and back end run on separate servers; the load balancer spreads 3,000 users over 2 application servers.','Front end và back end chạy trên server riêng; load balancer chia 3.000 người dùng cho 2 server ứng dụng.'],
  ['A','If one application server fails, the load balancer sends all requests to the other one; DB server 2 is a replica.','Một server ứng dụng hỏng thì load balancer chuyển hết yêu cầu sang server còn lại; DB server 2 là bản sao.']],
 module:{title:'Module View (Layered) – Smart Library System', layers:[
   {name:'1. Presentation Layer', mods:[{n:'Mobile App UI',r:['Search, borrow, history']},{n:'Staff Web / Desktop UI',r:['Books, loans, reports']},{n:'Admin UI'},{n:'Device Interface',r:['QR scanner, gate'],ext:1}]},
   {name:'2. Business Layer', mods:[{n:'Search & Catalog',r:['Books, e-documents'],ext:1},{n:'Borrowing & Return'},{n:'Reservation & Renewal'},{n:'Fine & Payment'},{n:'Member Management'},{n:'Report & Statistics'}]},
   {name:'3. Data Access Layer', mods:[{n:'Book Repository'},{n:'Member Repository'},{n:'Loan Repository'},{n:'Authentication Adapter'},{n:'Payment Adapter',ext:1},{n:'Notification Adapter'}]},
   {name:'4. Database & External Services', mods:[{n:'Library Database'},{n:'Authentication Service'},{n:'Payment Service'},{n:'Notification Service'}]}]},
 modEx:[
  ['M','A new document type is added in Search & Catalog, a new device in Device Interface, a new payment provider is a new adapter; each layer only uses the layer below, so other modules do not change.','Thêm loại tài liệu ở Search & Catalog, thêm thiết bị ở Device Interface, thêm nhà thanh toán là thêm adapter; mỗi tầng chỉ dùng tầng dưới nên module khác không đổi.']],
 cc:{title:'C&C View – Smart Library System', nodes:[
   {id:'mob', x:105, y:140, w:170, kind:'client', n:'Student Mobile App', sw:['Search, borrow']},
   {id:'staff', x:105, y:330, w:170, kind:'client', n:'Staff Web App', sw:['Loans, reports']},
   {id:'qr', x:105, y:530, w:170, kind:'device', n:'QR scanners & gates', sw:['Scan, open gate']},
   {id:'gw', x:330, y:250, w:170, kind:'comp', n:'API Gateway', sw:['Routing']},
   {id:'gate', x:330, y:530, w:170, kind:'comp', n:'Gate Control Service', sw:['Check QR codes']},
   {id:'mem', x:560, y:70, w:190, kind:'comp', n:'Member Service', sw:['Login, verify']},
   {id:'cat', x:560, y:190, w:190, kind:'comp', n:'Catalog Service', sw:['Search books']},
   {id:'loan', x:560, y:310, w:190, kind:'comp', n:'Loan Service', sw:['Borrow, reserve, renew']},
   {id:'fine', x:560, y:430, w:190, kind:'comp', n:'Fine & Payment Service', sw:['Late fees']},
   {id:'db', x:790, y:250, w:160, kind:'db', n:'Library Database', sw:['Books, loans']},
   {id:'not', x:790, y:560, w:180, kind:'comp', n:'Notification Service', sw:['Due date notices']},
   {id:'auth', x:985, y:70, w:170, kind:'ext', n:'Authentication service', sw:['University accounts']},
   {id:'pay', x:985, y:430, w:170, kind:'ext', n:'Payment service', sw:['Online payment']},
   {id:'sms', x:985, y:560, w:170, kind:'ext', n:'Email / SMS service', sw:['Send messages']}],
  groups:[],
  links:[['mob','gw','HTTPS / REST'],['staff','gw','HTTPS / REST'],['qr','gate','device API'],['gate','gw','REST'],['gw','mem','REST'],['gw','cat','REST'],['gw','loan','REST'],['gw','fine','REST'],['mem','db','SQL'],['cat','db','SQL'],['loan','db','SQL'],['fine','db','SQL'],['fine','not','message','async'],['mem','auth','','api'],['fine','pay','','api'],['not','sms','','api']]},
 ccEx:[
  ['C','Apps call the API Gateway over HTTPS / REST; QR scanners talk to the Gate Control Service; services use SQL to the database; payment and authentication use HTTPS APIs; notices are asynchronous messages.','App gọi API Gateway qua HTTPS / REST; máy quét QR nói chuyện với Gate Control Service; service dùng SQL tới CSDL; thanh toán và xác thực dùng HTTPS API; thông báo là message bất đồng bộ.']]
},

/* ============================================================ Đề giữa kỳ đề 2: ShopSmartS */
{id:'P7', title:'ShopSmartS – Online Shopping System', src:'Đề giữa kỳ (đề 2), phần tự luận 4 điểm',
 desc:'ShopSmartS is an online shopping system that allows customers to purchase products using a Web Browser or Mobile App. Customers can register, log in, browse products, search products, add new products, add products to a shopping cart, and place orders. Customers can make online payments through an external Payment Gateway. After an order is placed, the system checks product availability and updates the stock through an existing Inventory Database. The system sends order confirmation and delivery notifications through an external Email/SMS Service. The system sends delivery requests and receives delivery status from an external Delivery Service. The system must operate 24 hours a day, 7 days a week (24/7). The system must provide high availability and protect customer and order data. The system should support a large number of concurrent users; additional servers may be added when the number of users increases. The system should allow new payment methods and delivery services to be added without significantly changing existing functions. The system is deployed in a data center with 2 Web/Application Servers and 2 Database Servers. The two database servers maintain data replication for data safety and availability. Customers access ShopSmartS through the Internet.',
 descv:'ShopSmartS: khách mua hàng qua trình duyệt hoặc app; đăng ký, đăng nhập, xem, tìm, thêm sản phẩm mới, giỏ hàng, đặt hàng; thanh toán qua Payment Gateway ngoài; đặt hàng xong kiểm tra và cập nhật tồn kho qua Inventory Database có sẵn; gửi xác nhận và thông báo giao hàng qua Email/SMS Service; gửi yêu cầu giao hàng, nhận trạng thái từ Delivery Service. Chạy 24/7, sẵn sàng cao, bảo vệ dữ liệu khách và đơn; nhiều người dùng đồng thời, thêm server khi cần; thêm phương thức thanh toán, dịch vụ giao hàng không phải sửa nhiều. Triển khai trong data center với 2 Web/Application Server và 2 Database Server có replication; khách truy cập qua Internet.',
 keys:['add new products','Payment Gateway','existing Inventory Database','Email/SMS Service','Delivery Service','24/7','high availability','concurrent users','2 Web/Application Servers and 2 Database Servers','data replication','Internet'],
 tasks:[{k:'frspec', n:'1', p:1, t:'Functional requirement: "add new products" chi tiết'},{k:'cons', n:'2', p:1, t:'Constraints: Technical và Business / Organizational'},{k:'qa', n:'3', p:1, t:'Availability scenario chi tiết'},{k:'alloc', n:'4', p:1}],
 ptsNote:'Đề chỉ ghi phần tự luận 4 điểm, không ghi điểm từng câu; trang tạm chia mỗi câu 1 điểm.',
 frspec:{name:'Add new products', v:'Chức năng thêm sản phẩm mới. Vào: tên, mô tả, danh mục, giá, số lượng, ảnh. Xử lý: kiểm tra quyền, kiểm tra dữ liệu (giá > 0, mã không trùng), lưu sản phẩm, tạo bản ghi tồn kho trong Inventory Database. Ra: báo thành công kèm mã sản phẩm, hoặc báo lỗi ở ô sai. Tương tác: giao diện → module sản phẩm → CSDL sản phẩm và Inventory Database.', actor:'Administrator (or seller) through the web or mobile app',
  input:['Product name, description, category','Price, quantity in stock, images'],
  processing:['Check the user is logged in and has permission','Validate data: required fields, price > 0, product code not duplicated','Save the product in the product database','Create the stock record in the Inventory Database'],
  output:['Success message with the new product ID; the product appears in browse and search','Or an error message showing which field is wrong'],
  interactions:['Web / Mobile UI → Product module → Product database','Product module → Inventory Database (stock)','Search module reads the new product']},
 cons:[
  ['Technical','Must use the existing Inventory Database.','Phải dùng Inventory Database có sẵn.'],
  ['Technical','Must integrate with external Payment Gateway, Email/SMS Service and Delivery Service.','Phải tích hợp Payment Gateway, Email/SMS Service, Delivery Service bên ngoài.'],
  ['Technical','Deployed in a data center with 2 Web/Application Servers and 2 Database Servers, accessed through the Internet by web browser and mobile app.','Triển khai trong data center với 2 Web/Application Server và 2 Database Server, truy cập qua Internet bằng trình duyệt và app.'],
  ['Business / Organizational','Must operate 24 hours a day, 7 days a week.','Phải hoạt động 24/7.'],
  ['Business / Organizational','Must protect customer and order data (company policy and law).','Phải bảo vệ dữ liệu khách hàng và đơn hàng (chính sách công ty, luật).']],
 qa:[{attr:'Availability', e:['Hardware failure','One Web/Application Server crashes','Normal operation, 24/7, many users online','Web/Application Servers','The load balancer detects it by health check and sends all requests to the other server; administrator is alerted','Switch within 30 seconds; no order lost; availability 99.9% per year'], v:['Lỗi phần cứng','Một Web/Application Server bị sập','Vận hành bình thường, 24/7, nhiều người dùng','Các Web/Application Server','Load balancer phát hiện qua health check, chuyển hết yêu cầu sang server còn lại; báo quản trị viên','Chuyển trong 30 giây; không mất đơn; sẵn sàng 99,9% mỗi năm']}],
 alloc:{title:'Allocation View – ShopSmartS', nodes:[
   {id:'cli', x:105, y:150, w:170, kind:'client', n:'Customers (Internet)', sw:['Web browser','Mobile app']},
   {id:'lb', x:330, y:150, w:170, kind:'lb', n:'Load balancer', sw:['Health check, failover']},
   {id:'app', x:600, y:150, w:220, kind:'server', multi:1, n:'Web / Application servers ×2', sw:['Web UI, REST API','Product, order, payment']},
   {id:'db1', x:400, y:430, kind:'db', n:'DB server 1 (primary)', sw:['Customers, orders']},
   {id:'db2', x:640, y:430, kind:'db', n:'DB server 2 (replica)', sw:['Copy of DB server 1']},
   {id:'inv', x:870, y:430, w:160, kind:'db', n:'Inventory database', sw:['Existing system']},
   {id:'pay', x:985, y:60, w:170, kind:'ext', n:'Payment gateway', sw:['Online payment']},
   {id:'mail', x:985, y:175, w:170, kind:'ext', n:'Email / SMS service', sw:['Notifications']},
   {id:'del', x:985, y:290, w:170, kind:'ext', n:'Delivery service', sw:['Delivery status']}],
  groups:[{label:'Database servers (2 servers)', ids:['db1','db2']}],
  links:[['cli','lb','HTTPS'],['lb','app','requests'],['app','db1','SQL'],['db1','db2','replication','rep'],['app','inv','stock','api'],['app','pay','','api'],['app','mail','','api'],['app','del','','api']],
  marks:{lb:'A', app:'PA', db2:'A'}},
 allocEx:[
  ['P','The load balancer shares users between 2 Web/Application Servers; more servers can be added when users increase.','Load balancer chia người dùng cho 2 Web/Application Server; thêm server khi người dùng tăng.'],
  ['A','2 Web/Application Servers and 2 Database Servers with replication: one failure does not stop the shop, data is not lost.','2 Web/Application Server và 2 Database Server có replication: một máy hỏng không làm ngừng cửa hàng, không mất dữ liệu.']]
},

/* ============================================================ SCRS (ảnh tờ đề, phần đầu bị che) */
{id:'P8', title:'SCRS – Student Course Registration System', src:'Tờ đề nhặt được (phần đầu đề bị che trong ảnh)',
 desc:'The system must comply with the university\'s security and data-protection policies. Only authenticated users can access the system, and students can only view their own registration information. SCRS should support approximately 20,000 students and up to 3,000 concurrent users during registration periods. A registration request should normally receive a response within 3 seconds. The system must be available 24×7, except during scheduled maintenance. SCRS must be a web-based application and must integrate with the existing SIS and Payment System. The university prefers ASP.NET Core, Microsoft SQL Server, and REST APIs.',
 descv:'SCRS phải tuân thủ chính sách bảo mật và bảo vệ dữ liệu của trường; chỉ người đã xác thực mới truy cập, sinh viên chỉ xem thông tin đăng ký của mình. Khoảng 20.000 sinh viên, tối đa 3.000 người dùng đồng thời trong đợt đăng ký; mỗi yêu cầu đăng ký thường phản hồi trong 3 giây. Hoạt động 24×7 trừ lúc bảo trì. Phải là ứng dụng web, tích hợp với SIS và Payment System có sẵn. Trường ưu tiên ASP.NET Core, SQL Server, REST API.',
 keys:['security and data-protection policies','authenticated users','20,000 students','3,000 concurrent users','3 seconds','24×7','web-based application','existing SIS and Payment System','ASP.NET Core, Microsoft SQL Server, and REST APIs'],
 tasks:[{k:'fr', n:'1', t:'At least 6 functional requirements'},{k:'frspec', n:'1b', t:'Detailed specification for one FR'},{k:'qa', n:'2', t:'At least 3 quality attributes'},{k:'cons', n:'3', t:'At least 3 architectural constraints'},{k:'ctx', n:'4'},{k:'inter', n:'5'}],
 ptsNote:'Ảnh tờ đề không có điểm từng câu. Phần mô tả chức năng ở đầu đề bị che, nên các chức năng dưới đây suy ra từ tên hệ thống (đăng ký học phần).',
 fr:[
  ['FR1. The system shall let students and staff log in with their university account.','Cho sinh viên, nhân viên đăng nhập bằng tài khoản trường.'],
  ['FR2. The system shall let students view the course offerings and class sections.','Cho sinh viên xem các học phần và lớp mở.'],
  ['FR3. The system shall let students register for a class section.','Cho sinh viên đăng ký lớp học phần.'],
  ['FR4. The system shall let students drop or change a class during the registration period.','Cho sinh viên hủy hoặc đổi lớp trong đợt đăng ký.'],
  ['FR5. The system shall let students view only their own registration and timetable.','Cho sinh viên chỉ xem đăng ký và thời khóa biểu của mình.'],
  ['FR6. The system shall send tuition fees to the Payment System and show the payment status.','Gửi học phí sang Payment System và hiện trạng thái thanh toán.'],
  ['FR7. The system shall get student data from the SIS and send registration results back.','Lấy dữ liệu sinh viên từ SIS và gửi kết quả đăng ký về.'],
  ['FR8. The system shall let staff manage courses, sections and registration periods.','Cho nhân viên quản lý học phần, lớp và đợt đăng ký.']],
 frspec:{name:'Register for a class section', v:'Chức năng đăng ký lớp học phần. Vào: mã sinh viên, mã lớp. Xử lý: kiểm tra đợt đăng ký đang mở, điều kiện tiên quyết (lấy từ SIS), còn chỗ, trùng lịch, giới hạn tín chỉ; lưu vào SQL Server. Ra: xác nhận và thời khóa biểu mới trong 3 giây, hoặc lý do thất bại. Tương tác: trình duyệt, SIS, Payment System.', actor:'Student (logged in)',
  input:['Student ID (from login), class section code'],
  processing:['Check the registration period is open','Check prerequisites using data from the SIS','Check seats left, timetable conflict and credit limit','Save the registration in SQL Server and update seats'],
  output:['Confirmation and updated timetable within 3 seconds','Or a message with the reason it failed'],
  interactions:['Browser → SCRS (REST API)','SCRS → SIS (student data, prerequisites)','SCRS → Payment System (tuition fee)']},
 qa:[
  {attr:'Security', e:['A logged-in student','Tries to open another student\'s registration','Normal operation','Registration data','The request is refused and logged','100% refused; no data shown'], v:['Sinh viên đã đăng nhập','Cố mở đăng ký của sinh viên khác','Vận hành bình thường','Dữ liệu đăng ký','Từ chối và ghi nhật ký','Từ chối 100%; không lộ dữ liệu']},
  {attr:'Performance', e:['3,000 students','Send registration requests at the same time','Registration period (peak load)','SCRS servers','Requests are processed','Response within 3 seconds'], v:['3.000 sinh viên','Cùng gửi yêu cầu đăng ký','Đợt đăng ký (tải cao nhất)','Các server SCRS','Xử lý các yêu cầu','Phản hồi trong 3 giây']},
  {attr:'Availability', e:['Hardware','One application server fails','Normal operation, 24×7','Application servers','The other server takes over','Available 24×7 except scheduled maintenance; switch within 1 minute'], v:['Phần cứng','Một server ứng dụng hỏng','Vận hành bình thường, 24×7','Các server ứng dụng','Server còn lại thay thế','Sẵn sàng 24×7 trừ lúc bảo trì; chuyển trong 1 phút']}],
 cons:[
  ['Technical','Must be a web-based application.','Phải là ứng dụng web.'],
  ['Technical','Must integrate with the existing SIS and Payment System.','Phải tích hợp SIS và Payment System có sẵn.'],
  ['Technical','Should use ASP.NET Core, Microsoft SQL Server and REST APIs.','Nên dùng ASP.NET Core, SQL Server và REST API.'],
  ['Business','Must comply with the university\'s security and data-protection policies.','Phải tuân thủ chính sách bảo mật, bảo vệ dữ liệu của trường.']],
 context:{system:'SCRS', entities:[
   {n:'Student', kind:'person', in:['login, course selection'], out:['registration result, timetable']},
   {n:'Academic staff', kind:'person', in:['courses, sections, periods'], out:['registration reports']},
   {n:'SIS (existing)', kind:'system', in:['student data, prerequisites'], out:['registration results']},
   {n:'Payment System', kind:'system', in:['payment status'], out:['tuition fee request']}]},
 inter:[
  ['Student → SCRS','Login information, the chosen class sections (register or drop).','Thông tin đăng nhập, lớp học phần chọn đăng ký hoặc hủy.'],
  ['SIS → SCRS','Student profile, program and completed courses (to check prerequisites).','Hồ sơ sinh viên, chương trình, môn đã học (để kiểm tra điều kiện tiên quyết).'],
  ['Payment System → SCRS','Tuition payment status of each student.','Trạng thái đóng học phí của từng sinh viên.']]
}
];

/* Luyện riêng Context diagram (slide Context Diagram) */
window.CONTEXT_PRACTICE = [
 {id:'K1', title:'City Complaint Handling', desc:'Letters of complaint received from citizens are entered into a complaints master file by the City Clerk\'s office. The date, department code, and a complaint description are stored for each letter. Weekly reports are produced from the complaints master file and given to the City Manager: a department summary and a detail report of complaints.',
  descv:'Thư khiếu nại của dân được văn phòng thư ký nhập vào hệ thống; hàng tuần lập 2 báo cáo (tổng hợp theo phòng ban, chi tiết) cho Giám đốc thành phố.',
  context:{system:'Complaint Handling System', entities:[{n:'Citizen', kind:'person', in:['citizen complaint']},{n:'City Manager', kind:'person', out:['department summary','complaint detail report']}]},
  note:'Đáp án của thầy (slide 35). "Complaints master file" là kho dữ liệu nên KHÔNG vẽ.'},
 {id:'K2', title:'Campus Bookstore', desc:'The university\'s academic departments submit course, instructor, textbook and projected enrollment data to the bookstore on a textbook master list. The bookstore generates a purchase order sent to publishing companies. Book orders arrive with a packing slip, checked by the receiving department. Students fill out a book request with course information; when they pay they get a sales receipt.',
  descv:'Khoa gửi danh sách giáo trình; nhà sách gửi đơn đặt hàng cho nhà xuất bản; nhà xuất bản giao sách kèm phiếu đóng gói; sinh viên gửi yêu cầu mua, nhận hóa đơn.',
  context:{system:'Campus Bookstore System', entities:[{n:'Academic department', kind:'person', in:['textbook master list']},{n:'Publishing company', kind:'system', out:['purchase order'], in:['books, packing slip']},{n:'Student', kind:'person', in:['book request, payment'], out:['sales receipt']}]},
  note:'Receiving department là bộ phận bên trong nhà sách nên nằm trong hệ thống.'},
 {id:'K3', title:'Plant Science Office', desc:'A study is initiated by a researcher who submits a research proposal. After a panel review by scientists, the researcher submits a research plan and schedule. An FDA research permit request is sent to the Food and Drug Administration, which sends back a research permit. As the experiment progresses the researcher submits experimental notes; at the end, results are reported on an experimental histogram.',
  descv:'Nhà nghiên cứu nộp đề xuất, kế hoạch, ghi chép; hội đồng khoa học xét duyệt; gửi FDA xin giấy phép; cuối cùng báo cáo kết quả bằng biểu đồ.',
  context:{system:'Plant Science Office System', entities:[{n:'Researcher', kind:'person', in:['proposal, plan, notes'], out:['review result, histogram']},{n:'Panel of scientists', kind:'person', in:['review decision'], out:['proposal for review']},{n:'Food and Drug Administration', kind:'system', in:['research permit'], out:['permit request']}]}},
 {id:'K4', title:'Vending machine', desc:'A customer inserts money and selects a product; the machine checks the stock and the amount, dispenses the product and returns change. A maintenance operator refills products and collects money.',
  descv:'Khách bỏ tiền, chọn món; máy kiểm tra hàng và tiền, trả hàng và tiền thối. Nhân viên nạp hàng, thu tiền.',
  context:{system:'Vending Machine System', entities:[{n:'Customer', kind:'person', in:['money, selection'], out:['product, change']},{n:'Maintenance operator', kind:'person', in:['refill, collect request'], out:['money, sales report']}]}}
];

/* Câu 29 file Ôn tập: viết kịch bản cho hệ thống khai thuế */
window.TAX_SCENARIOS = {
 desc:'A web-based system for tax return. Users correct/change or add information related to their personal economy in order to compute how much tax they have to pay or get refunded from the state. The user interface shows a form of income/expense posts (cost of sales, rent, depreciation, office expenses…) with this year\'s and last year\'s values, help icons and Delete/Change actions.',
 descv:'Hệ thống khai thuế trực tuyến: người dùng sửa hoặc thêm thông tin tài chính cá nhân để tính thuế phải nộp hoặc được hoàn. Giao diện là bảng các khoản thu, chi với giá trị năm nay, năm trước, nút trợ giúp, Xóa, Sửa.',
 items:[
  {attr:'Usability', e:['First-time user','Wants to add a new expense post','Normal operation','Tax form user interface','Finds it in the "Add new item" list; help icons explain each field','Done within 2 minutes without support'], v:['Người dùng lần đầu','Muốn thêm một khoản chi mới','Vận hành bình thường','Giao diện tờ khai','Tìm thấy trong danh sách "Add new item"; nút trợ giúp giải thích từng ô','Xong trong 2 phút không cần hỗ trợ']},
  {attr:'Modifiability', e:['Developer','A new tax rule changes a deduction rate','Design time','Tax calculation rules','The rate is changed in the rule configuration only','Within 1 day; user interface not changed'], v:['Lập trình viên','Quy định mới đổi tỉ lệ khấu trừ','Lúc thiết kế','Quy tắc tính thuế','Chỉ sửa tỉ lệ trong cấu hình quy tắc','Trong 1 ngày; giao diện không đổi']},
  {attr:'Security', e:['Unauthorized person','Tries to view another person\'s tax return','Online','Tax return data','Requires electronic ID login, denies access, logs it','100% blocked; no data disclosed'], v:['Người không có quyền','Cố xem tờ khai của người khác','Trực tuyến','Dữ liệu tờ khai','Bắt đăng nhập bằng định danh điện tử, từ chối, ghi nhật ký','Chặn 100%; không lộ dữ liệu']}]
};

/* Cách ra đề 2 (file ôn tập 2026): architectural drivers và C&C view cho 4 đề giải mẫu.
   drv: [thuộc tính, câu yêu cầu trong đề, vì sao là driver, tiếng Việt] */
const ESS = id => window.ESSAYS.find(e => e.id === id);
Object.assign(ESS('P1'), {
 drv:[
  ['Availability','warn that the patient is in a life critical state and needs immediate help','The unit must keep running all the time; if it stops, no alarm is raised and the patient can die.','Thiết bị phải chạy liên tục; ngừng là không báo động được, nguy hiểm tính mạng.'],
  ['Performance','At given extreme values ... the unit will initiate an alarm','The alarm must be raised within about 1 second after a value goes over the limit.','Phải báo động trong khoảng 1 giây sau khi giá trị vượt ngưỡng.'],
  ['Modifiability','The hardware unit will use sensors from various vendors ... depending on the version of the unit','New sensors, input and output devices and a more expensive version must be added without changing the rest.','Phải thêm cảm biến, thiết bị vào ra, bản đắt tiền mà không sửa phần còn lại.']],
 cc:{title:'C&C View – HSMP', nodes:[
   {id:'sen', x:105, y:80, w:170, kind:'device', n:'Sensors', sw:['Pulse, blood pressure, temperature']},
   {id:'inp', x:105, y:400, w:170, kind:'device', n:'Buttons, keyboard, touch screen', sw:['Operator input']},
   {id:'acq', x:330, y:80, w:170, kind:'comp', n:'Sensor Reader', sw:['Reads signals']},
   {id:'ih', x:330, y:400, w:170, kind:'comp', n:'Input Handler', sw:['Limits, patient data']},
   {id:'mon', x:560, y:240, w:190, kind:'comp', n:'Alarm Controller', sw:['Compares values with limits']},
   {id:'db', x:560, y:480, w:170, kind:'db', n:'Patient & limit data', sw:['Local memory']},
   {id:'disp', x:790, y:80, w:180, kind:'comp', n:'Display & Sound Manager', sw:['Screen, printer, alarm sound']},
   {id:'smsm', x:790, y:400, w:180, kind:'comp', n:'SMS Manager', sw:['Expensive version only']},
   {id:'out', x:1000, y:80, w:150, kind:'device', n:'LCD, screen, printer, speaker', sw:['Output devices']},
   {id:'gsm', x:1000, y:400, w:150, kind:'ext', n:'SMS gateway', sw:['Sends SMS to nurses']}],
  groups:[],
  links:[['sen','acq','signals'],['acq','mon','values','async'],['inp','ih','key events'],['ih','mon','settings'],['mon','db','read / write'],['mon','disp','alarm, values'],['mon','smsm','alarm','async'],['disp','out','drive'],['smsm','gsm','','api']]},
 ccEx:[['C','Sensor values arrive as asynchronous events to the Alarm Controller; it calls the Display & Sound Manager directly and sends an alarm message to the SMS Manager, which uses the external SMS gateway.','Giá trị cảm biến đến Alarm Controller dạng sự kiện bất đồng bộ; nó gọi trực tiếp Display & Sound Manager và gửi message báo động cho SMS Manager, SMS Manager dùng SMS gateway bên ngoài.']]
});
Object.assign(ESS('P2'), {
 drv:[
  ['Performance','Students and lecturers log in to look up class schedules, exam schedules and study results','Thousands of students look up schedules and results at the same time before exams; answers must stay fast.','Hàng nghìn sinh viên cùng tra lịch, điểm trước kỳ thi; phải trả lời nhanh.'],
  ['Security','synchronize admission information and personal data ... check the tuition payment status','Personal data, study results and payment status must be protected; only the right person can see or change them.','Dữ liệu cá nhân, điểm, học phí phải được bảo vệ; chỉ người có quyền mới xem, sửa.'],
  ['Availability','support students and lecturers','The system is used every day by all students and lecturers, so it must keep working when one server fails.','Cả trường dùng hằng ngày nên một server hỏng vẫn phải chạy.'],
  ['Interoperability','connects to the national student database ... Bank A ... international e-library system','The system must exchange data with three external systems through their interfaces.','Phải trao đổi dữ liệu với 3 hệ thống ngoài qua giao diện của họ.']],
 cc:{title:'C&C View – Training Management System', nodes:[
   {id:'web', x:105, y:250, w:170, kind:'client', n:'Web browser', sw:['Students, lecturers, office']},
   {id:'cam', x:105, y:560, w:170, kind:'device', n:'Classroom cameras', sw:['Video']},
   {id:'gw', x:330, y:250, w:170, kind:'comp', n:'API Gateway', sw:['Login, routing']},
   {id:'att', x:330, y:560, w:170, kind:'comp', n:'Attendance Service', sw:['Face recognition']},
   {id:'mat', x:560, y:70, w:190, kind:'comp', n:'Learning Material Service', sw:['E-library links']},
   {id:'cur', x:560, y:310, w:190, kind:'comp', n:'Curriculum & Schedule Service', sw:['Timetables, exams']},
   {id:'res', x:560, y:190, w:190, kind:'comp', n:'Student & Result Service', sw:['Profiles, results']},
   {id:'tui', x:560, y:430, w:190, kind:'comp', n:'Tuition Service', sw:['Payment status']},
   {id:'db', x:790, y:310, w:160, kind:'db', n:'Training Database', sw:['SQL Server']},
   {id:'lib', x:1000, y:70, w:150, kind:'ext', n:'E-library', sw:['Third party']},
   {id:'nat', x:1000, y:190, w:150, kind:'ext', n:'National student DB', sw:['Ministry']},
   {id:'bank', x:1000, y:430, w:150, kind:'ext', n:'Bank A', sw:['Tuition']}],
  groups:[],
  links:[['web','gw','HTTPS / REST'],['cam','att','video stream'],['att','gw','REST'],['gw','mat','REST'],['gw','cur','REST'],['gw','res','REST'],['gw','tui','REST'],['cur','db','SQL'],['res','db','SQL'],['tui','db','SQL'],['mat','lib','','api'],['res','nat','','api'],['tui','bank','','api']]},
 ccEx:[['C','The browser calls the API Gateway over HTTPS / REST; services use SQL to the database; the national database, Bank A and the e-library are called through their APIs; cameras stream video to the Attendance Service.','Trình duyệt gọi API Gateway qua HTTPS / REST; service dùng SQL tới CSDL; CSDL quốc gia, Ngân hàng A, thư viện điện tử gọi qua API; camera truyền video cho Attendance Service.']]
});
Object.assign(ESS('P3'), {
 drv:[
  ['Security','validate the account number ... transaction information is entered via a key panel and also validated','Cards, PINs and transactions must be checked so no one can take money from another account.','Thẻ, mã PIN, giao dịch phải được kiểm tra để không ai lấy tiền tài khoản người khác.'],
  ['Availability','The system must accept a customer\'s ATM card','Customers use the ATM at any time; a lost link or crash must not lose money or a transaction.','Khách dùng ATM bất cứ lúc nào; mất kết nối hay sập không được làm mất tiền, mất giao dịch.'],
  ['Performance','retrieves the account information from a customer database and formats it for display or hardcopy','Statements and transfers must be answered within a few seconds while the customer waits.','Sao kê, chuyển tiền phải xong trong vài giây khi khách đứng chờ.']],
 cc:{title:'C&C View – ATM System', nodes:[
   {id:'card', x:105, y:150, w:170, kind:'device', n:'Card reader & key panel', sw:['Card, PIN, choices']},
   {id:'prn', x:105, y:400, w:170, kind:'device', n:'Screen & printer', sw:['Display, hardcopy']},
   {id:'ses', x:330, y:270, w:170, kind:'comp', n:'ATM Session Controller', sw:['Runs on the ATM']},
   {id:'auth', x:570, y:70, w:190, kind:'comp', n:'Authentication Service', sw:['Card and PIN']},
   {id:'stm', x:570, y:190, w:190, kind:'comp', n:'Statement Service', sw:['Display or print']},
   {id:'trf', x:570, y:310, w:190, kind:'comp', n:'Transfer Service', sw:['Cash transfers']},
   {id:'chq', x:570, y:430, w:190, kind:'comp', n:'Cheque Book Service', sw:['Collection slip']},
   {id:'acc', x:860, y:70, w:180, kind:'db', n:'Account numbers file', sw:['Valid accounts']},
   {id:'cus', x:860, y:250, w:180, kind:'db', n:'Customer database', sw:['Balances, history']},
   {id:'col', x:860, y:430, w:180, kind:'db', n:'Collection schedule log', sw:['Centers, dates']}],
  groups:[],
  links:[['card','ses','card, PIN'],['ses','prn','screens, slips'],['ses','auth','encrypted request'],['ses','stm',''],['ses','trf',''],['ses','chq',''],['auth','acc','read'],['stm','cus','read'],['trf','cus','update'],['chq','col','read']]},
 ccEx:[['C','The ATM Session Controller sends encrypted requests over the bank network to four services; each service reads or updates its own data store.','ATM Session Controller gửi yêu cầu mã hóa qua mạng ngân hàng tới 4 service; mỗi service đọc hoặc cập nhật kho dữ liệu của nó.']]
});
Object.assign(ESS('P4'), {
 drv:[
  ['Performance / Scalability','It must serve thousands of users during sale campaigns','Search and ordering must stay fast when thousands of users come at the same time.','Tìm kiếm, đặt hàng phải nhanh khi hàng nghìn người vào cùng lúc.'],
  ['Availability','place orders and pay online','Orders and payments must not be lost; the shop must keep selling when a server fails.','Không được mất đơn, mất thanh toán; một server hỏng vẫn bán được.'],
  ['Security','pay online by card, e-wallet or QR code','Card and customer data must be protected; card data is handled only by the payment gateway.','Bảo vệ dữ liệu thẻ và khách hàng; dữ liệu thẻ chỉ do cổng thanh toán xử lý.'],
  ['Modifiability','integrates with a payment gateway, a shipping service, an email service and an SMS service','New payment methods and shipping providers must be added without changing the order logic.','Thêm phương thức thanh toán, đơn vị giao hàng mà không sửa phần đặt hàng.']],
 cc:{title:'C&C View – Online Shopping System', nodes:[
   {id:'web', x:105, y:160, w:170, kind:'client', n:'Web browser', sw:['Customers, admins']},
   {id:'mob', x:105, y:340, w:170, kind:'client', n:'Mobile app', sw:['Customers']},
   {id:'gw', x:330, y:250, w:170, kind:'comp', n:'API Gateway', sw:['Login, routing']},
   {id:'cat', x:560, y:190, w:190, kind:'comp', n:'Product Catalog Service', sw:['Search, stock']},
   {id:'cus', x:560, y:310, w:190, kind:'comp', n:'Customer Service', sw:['Accounts, carts']},
   {id:'pay', x:560, y:70, w:190, kind:'comp', n:'Payment Service', sw:['Card, e-wallet, QR']},
   {id:'ord', x:560, y:430, w:190, kind:'comp', n:'Order Service', sw:['Orders, tracking']},
   {id:'db', x:790, y:310, w:160, kind:'db', n:'Shop Database', sw:['Products, orders']},
   {id:'not', x:790, y:560, w:180, kind:'comp', n:'Notification Service', sw:['Email, SMS, OTP']},
   {id:'pg', x:1000, y:70, w:150, kind:'ext', n:'Payment gateway', sw:['Card processing']},
   {id:'shp', x:1000, y:430, w:150, kind:'ext', n:'Shipping service', sw:['Delivery']},
   {id:'msg', x:1000, y:560, w:150, kind:'ext', n:'Email / SMS service', sw:['Send messages']}],
  groups:[],
  links:[['web','gw','HTTPS / REST'],['mob','gw','HTTPS / REST'],['gw','cat','REST'],['gw','cus','REST'],['gw','pay','REST'],['gw','ord','REST'],['cat','db','SQL'],['cus','db','SQL'],['ord','db','SQL'],['ord','not','order event','async'],['pay','pg','','api'],['ord','shp','','api'],['not','msg','','api']]},
 ccEx:[['C','Clients call the API Gateway over HTTPS / REST; services use SQL to the database; the Order Service sends events to the Notification Service through a message queue; external providers are called through their APIs.','Client gọi API Gateway qua HTTPS / REST; service dùng SQL tới CSDL; Order Service gửi sự kiện cho Notification Service qua hàng đợi; nhà cung cấp bên ngoài gọi qua API.']]
});

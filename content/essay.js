/* Tự luận 4 điểm: A FR 0,5 · B Constraints 0,5 · C QA scenarios 0,75 · D1 Module view 1 · D2 Allocation view 1 (hoặc Context diagram).
   Mỗi câu có [tiếng Anh, tiếng Việt]. Hình vẽ theo bố cục slide Lecture 4.2 (slide 19, 51) và bài giải HSMP trong file Ôn tập.
   alloc: x, y = tâm node (px, khung rộng 1100). Kiểu link: '' mũi tên yêu cầu, 'api' nét đứt hai chiều, 'rep' replication. */
window.ESSAY_PARTS = [
  {k:'fr', label:'A. Functional requirements', pts:'0,5đ', how:'Gạch chân các động từ trong đề. Mỗi chức năng 1 dòng "The system shall…", viết 5 dòng.'},
  {k:'cons', label:'B. Constraints', pts:'0,5đ', how:'2 dòng Technical (phần cứng, hệ thống có sẵn bắt buộc dùng) và 2 dòng Business (ngân sách, thời hạn, luật).'},
  {k:'qa', label:'C. Quality attribute scenarios', pts:'0,75đ', how:'3 kịch bản, mỗi kịch bản đủ 6 ô. Ô cuối luôn có con số.'},
  {k:'mod', label:'D1. Module view', pts:'1đ', how:'Vẽ các tầng từ trên xuống, mỗi tầng chứa các module, mũi tên "uses" đi xuống, có Legend. Viết 1 câu modifiability và 1 câu thuộc tính khác.'},
  {k:'alloc', label:'D2. Allocation view', pts:'1đ', how:'Vẽ Clients → Load balancer → Servers → Database (chính + bản sao), hệ thống ngoài bên phải, có Legend. Viết 1 câu performance và 1 câu availability.'},
  {k:'ctx', label:'D2. System context diagram (biến thể)', pts:'1đ', how:'Hệ thống là 1 hộp ở giữa, tác nhân ngoài xung quanh, mỗi mũi tên có nhãn dữ liệu. Không vẽ kho dữ liệu.'}
];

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
 module:{title:'Module view – HSMP', type:'packages', packages:[
   {id:'view', name:'View', col:0, row:0, parent:'User interface', kids:['LCD display','Screen','Printer','Sound'], red:1},
   {id:'ctrl', name:'Controller', col:1, row:0, parent:'Input', kids:['Buttons','Keyboard','Screen'], red:1},
   {id:'model', name:'Model', col:0, row:1, parent:'Patient', kids:['Pulse','BloodPressure','Temp']},
   {id:'sensor', name:'Sensor', col:1, row:1, dy:90, parent:'Sensor', kids:['Pulse','BloodPressure','Temp'], red:1},
   {id:'adv', name:'Advanced', col:0, row:2, kids:['WatchPersonnel','SMSManager']}],
  links:[['ctrl','view'],['view','model'],['ctrl','model'],['model','sensor'],['model','adv','«use»',1]]},
 modEx:[
  ['M','New input devices, output devices or sensors are added as new subclasses of Input, User interface or Sensor; the other packages do not change.','Thêm thiết bị vào, ra hoặc cảm biến mới = thêm lớp con của Input, User interface hoặc Sensor; các gói khác không đổi.'],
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

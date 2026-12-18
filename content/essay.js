/* Essay (Tự luận, 4 điểm): A FR 0.5 · B Constraints 0.5 · C QA scenarios 0.75 · D Module view 1 + Allocation view 1 (or System context).
   Diagram data is rendered by app.js. */
window.ESSAY_PARTS = [
  {k:'fr', label:'A. Functional requirements', pts:'0,5đ', how:[
    'Đọc đề, gạch chân mọi ĐỘNG TỪ mà một tác nhân làm với hệ thống (đăng nhập, tra cứu, đặt, thanh toán, gửi SMS…).',
    'Viết mỗi yêu cầu 1 dòng theo khuôn: "FR1. The system shall allow <actor> to <verb> <object>."',
    'Đủ 5–8 FR là chắc điểm; gom các chức năng nhỏ cùng loại vào 1 dòng. KHÔNG đưa con số thời gian/%, đó là QA.'],
   frame:'FR1. The system shall allow <actor> to <action> <object>.'},
  {k:'cons', label:'B. Constraints', pts:'0,5đ', how:[
    'Tìm các quyết định ĐÃ CHỐT SẴN trong đề: phần cứng bắt buộc, phải tích hợp hệ thống có sẵn, công nghệ, luật, ngân sách, thời hạn.',
    'Chia 2 nhóm và ghi nhãn: Technical constraint (kỹ thuật) và Business constraint (kinh doanh).',
    'Mỗi nhóm 2–3 dòng. Nếu đề ít dữ kiện, ghi "Assumption:" rồi đặt giả định hợp lý.'],
   frame:'Technical: The system must <use/integrate with> …  ·  Business: The system must be delivered within … / budget …'},
  {k:'qa', label:'C. Quality attribute scenarios', pts:'0,75đ', how:[
    'Chọn 2–3 thuộc tính quan trọng nhất của đề (thường: Availability, Performance, Modifiability, Security).',
    'Mỗi kịch bản viết đủ 6 phần: Source · Stimulus · Environment · Artifact · Response · Response measure (phải có CON SỐ).',
    'Kết bằng 1 câu tổng hợp: "<Source> <stimulus> during <environment>; the <artifact> <response> within <measure>."'],
   frame:'Source | Stimulus | Environment | Artifact | Response | Response measure'},
  {k:'mod', label:'D1. Module view (chứng minh Modifiability)', pts:'1đ', how:[
    'Vẽ theo tầng: Presentation → Application/Business modules → Data access → External interfaces; mũi tên <<use>> chỉ đi xuống.',
    'Mỗi module 1 hộp, ghi 2–3 trách nhiệm. Những chỗ HAY ĐỔI (thiết bị, cổng thanh toán, kênh thông báo) phải nằm sau một INTERFACE riêng.',
    'Viết 3 câu giải thích: thay đổi X chỉ sửa module Y (low coupling, high cohesion, information hiding) → modifiability; thêm 1 thuộc tính khác (reusability / testability).'],
   frame:'To add a new <thing>, we only add a new class implementing <Interface> in <Module>; other modules do not change.'},
  {k:'alloc', label:'D2. Allocation view (Performance + Availability)', pts:'1đ', how:[
    'Vẽ các NODE phần cứng (client, load balancer, ≥2 application server, database primary + replica, external systems) và ghi phần mềm chạy trên mỗi node.',
    'Performance: load balancer chia tải cho nhiều server, cache, tách server CSDL, xử lý bất đồng bộ (message queue).',
    'Availability: dư thừa (≥2 server, CSDL replica), heartbeat/ping-echo phát hiện hỏng, failover tự động → không có điểm hỏng đơn lẻ.'],
   frame:'Performance: … load balancer distributes requests to N servers …  ·  Availability: if one server fails, … takes over within … seconds.'},
  {k:'ctx', label:'D (biến thể). System context diagram', pts:'1đ', how:[
    'Hệ thống = 1 hộp ở GIỮA (hộp đen, không vẽ bên trong, KHÔNG vẽ kho dữ liệu).',
    'Xung quanh: tác nhân ngoài = người (sinh viên, quản trị…), hệ thống khác (ngân hàng, cổng SMS…), thiết bị (camera, cảm biến…).',
    'Mỗi mũi tên có NHÃN dữ liệu và chiều rõ ràng (vào hệ thống / ra khỏi hệ thống).'],
   frame:'Entity —(data in)→ [ System ] —(data out)→ Entity'}
];

window.ESSAYS = [
/* ================================================================ HSMP */
{id:'P1', title:'HSMP – Theo dõi sức khỏe bệnh nhân (Hoan Mỹ)', src:'Đề mẫu trong file Ôn tập', tag:'Thiết bị nhúng · Availability + Modifiability',
 desc:'The HSMP hardware unit is used at Hoan My hospitals to monitor the health of patients. The unit receives signals from various sensors e.g. temperature, blood pressure and pulse, which will be displayed on an LCD display, a screen or printed out on an on-device mini printer. The unit can be operated by buttons, a keyboard or a touch-based screen, depending on the version of the unit the customer buys. The operator can set values for when alarms should be fired off and enter data about the patient. The hardware unit will use sensors from various vendors. At given extreme values specified by the operator or by default values, the unit will initiate an alarm using text or symbols on the screen and high sound to warn that the patient is in a life critical state and needs immediate help. A more expensive version of the unit will also notify nurses or doctors by sending an SMS to registered cell phone numbers.',
 descv:'Máy HSMP theo dõi bệnh nhân: nhận tín hiệu cảm biến (nhiệt độ, huyết áp, mạch), hiển thị trên LCD/màn hình hoặc in ra máy in mini. Điều khiển bằng nút, bàn phím hoặc màn hình cảm ứng tùy phiên bản. Người vận hành đặt ngưỡng báo động, nhập thông tin bệnh nhân. Cảm biến từ nhiều hãng. Khi vượt ngưỡng → báo động bằng chữ/ký hiệu và âm thanh lớn. Bản đắt tiền gửi thêm SMS cho y tá/bác sĩ.',
 keys:['various sensors','LCD display, a screen or printed','buttons, a keyboard or a touch-based screen','sensors from various vendors','life critical state','expensive version','SMS'],
 fr:[
  'FR1. The system shall read signals (temperature, blood pressure, pulse) from the connected sensors continuously.',
  'FR2. The system shall display the measured values on the output device (LCD display, screen) or print them on the mini printer.',
  'FR3. The system shall allow the operator to set alarm threshold values (or use default values).',
  'FR4. The system shall allow the operator to enter and update patient data.',
  'FR5. The system shall raise an alarm with text or symbols on the screen and a high sound when a value exceeds the threshold.',
  'FR6. The system (expensive version) shall send an SMS to registered nurse or doctor phone numbers when an alarm is raised.',
  'FR7. The system shall allow the operator to register and manage the phone numbers for SMS notification.'],
 cons:[
  ['Technical','The system runs on a dedicated hardware unit (embedded device) with limited memory and processing power.'],
  ['Technical','It must support sensors from various vendors and different input (buttons, keyboard, touch screen) and output devices (LCD, screen, mini printer).'],
  ['Technical','The SMS feature requires a GSM modem or an SMS gateway of a mobile network operator.'],
  ['Business','The product is sold in several versions (basic and expensive) built from one code base.'],
  ['Business','As a medical device it must comply with health care regulations and safety standards.']],
 qa:[
  {attr:'Availability', src:'An internal fault (software crash) in the monitoring process', stim:'The monitoring process stops responding', env:'Normal operation while monitoring a patient', art:'HSMP monitoring software', resp:'The watchdog detects the fault by heartbeat, restarts the process and raises an alarm if restart fails', meas:'Fault detected within 2 seconds and service restored within 5 seconds; availability 99.999%'},
  {attr:'Modifiability', src:'Developer', stim:'Wants to add support for a new sensor type from a new vendor', env:'Design time', art:'Sensor module', resp:'A new sensor driver class is added behind the Sensor interface without changing other modules', meas:'Done within 2 person-days, only 1 module changed'},
  {attr:'Performance', src:'Pulse sensor', stim:'Sends a value above the alarm threshold', env:'Normal operation with all sensors active', art:'Alarm manager', resp:'The alarm (sound and screen) is triggered and the SMS is sent', meas:'Alarm within 1 second, SMS sent within 10 seconds'}],
 pattern:'Model-View-Controller (I/O variations) + Layered; tactics: heartbeat / ping-echo (detect), restart and exception handling (recover), interface-based sensor drivers (modifiability).',
 module:{title:'Module view – HSMP', layers:[
   {name:'View (Output)', mods:[{n:'UI Manager', r:['Render values and alarms']},{n:'LCD Display',r:['Output driver'],ext:1},{n:'Screen',r:['Output driver'],ext:1},{n:'Printer',r:['Print report'],ext:1},{n:'Sound',r:['Alarm sound'],ext:1}]},
   {name:'Controller (Input)', mods:[{n:'Input Manager',r:['Handle operator commands']},{n:'Buttons',r:['Input driver'],ext:1},{n:'Keyboard',r:['Input driver'],ext:1},{n:'Touch Screen',r:['Input driver'],ext:1}]},
   {name:'Model', mods:[{n:'Patient',r:['Patient data']},{n:'Alarm Manager',r:['Thresholds','Check values']},{n:'Measurement',r:['Pulse, BloodPressure, Temperature']}]},
   {name:'Sensor & Advanced', mods:[{n:'Sensor Interface',r:['Common API for all vendors']},{n:'Pulse / BP / Temp Driver',r:['Vendor specific'],ext:1},{n:'SMS Manager',r:['Send SMS (expensive version)'],ext:1},{n:'Watch Personnel',r:['Registered phone numbers']}]}],
   note:'Hộp viền đứt = điểm mở rộng (thay/cắm thêm mà không sửa module khác).'},
 modExplain:[
  'Modifiability: input devices, output devices and sensors are hidden behind the Input Manager, UI Manager and Sensor Interface; adding a touch screen or a new vendor sensor only adds one driver class (low coupling, information hiding).',
  'The expensive version only adds the SMS Manager module (configuration file decides if it is loaded: defer binding time), so both versions share the same Model.',
  'Other attribute – Reusability/Testability: the Model does not depend on any device, so it can be reused in all versions and tested with simulated sensors.'],
 alloc:{title:'Allocation (deployment) view – HSMP', nodes:[
   {id:'sen', col:0, kind:'device', n:'Sensors', sw:['Pulse, Blood pressure, Temperature']},
   {id:'in', col:0, kind:'device', n:'Input devices', sw:['Buttons / Keyboard / Touch']},
   {id:'unit', col:1, kind:'server', n:'HSMP main board (CPU)', sw:['Sensor drivers','Alarm Manager (highest priority task)','UI / Input Manager','Patient data (flash)']},
   {id:'wd', col:1, kind:'server', n:'Watchdog hardware unit', sw:['Heartbeat monitor','Restart logic']},
   {id:'out', col:2, kind:'device', n:'Output devices', sw:['LCD / Screen / Printer / Speaker']},
   {id:'gsm', col:2, kind:'ext', n:'GSM modem → SMS gateway', sw:['Send SMS to nurse / doctor phones']}],
  links:[['sen','unit','signals'],['in','unit','commands'],['unit','out','values, alarm'],['unit','wd','heartbeat',1],['unit','gsm','SMS',1]]},
 allocExplain:[
  'Performance: the Alarm Manager runs as the highest-priority task on the main board, separate from printing and display tasks, so an alarm is raised within 1 second even when the printer is busy.',
  'Availability: an external watchdog unit listens for the heartbeat of the main software; if the heartbeat stops it restarts the software, and if the restart fails it fires a hardware alarm. Patient data and thresholds are stored in flash memory so they survive a restart.'],
 context:{system:'HSMP Unit', entities:[
   {n:'Sensors', kind:'device', in:['temperature, blood pressure, pulse signals']},
   {n:'Operator (nurse)', kind:'person', in:['patient data, alarm thresholds, commands'], out:['displayed values, alarm']},
   {n:'Printer', kind:'device', out:['printed report']},
   {n:'Nurse / Doctor phone', kind:'person', out:['alarm SMS']},
   {n:'SMS gateway (mobile operator)', kind:'system', out:['SMS request'], in:['delivery status']}]}
},

/* ================================================================ University */
{id:'P2', title:'Hệ thống Quản lý đào tạo – Trường Đại học X', src:'Bài tập cuối slide Context Diagram', tag:'Web nhiều tích hợp · Performance + Availability + Security',
 desc:'University X deploys a Training Management System to support students and lecturers: (1) Students and lecturers log in to look up class schedules, exam schedules and study results. (2) The Training Office manages curricula, assigns lecturers and creates timetables. (3) The system connects to the national student database (managed by the Ministry of Education) to synchronize admission information and personal data. (4) The system connects to Bank A to check the tuition payment status of students. (5) The system is linked with an international e-library system (third party) to provide learning materials to students. (6) Automatic attendance via cameras.',
 descv:'Trường ĐH X triển khai hệ thống Quản lý đào tạo: sinh viên, giảng viên đăng nhập tra cứu lịch học, lịch thi, kết quả; Phòng đào tạo quản lý chương trình, phân công giảng viên, lập thời khóa biểu; kết nối CSDL quốc gia về sinh viên (Bộ GD); kết nối Ngân hàng A kiểm tra học phí; liên thông thư viện điện tử quốc tế; điểm danh tự động qua camera.',
 keys:['log in','look up','manages curricula','national student database','Bank A','e-library','cameras'],
 fr:[
  'FR1. The system shall allow students and lecturers to log in with their accounts.',
  'FR2. The system shall allow students and lecturers to view class schedules, exam schedules and study results.',
  'FR3. The system shall allow the Training Office to manage curricula, assign lecturers to courses and create timetables.',
  'FR4. The system shall synchronize admission information and personal data with the national student database.',
  'FR5. The system shall check the tuition payment status of students with Bank A.',
  'FR6. The system shall let students search and open learning materials from the international e-library.',
  'FR7. The system shall record attendance automatically from classroom camera images.'],
 cons:[
  ['Technical','Must integrate with the national student database of the Ministry of Education through its provided interface.'],
  ['Technical','Must integrate with Bank A payment-status service and the third-party e-library API (their protocols cannot be changed).'],
  ['Technical','Attendance must use the existing classroom cameras.'],
  ['Business','Must comply with personal data protection regulations for student data.'],
  ['Business','Must be ready before the start of the next semester within the university budget.']],
 qa:[
  {attr:'Performance', src:'20,000 students', stim:'Log in and view exam schedules at the same time', env:'Peak load in the exam registration week', art:'Web and application servers', resp:'The system processes all requests', meas:'95% of requests answered within 2 seconds'},
  {attr:'Availability', src:'Hardware', stim:'One application server crashes', env:'Normal operation during the semester', art:'Application server cluster', resp:'The load balancer detects the failure and sends requests to the other servers; users keep working', meas:'Failover within 30 seconds, no data lost, 99.9% availability per year'},
  {attr:'Security', src:'An unauthorized external user', stim:'Tries to change study results', env:'Online, normal operation', art:'Study result data', resp:'The system rejects the request (authentication and authorization) and records the attempt in the audit log', meas:'100% of unauthorized changes blocked, administrator notified within 1 minute'}],
 pattern:'Multi-tier (client – web – application – database) with Layered modules; integration adapters for external systems (Broker / Service-Oriented).',
 module:{title:'Module view – Training Management System', layers:[
   {name:'Presentation', mods:[{n:'Student Portal',r:['Schedules, results']},{n:'Lecturer Portal',r:['Classes, attendance']},{n:'Training Office UI',r:['Curricula, timetable']}]},
   {name:'Business', mods:[{n:'Authentication',r:['Login, roles']},{n:'Schedule Management',r:['Timetable, exam schedule']},{n:'Curriculum & Assignment',r:['Programs, lecturers']},{n:'Result Management',r:['Grades, transcripts']},{n:'Attendance',r:['Face recognition result']},{n:'Tuition',r:['Payment status']}]},
   {name:'Data access', mods:[{n:'Student Repository'},{n:'Course Repository'},{n:'Result Repository'}]},
   {name:'Integration (adapters)', mods:[{n:'National DB Adapter',r:['Sync admission data'],ext:1},{n:'Bank Adapter',r:['Tuition status'],ext:1},{n:'E-library Adapter',r:['Search materials'],ext:1},{n:'Camera Adapter',r:['Receive images'],ext:1}]}],
   note:'Mỗi hệ thống ngoài nằm sau một Adapter riêng.'},
 modExplain:[
  'Modifiability: each external system is accessed only through its own adapter interface; if the university changes from Bank A to Bank B, only the Bank Adapter is replaced and the Tuition module is unchanged.',
  'Layers use only the layer below (Presentation → Business → Data access), so changing the database or the user interface affects one layer only (high cohesion, low coupling).',
  'Other attribute – Testability: adapters can be replaced by mock objects to test business modules without connecting to the real bank or ministry.'],
 alloc:{title:'Allocation (deployment) view – Training Management System', nodes:[
   {id:'cli', col:0, kind:'client', n:'Clients', sw:['Web browser','Mobile app']},
   {id:'cam', col:0, kind:'device', n:'Classroom cameras', sw:['Image stream']},
   {id:'lb', col:1, kind:'lb', n:'Load balancer', sw:['HTTPS termination','Health check']},
   {id:'app', col:2, kind:'server', n:'Application servers ×2', sw:['Portals','Business modules','Adapters'], multi:1},
   {id:'att', col:2, kind:'server', n:'Attendance server', sw:['Face recognition','Message queue consumer']},
   {id:'db', col:3, kind:'db', n:'Database primary + replica', sw:['Student, course, result data','Replication']},
   {id:'cache', col:3, kind:'db', n:'Cache server', sw:['Schedules, timetables']},
   {id:'ext', col:4, kind:'ext', n:'External systems', sw:['National student DB','Bank A','E-library']}],
  links:[['cli','lb','HTTPS'],['lb','app','requests'],['cam','att','images'],['app','db','SQL'],['app','cache','read'],['att','db','attendance'],['app','ext','API calls',1]]},
 allocExplain:[
  'Performance: the load balancer spreads requests over two (or more) application servers; frequently read data (schedules, timetables) are cached; heavy face recognition runs on its own server so it does not slow down the portals.',
  'Availability: there is no single point of failure – the load balancer checks server health (ping/echo) and removes a failed server; the database has a replica that takes over if the primary fails.'],
 context:{system:'Training Management System', entities:[
   {n:'Student', kind:'person', in:['login, requests'], out:['schedules, exam schedules, results, materials']},
   {n:'Lecturer', kind:'person', in:['login, grades'], out:['class lists, schedules']},
   {n:'Training Office', kind:'person', in:['curricula, lecturer assignment, timetable'], out:['reports']},
   {n:'National student DB (Ministry)', kind:'system', in:['admission and personal data'], out:['updated student data']},
   {n:'Bank A', kind:'system', in:['tuition payment status'], out:['status request']},
   {n:'International e-library', kind:'system', in:['learning materials'], out:['search request']},
   {n:'Classroom camera', kind:'device', in:['face images']}]}
},

/* ================================================================ ATM */
{id:'P3', title:'ATM – Econ MiniBank', src:'Practice 4, slide Context Diagram', tag:'Thiết bị + ngân hàng · Security + Availability + Performance',
 desc:'Your client, Econ MiniBank, requests a simple ATM system. The system must accept a customer\'s ATM card via a card reader and validate the account number using an account numbers file. The customer\'s transaction information is entered via a key panel and also validated. For valid account holders issuing valid transactions, the system determines the transaction type: display of account statement, hardcopy of account statement, cash transfers and requests for cheque book. For account statement requests, the system retrieves the account information from a customer database and formats it for display or hardcopy. For cash transfer requests, the cash amount and the transferee\'s account number must be specified. For cheque book requests, the system uses the account number to determine the collection center and collection date from a collection schedule log and prints a collection slip.',
 descv:'ATM cho Econ MiniBank: nhận thẻ qua đầu đọc, kiểm tra số tài khoản; khách nhập giao dịch qua bàn phím; loại giao dịch: xem sao kê, in sao kê, chuyển tiền, yêu cầu sổ séc (in phiếu nhận với trung tâm và ngày nhận).',
 keys:['card reader','key panel','account statement','cash transfers','cheque book','customer database','prints a collection slip'],
 fr:[
  'FR1. The system shall read the customer\'s ATM card and validate the account number.',
  'FR2. The system shall let the customer enter a transaction on the key panel and validate it.',
  'FR3. The system shall display the account statement on screen or print it as a hardcopy.',
  'FR4. The system shall transfer cash to a transferee account after the amount and account number are entered.',
  'FR5. The system shall accept a cheque book request and print a collection slip with the collection center and date.',
  'FR6. The system shall eject the card and print a receipt at the end of the session.'],
 cons:[
  ['Technical','Must use the bank\'s existing card reader, key panel, screen and printer hardware.'],
  ['Technical','Must use the existing customer database, account numbers file and collection schedule log of the bank.'],
  ['Business','Must follow banking security regulations (card and PIN protection, audit trail).'],
  ['Business','"Simple" ATM: limited budget, only the four listed transaction types in the first release.']],
 qa:[
  {attr:'Security', src:'An attacker with a stolen card', stim:'Enters wrong PIN codes repeatedly', env:'Normal operation, ATM online', art:'Authentication service', resp:'The system blocks the card after 3 wrong attempts, keeps the card and logs the event', meas:'100% of cards blocked after the third attempt; event reported to the bank within 1 minute'},
  {attr:'Availability', src:'Network', stim:'The connection between the ATM and the bank server is lost', env:'Normal operation', art:'ATM communication channel', resp:'The ATM detects the loss (heartbeat), shows "temporarily out of service", rolls back any unfinished transfer and reconnects automatically', meas:'Detected within 5 seconds, no money lost, ATM available 99.9% of the time'},
  {attr:'Performance', src:'Customer', stim:'Requests an account statement', env:'Normal load (many ATMs in use)', art:'Bank transaction server', resp:'The statement is retrieved and displayed', meas:'Within 3 seconds'}],
 pattern:'Client-Server (ATM client – bank server) + Layered inside the server.',
 module:{title:'Module view – ATM system', layers:[
   {name:'ATM client (presentation & devices)', mods:[{n:'Session Controller',r:['Card in → menu → card out']},{n:'Card Reader Driver',ext:1},{n:'Key Panel Driver',ext:1},{n:'Screen / Printer Driver',ext:1}]},
   {name:'Business (bank server)', mods:[{n:'Authentication',r:['Validate card, PIN']},{n:'Transaction Manager',r:['Choose transaction type']},{n:'Statement Service'},{n:'Transfer Service'},{n:'Cheque Book Service'}]},
   {name:'Data access', mods:[{n:'Account Repository',r:['Account numbers file']},{n:'Customer Repository',r:['Customer database']},{n:'Collection Schedule Repository'}]}],
   note:'Mỗi loại giao dịch là 1 module (Transaction interface) → thêm loại mới không sửa loại cũ.'},
 modExplain:[
  'Modifiability: every transaction type implements the same Transaction interface, so adding a new type (for example cash withdrawal) means adding one new service module; device drivers hide the hardware, so a new card reader model only changes its driver.',
  'Other attribute – Security: only the Authentication module accesses PIN data, so security checks are in one place and easy to review.'],
 alloc:{title:'Allocation (deployment) view – ATM system', nodes:[
   {id:'atm', col:0, kind:'client', n:'ATM machine', sw:['Session Controller','Device drivers']},
   {id:'net', col:1, kind:'lb', n:'Secure bank network', sw:['Encrypted channel (VPN)','Heartbeat']},
   {id:'app', col:2, kind:'server', n:'Bank transaction servers ×2', sw:['Authentication','Transaction services'], multi:1},
   {id:'db', col:3, kind:'db', n:'Bank database primary + replica', sw:['Accounts, customers, collection log']}],
  links:[['atm','net','encrypted messages'],['net','app','transactions'],['app','db','SQL']]},
 allocExplain:[
  'Performance: the ATM only handles the user interface and devices; account processing runs on powerful central servers close to the database, and two servers share the load from many ATMs.',
  'Availability: two transaction servers (active redundancy) and a database replica; heartbeat between ATM and server detects a broken link, and transactions are atomic so a failure rolls back without losing money.'],
 context:{system:'ATM System', entities:[
   {n:'Customer', kind:'person', in:['ATM card, PIN, transaction request'], out:['statement display, receipt, collection slip, card']},
   {n:'Customer database', kind:'system', in:['account information'], out:['account query']},
   {n:'Bank (transfer)', kind:'system', in:['transfer result'], out:['transfer request']},
   {n:'Collection schedule log', kind:'system', in:['collection center and date']}],
  note:'Theo slide, kho dữ liệu KHÔNG vẽ; nếu CSDL thuộc hệ thống khác của ngân hàng thì vẽ như một hệ thống ngoài.'}
},

/* ================================================================ Online shop */
{id:'P4', title:'Hệ thống bán hàng trực tuyến (Shopping Online)', src:'Ví dụ trong slide Module/Allocation View', tag:'Thương mại điện tử · Performance + Availability + Modifiability',
 desc:'An online shopping system lets customers register, browse and search products, add products to a cart, place orders and pay online by card, e-wallet or QR code. Customers receive order confirmation by email and SMS (OTP) and can track shipping. Administrators manage products, categories, stock and orders. The system integrates with a payment gateway, a shipping service, an email service and an SMS service. It must serve thousands of users during sale campaigns.',
 descv:'Web bán hàng: khách đăng ký, xem/tìm sản phẩm, giỏ hàng, đặt hàng, thanh toán thẻ/ví/QR; nhận email, SMS OTP; theo dõi vận chuyển. Quản trị viên quản lý sản phẩm, danh mục, tồn kho, đơn hàng. Tích hợp cổng thanh toán, vận chuyển, email, SMS. Phải chịu hàng nghìn người khi khuyến mãi.',
 keys:['register','search products','cart','pay online','email and SMS','track shipping','thousands of users'],
 fr:[
  'FR1. The system shall allow customers to register, log in and manage their profile and addresses.',
  'FR2. The system shall allow customers to browse, search and view product details.',
  'FR3. The system shall allow customers to manage a shopping cart and place orders.',
  'FR4. The system shall allow customers to pay by card, e-wallet or QR code through the payment gateway.',
  'FR5. The system shall send order confirmations by email and OTP codes by SMS.',
  'FR6. The system shall allow customers to track the shipping status of their orders.',
  'FR7. The system shall allow administrators to manage products, categories, stock and orders.'],
 cons:[
  ['Technical','Must integrate with the third-party payment gateway, shipping, email and SMS providers through their APIs.'],
  ['Technical','Web front end must run on common browsers and a mobile app (Android, iOS).'],
  ['Business','Must be launched before the next sale campaign with a limited budget.'],
  ['Business','Card payment must comply with payment security standards (the card data is handled by the gateway).']],
 qa:[
  {attr:'Performance', src:'5,000 customers', stim:'Search products and place orders at the same time', env:'Peak load during a flash sale', art:'Web and application servers', resp:'All requests are processed', meas:'Average response time under 2 seconds'},
  {attr:'Availability', src:'Hardware', stim:'The primary database server fails', env:'Normal operation', art:'Database', resp:'The replica database is promoted to primary and the service continues', meas:'Switch within 1 minute, no committed order lost, availability 99.95%'},
  {attr:'Modifiability', src:'Product manager', stim:'Requests a new payment method (a new e-wallet)', env:'Design time', art:'Payment module', resp:'A new payment adapter is added and deployed without changing order code', meas:'Within 3 person-days, only the Payment module changed'}],
 pattern:'Layered modules + Multi-tier deployment; message queue (Publish-Subscribe) for notifications.',
 module:{title:'Module view – Shopping Online', layers:[
   {name:'1. Presentation', mods:[{n:'Web UI'},{n:'Mobile App'},{n:'Public APIs'}]},
   {name:'2. API Gateway', mods:[{n:'Request Routing'},{n:'Authentication'},{n:'Rate Limiting'},{n:'Logging'}]},
   {name:'3. Business', mods:[{n:'Customer',r:['Registration, profile']},{n:'Product Catalog',r:['Search, details']},{n:'Order Management',r:['Cart, order, history']},{n:'Payment',r:['Payment methods'],ext:1},{n:'Inventory',r:['Stock, reservation']},{n:'Notification',r:['Email, SMS, push'],ext:1}]},
   {name:'4. Data & Infrastructure', mods:[{n:'User Data'},{n:'Product Data'},{n:'Order Data'},{n:'Payment Data'},{n:'Message Queue'}]},
   {name:'5. External services', mods:[{n:'Payment Gateway',ext:1},{n:'Shipping Service',ext:1},{n:'Email / SMS Service',ext:1}]}],
   note:'Giống hình mẫu của thầy: 5 tầng, mũi tên Provides/Uses đi xuống.'},
 modExplain:[
  'Modifiability: each business module encapsulates related responsibilities and is used only through its interface; a new payment method is one new adapter inside the Payment module behind the PaymentService interface, Order Management is not changed.',
  'Notifications are sent through the message queue (publish-subscribe), so a new channel (push notification) is added by a new subscriber without changing the order code.',
  'Other attribute – Reusability: Product Catalog and Customer modules are reused by the Web UI, the Mobile App and the Public APIs.'],
 alloc:{title:'Allocation (deployment) view – Shopping Online', nodes:[
   {id:'cli', col:0, kind:'client', n:'Clients', sw:['Browser','Mobile app']},
   {id:'lb', col:1, kind:'lb', n:'Load balancer', sw:['Distribute traffic','Health check']},
   {id:'web', col:2, kind:'server', n:'Web / application servers ×N', sw:['Nginx, front end','Back end services'], multi:1},
   {id:'mq', col:2, kind:'server', n:'Message queue server', sw:['Order events','Notification worker']},
   {id:'db', col:3, kind:'db', n:'DB server 1 (primary) ↔ DB server 2 (replica)', sw:['MySQL / PostgreSQL','Replication']},
   {id:'cache', col:3, kind:'db', n:'Cache server', sw:['Product catalog, sessions']},
   {id:'ext', col:4, kind:'ext', n:'External systems', sw:['Payment gateway','Shipping','Email, SMS']}],
  links:[['cli','lb','HTTPS'],['lb','web','requests'],['web','db','SQL'],['web','cache','read'],['web','mq','events'],['mq','ext','notify',1],['web','ext','payment API',1]]},
 allocExplain:[
  'Performance: the load balancer distributes requests over several application servers (scale out); the product catalog is cached; slow work (email, SMS) is moved to a message queue and done asynchronously, so customers get a fast response.',
  'Availability: at least two application servers and a primary–replica database (replication); the load balancer health check removes a failed server, and the replica is promoted if the primary database fails – no single point of failure.'],
 context:{system:'Online Shopping System', entities:[
   {n:'Customer', kind:'person', in:['registration, search, order, payment info'], out:['product info, order confirmation, shipping status']},
   {n:'Administrator', kind:'person', in:['products, stock, order updates'], out:['reports']},
   {n:'Payment gateway', kind:'system', in:['payment result'], out:['payment request']},
   {n:'Shipping service', kind:'system', in:['tracking status'], out:['shipping order']},
   {n:'Email / SMS service', kind:'system', out:['email, OTP message']}]}
}
];

/* Context-diagram-only practice (slide Context Diagram) */
window.CONTEXT_PRACTICE = [
 {id:'K1', title:'City Complaint Handling (Practice 1)', desc:'Letters of complaint received from citizens are entered into a complaints master file by the City Clerk\'s office. The date, department code, and a complaint description are stored for each letter. Weekly reports are produced from the complaints master file and given to the City Manager: a department summary and a detail report of complaints.',
  descv:'Thư khiếu nại của dân → văn phòng thư ký nhập vào hệ thống; hàng tuần lập 2 báo cáo (tổng hợp theo phòng ban, chi tiết) cho Giám đốc thành phố.',
  context:{system:'Complaint Handling System', entities:[{n:'Citizen', kind:'person', in:['citizen complaint']},{n:'City Manager', kind:'person', out:['department summary','complaint detail report']}]},
  note:'Đáp án của thầy (slide 35). "Complaints master file" là kho dữ liệu → KHÔNG vẽ.'},
 {id:'K2', title:'Campus Bookstore (Practice 2)', desc:'The university\'s academic departments submit course, instructor, textbook and projected enrollment data to the bookstore on a textbook master list. The bookstore generates a purchase order sent to publishing companies. Book orders arrive with a packing slip, checked by the receiving department. Students fill out a book request with course information; when they pay they get a sales receipt.',
  descv:'Khoa gửi danh sách giáo trình; nhà sách gửi đơn đặt hàng cho NXB; NXB giao sách kèm phiếu đóng gói; sinh viên gửi yêu cầu mua, nhận hóa đơn.',
  context:{system:'Campus Bookstore System', entities:[{n:'Academic department', kind:'person', in:['textbook master list']},{n:'Publishing company', kind:'system', out:['purchase order'], in:['book shipment, packing slip']},{n:'Student', kind:'person', in:['book request, payment'], out:['sales receipt']}]},
  note:'Receiving department là bộ phận bên trong nhà sách → nằm trong hệ thống.'},
 {id:'K3', title:'Plant Science Office (Practice 3)', desc:'A study is initiated by a researcher who submits a research proposal. After a panel review by scientists, the researcher submits a research plan and schedule. An FDA research permit request is sent to the Food and Drug Administration, which sends back a research permit. As the experiment progresses the researcher submits experimental notes; at the end, results are reported on an experimental histogram.',
  descv:'Nhà nghiên cứu nộp đề xuất, kế hoạch, ghi chép; hội đồng khoa học xét duyệt; gửi FDA xin giấy phép; cuối cùng báo cáo kết quả bằng biểu đồ.',
  context:{system:'Plant Science Office System', entities:[{n:'Researcher', kind:'person', in:['research proposal','research plan and schedule','experimental notes'], out:['panel review result','experimental histogram']},{n:'Panel of scientists', kind:'person', in:['review decision'], out:['proposal for review']},{n:'Food and Drug Administration', kind:'system', in:['research permit'], out:['research permit request']}]}},
 {id:'K4', title:'Vending machine', desc:'A customer inserts money and selects a product; the machine checks the stock and the amount, dispenses the product and returns change. A maintenance operator refills products and collects money. (Assumption: no revise order option.)',
  descv:'Khách bỏ tiền, chọn món; máy kiểm tra tồn và tiền, trả hàng và tiền thối. Nhân viên nạp hàng, thu tiền.',
  context:{system:'Vending Machine System', entities:[{n:'Customer', kind:'person', in:['money','product selection'], out:['product','change','message (out of stock / not enough money)']},{n:'Maintenance operator', kind:'person', in:['product refill','collect request'], out:['collected money','sales report']}]}}
];

/* Q29 – write QA scenarios for a tax return web system */
window.TAX_SCENARIOS = {
 desc:'A web-based system for tax return. Users correct/change or add information related to their personal economy in order to compute how much tax they have to pay or get refunded from the state. The user interface shows a form of income/expense posts (cost of sales, rent, depreciation, office expenses…) with this year\'s and last year\'s values, help icons and Delete/Change actions.',
 descv:'Hệ thống khai thuế trực tuyến: người dùng sửa/thêm thông tin tài chính cá nhân để tính thuế phải nộp hoặc được hoàn. Giao diện là bảng các khoản thu/chi với giá trị năm nay, năm trước, nút trợ giúp, Xóa/Sửa.',
 items:[
  {attr:'Usability', src:'A first-time user (tax payer)', stim:'Wants to add a new expense post (for example car expenses) to the tax form', env:'Runtime, normal operation', art:'Tax return user interface', resp:'The user finds the post through the "Add new item" list and the help icon explains each field', meas:'Task completed within 2 minutes without calling support; 90% of users succeed the first time'},
  {attr:'Modifiability', src:'Developer (tax authority)', stim:'A new tax rule changes the deduction rate for office expenses', env:'Design time, before the new tax year', art:'Tax calculation module (rule configuration)', resp:'The new rate is changed in the rule configuration, tested and deployed without changing the user interface', meas:'Within 1 day of effort, only the tax rule module changed, no new defects'},
  {attr:'Security', src:'An unauthorized external person', stim:'Tries to view or change another person\'s tax return', env:'Online, normal operation', art:'Tax return data', resp:'The system requires authentication with the national electronic ID, denies access, logs the attempt and alerts the administrator', meas:'100% of attempts blocked; alert within 1 minute; no data disclosed'}]
};

const languages=['zh-Hant','en','ja','ko','th','vi']
let locale=new URLSearchParams(location.search).get('lang')
try{locale=locale||localStorage.getItem('parkLang')}catch{}
if(!languages.includes(locale))locale=languages[0]
document.documentElement.lang=locale
const foreign=locale!=='zh-Hant'
const L=`Taichung Park|台中公園|타이중 공원|สวนไถจง|Công viên Đài Trung
Menu|メニュー|메뉴|เมนู|Menu
History|百年の歴史|백년의 역사|ประวัติศาสตร์|Lịch sử
About|公園紹介|공원 소개|เกี่ยวกับสวน|Giới thiệu
Visitor info|利用案内|이용 안내|ข้อมูลเข้าชม|Tham quan
Walks|散策|산책|เส้นทางเดิน|Lộ trình
Events|お知らせ|소식|กิจกรรม|Sự kiện
Getting here|アクセス|교통|การเดินทาง|Di chuyển
Park map|園内マップ|공원 지도|แผนที่สวน|Bản đồ
A century by the lake|湖畔の百年|호숫가의 백 년|ร้อยปีริมทะเลสาบ|Một thế kỷ bên hồ
2nd & 4th Sundays|毎月第2・第4日曜|매월 둘째·넷째 일요일|อาทิตย์ที่สองและสี่ของเดือน|Chủ nhật thứ hai và thứ tư mỗi tháng
Book a heritage tour|文化ガイドを予約|문화 해설 예약|จองทัวร์วัฒนธรรม|Đặt tour di sản
A lake in the heart of the city|街の中心にある湖|도심 속 호수|ทะเลสาบใจกลางเมือง|Hồ giữa lòng thành phố
The park opened in 1903. The twin roofs arrived five years later to celebrate the opening of Taiwan’s north–south railway.|1903年に開園。5年後、縦貫鉄道の全線開通を祝って湖心亭が建てられました。|1903년 개원 후 5년 뒤 종관철도 개통을 기념해 호심정을 지었습니다.|สวนเปิดในปี 1903 อีกห้าปีต่อมามีการสร้างศาลากลางน้ำฉลองการเปิดรถไฟสายเหนือ–ใต้|Công viên mở năm 1903. Năm năm sau, đình giữa hồ được xây để mừng thông tuyến đường sắt Bắc–Nam.
Named Zhongshan Park in 1945, it regained its original name in 2000.|1945年に中山公園と改名し、2000年に元の名に戻りました。|1945년 중산공원으로 바뀌었다가 2000년 원래 이름을 되찾았습니다.|เปลี่ยนชื่อเป็นสวนจงซานในปี 1945 และกลับมาใช้ชื่อเดิมในปี 2000|Đổi tên thành Trung Sơn năm 1945 và lấy lại tên cũ năm 2000.
Admission|入園|입장|ค่าเข้า|Vào cửa
Free entry. Pavilion and boat hours differ. Check gate notices.|入園無料。亭と貸しボートの時間は別です。入口の掲示をご確認ください。|입장 무료. 정자와 보트 운영 시간은 다릅니다. 입구 공지를 확인하세요.|เข้าฟรี เวลาเปิดศาลาและเรือต่างกัน โปรดตรวจป้ายทางเข้า|Miễn phí. Giờ mở đình và thuê thuyền khác nhau. Xem thông báo ở cổng.
City Hall|市役所|시청|เทศบาล|Tòa thị chính
Lake Pavilion|湖心亭|호심정|ศาลากลางน้ำ|Đình giữa hồ
Tue–Sun 07:00–19:00. Closed Mondays for cleaning. View from the shore.|火〜日 07:00–19:00。月曜は清掃のため休館。湖畔から見学できます。|화–일 07:00–19:00. 월요일은 청소로 휴관하며 호숫가에서 볼 수 있습니다.|อังคาร–อาทิตย์ 07:00–19:00 ปิดวันจันทร์เพื่อทำความสะอาด ชมได้จากฝั่ง|Thứ Ba–Chủ nhật 07:00–19:00. Thứ Hai đóng cửa vệ sinh, có thể ngắm từ bờ.
Boat rental|貸しボート|보트 대여|เช่าเรือ|Thuê thuyền
NT$300 per boat per hour, up to 3 people. Ask at the pier about hours, children and weather cancellations.|1隻1時間300台湾元、定員3名。営業時間、子どもの乗船、荒天時の運航は桟橋でご確認ください。|한 척당 시간당 NT$300, 최대 3명. 운영 시간과 어린이 탑승, 기상 취소는 선착장에 문의하세요.|ลำละ 300 ดอลลาร์ไต้หวันต่อชั่วโมง สูงสุด 3 คน สอบถามเวลา เด็กและสภาพอากาศที่ท่าเรือ|300 Đài tệ mỗi thuyền mỗi giờ, tối đa 3 người. Hỏi bến về giờ thuê, trẻ em và thời tiết.
Heritage tour|文化ガイド|문화 해설|ทัวร์วัฒนธรรม|Tour di sản
10:00 & 15:00, about 1 hour. Book 3 days ahead. Meet outside the park police station, 65 Shuangshi Rd Sec. 1.|10時と15時、約1時間。3日前までに予約。双十路一段65号の派出所前集合。|10시, 15시 약 1시간. 3일 전 예약. 솽스루 1단 65번지 파출소 앞 집합.|10:00 และ 15:00 ประมาณ 1 ชม. จองล่วงหน้า 3 วัน พบหน้าสถานีตำรวจ เลขที่ 65 ถนนซวงสือ ตอน 1|10:00 và 15:00, khoảng 1 giờ. Đặt trước 3 ngày. Tập trung trước đồn cảnh sát số 65 đường Shuangshi đoạn 1.
Book here|予約する|예약하기|จองที่นี่|Đặt chỗ
North up · Map based on public coordinates. Select an icon for details. Confirm accessible paths on site.|概略図です。アイコンで詳細を表示。段差やスロープは現地でご確認ください。|약도입니다. 아이콘을 눌러 자세히 보세요. 무장애 동선은 현장에서 확인하세요.|แผนที่จำลอง แตะสัญลักษณ์เพื่อดูรายละเอียด ตรวจเส้นทางรถเข็นในพื้นที่|Sơ đồ minh họa. Chọn biểu tượng để xem thêm. Kiểm tra lối xe lăn tại chỗ.
Monday maintenance|月曜の清掃|월요일 정기 점검|ปิดบำรุงวันจันทร์|Bảo trì thứ Hai
Picnic (ended)|ピクニック（終了）|피크닉 (종료)|ปิกนิก (จบแล้ว)|Dã ngoại (đã kết thúc)
10:00–17:00 · Pingdeng entrance|10:00–17:00 平等街入口|10:00–17:00 핑덩가 입구|10:00–17:00 ทางเข้าผิงเติ่ง|10:00–17:00 cổng Pingdeng
Train & walk|鉄道・徒歩|기차와 도보|รถไฟและเดิน|Tàu và đi bộ
About 10 minutes from Taichung Station via Jianguo and Shuangshi roads. Nearby: Yizhong shopping district and Second Market.|台中駅から建国路・双十路経由で徒歩約10分。近くに一中商圏と第二市場があります。|타이중역에서 젠궈루와 솽스루를 따라 도보 약 10분. 이중 상권과 제2시장이 가깝습니다.|เดินจากสถานีไถจงตามถนนเจี้ยนกั๋วและซวงสือราว 10 นาที ใกล้ย่านอีจงและตลาดที่สอง|Từ ga Đài Trung đi bộ khoảng 10 phút theo đường Jianguo và Shuangshi. Gần khu Yizhong và chợ số 2.
Bus & bike|バス・自転車|버스와 자전거|รถบัสและจักรยาน|Xe buýt và xe đạp
5, 37 → Taichung Park (Ziyou Rd). 29, 41, 105 → Gongyuan–Ziyou.|5・37番は台中公園（自由路）、29・41・105番は公園自由路口で下車。|5·37번 타이중공원(쯔유루), 29·41·105번 궁위안·쯔유 교차로 하차.|สาย 5, 37 ลงสวนไถจง (ถนนจื้อโหยว) สาย 29, 41, 105 ลงแยกกงหยวน–จื้อโหยว|Tuyến 5, 37 xuống Công viên Đài Trung (Ziyou). Tuyến 29, 41, 105 xuống giao lộ Gongyuan–Ziyou.
Underground parking|地下駐車場|지하 주차장|ที่จอดรถใต้ดิน|Bãi đỗ xe ngầm
342 Jingwu Rd. Cars NT$15 per 30 min, scooters NT$20 per visit. Follow local entrance signs and posted rates.|342 Jingwu Rd。車30分15台湾元、バイク1回20台湾元。入口と料金は現地表示を優先。|342 Jingwu Rd. 자동차 30분 NT$15, 오토바이 회당 NT$20. 입구 표지와 현장 요금을 확인하세요.|342 Jingwu Rd รถยนต์ 15 ดอลลาร์ไต้หวันต่อ 30 นาที มอเตอร์ไซค์ 20 ต่อครั้ง ตรวจป้ายทางเข้าและราคา|342 Jingwu Rd. Ô tô 15 Đài tệ mỗi 30 phút, xe máy 20 mỗi lượt. Xem biển lối vào và giá tại chỗ.
Source|出典|출처|ที่มา|Nguồn
Student project · Unofficial|学生制作・非公式|학생 프로젝트 · 비공식|โครงการนักศึกษา ไม่ใช่เว็บไซต์ทางการ|Dự án học viên · Không chính thức
Photos & licenses|写真と利用許諾|사진 및 라이선스|ภาพและลิขสิทธิ์|Ảnh và giấy phép
All|すべて|전체|ทั้งหมด|Tất cả
Sights|見どころ|명소|สถานที่|Điểm tham quan
Entrances|入口|입구|ทางเข้า|Cổng
Toilets|トイレ|화장실|ห้องน้ำ|Nhà vệ sinh
Police station|派出所|파출소|สถานีตำรวจ|Đồn cảnh sát
Historic North Gate|大北門|대북문|ประตูเหนือเก่า|Cổng Bắc cổ
Zhongshan Bridge|中山橋|중산교|สะพานจงซาน|Cầu Trung Sơn
Lakeside walk|湖畔散歩|호숫가 산책|เดินริมทะเลสาบ|Dạo ven hồ
Heritage walk|歴史散歩|역사 산책|เดินชมประวัติศาสตร์|Dạo phố lịch sử
Photo walk|写真散歩|사진 산책|เดินถ่ายภาพ|Đi chụp ảnh
Estimated minutes|目安（分）|예상 시간(분)|เวลาโดยประมาณ (นาที)|Thời gian dự kiến (phút)
Families can turn back at the red bridge.|家族連れは赤い橋で折り返せます。|가족과 함께 빨간 다리에서 돌아오세요.|ครอบครัวเดินกลับได้ที่สะพานแดง|Gia đình có thể quay lại tại cầu đỏ.
Explore old city landmarks. Skip the climb if needed.|旧市街の史跡を巡ります。坂道は省略可能です。|옛 도시의 유적을 둘러보세요. 언덕은 생략 가능합니다.|ชมโบราณสถานในเมืองเก่า ข้ามช่วงขึ้นเนินได้|Thăm di tích phố cổ. Có thể bỏ qua đoạn leo dốc.
Arrive before sunset and stay on lit paths.|日没前に到着し、夜は明るい道を歩きましょう。|일몰 전 도착해 조명이 있는 길을 이용하세요.|มาก่อนอาทิตย์ตกและเดินบนทางมีไฟ|Đến trước hoàng hôn và đi theo lối có đèn.
Then & now|今と昔|옛날과 오늘|อดีตและปัจจุบัน|Xưa và nay
Archives|史料|기록 보관소|คลังภาพ|Tư liệu
Heritage|文化財|문화유산|มรดกวัฒนธรรม|Di sản
Next year|次の年代|다음 연도|ปีถัดไป|Mốc tiếp theo
Drag to compare the roof and skyline. Viewpoints differ. Use arrow keys for fine adjustments.|左右に動かして屋根や街並みを比較。撮影位置は異なります。矢印キーで微調整できます。|좌우로 움직여 지붕과 풍경을 비교하세요. 촬영 위치가 다릅니다. 방향키로 조절할 수 있습니다.|ลากเพื่อเปรียบเทียบหลังคาและเส้นขอบฟ้า มุมภาพต่างกัน ใช้ปุ่มลูกศรปรับได้|Kéo để so sánh mái đình và đường chân trời. Góc chụp khác nhau. Dùng phím mũi tên để chỉnh.
Railway celebrations and the pavilion|鉄道開通と湖心亭|철도 개통과 정자|การเปิดทางรถไฟและศาลา|Đường sắt và ngôi đình
The Lin family of Wufeng donated part of their garden. The old North Gate and Paotai Hill became part of the park.|霧峰林家が庭園「瑞軒」の一部を寄贈。北門楼や砲台山も公園に組み込まれました。|우펑 린씨 가문이 정원 일부를 기증했고 북문과 포대산도 공원에 포함되었습니다.|ตระกูลหลินแห่งอู้เฟิงบริจาคสวนบางส่วน ประตูเหนือและเนินป้อมปืนรวมอยู่ในสวนด้วย|Gia đình họ Lâm ở Wufeng hiến một phần vườn. Cổng Bắc và đồi Paotai cũng được đưa vào công viên.
Prince Kan’in Kotohito presided over the railway ceremony in October 1908 and rested in the newly built pavilion.|1908年10月、縦貫鉄道の開通式を主宰した閑院宮載仁親王が新築の亭で休憩しました。|1908년 10월 철도 개통식을 주관한 간인노미야 고토히토 친왕이 새 정자에서 쉬었습니다.|ตุลาคม 1908 เจ้าชายคันอิน โคโตฮิโตะทรงเป็นประธานพิธีเปิดทางรถไฟและประทับพักที่ศาลาใหม่|Tháng 10 năm 1908, Thân vương Kan’in Kotohito chủ trì lễ thông tuyến và nghỉ tại đình mới.
Select an image to enlarge it or turn the postcard over.|画像を押して拡大。絵葉書は裏面も見られます。|이미지를 눌러 확대하거나 엽서를 뒤집어 보세요.|เลือกภาพเพื่อขยายหรือพลิกโปสการ์ด|Chọn ảnh để phóng to hoặc lật bưu thiếp.
Four curved ridges meet at each of the two peaks. The listed name still records the former Zhongshan Park.|二つの尖塔はそれぞれ四本の曲線の棟が集まる形。古跡名には旧称の中山公園が残ります。|두 지붕마다 네 곡선이 꼭대기에서 만납니다. 문화재 명칭에 중산공원이라는 옛 이름이 남아 있습니다.|สันโค้งสี่เส้นมาบรรจบที่ยอดหลังคาแต่ละหลัง ชื่อโบราณสถานยังคงชื่อเดิมว่าสวนจงซาน|Bốn đường cong gặp nhau ở mỗi đỉnh mái. Tên di tích vẫn giữ tên cũ Công viên Trung Sơn.
The bridge has vertical rails and spindle-shaped posts. Drainage and protective coatings preserve the timber.|縦格子の欄干と紡錘形の柱が特徴。排水と塗装の手入れが木材を守ります。|세로 난간과 방추형 기둥이 특징입니다. 배수와 도장 관리가 목재를 보호합니다.|สะพานมีราวแนวตั้งและเสาทรงกระสวย การระบายน้ำและเคลือบผิวช่วยรักษาไม้|Cầu có lan can dọc và trụ hình thoi. Thoát nước và sơn bảo vệ giúp giữ gìn kết cấu gỗ.
Close|閉じる|닫기|ปิด|Đóng
Reverse|裏面|뒷면|ด้านหลัง|Mặt sau
Enlarge|拡大|확대|ขยาย|Phóng to
Front|表面|앞면|ด้านหน้า|Mặt trước
Reduce|縮小|축소|ย่อ|Thu nhỏ
City planning|都市計画|도시 계획|ผังเมือง|Quy hoạch
Railway plans moved the proposed park from today’s station to its present site.|鉄道計画で公園予定地は現在の駅から今の場所へ移りました。|철도 계획으로 공원 부지가 현재 역 자리에서 옮겨졌습니다.|แผนทางรถไฟทำให้ย้ายที่ตั้งสวนจากบริเวณสถานีปัจจุบันมาที่นี่|Dự án đường sắt khiến địa điểm xây công viên chuyển từ ga hiện nay đến đây.
Opening day|開園|개원|วันเปิดสวน|Ngày khai trương
On 28 October the park opened around a landscaped pond. There was no pavilion yet.|10月28日に開園。整備された池に亭はまだありませんでした。|10월 28일 개원 당시 연못에는 아직 정자가 없었습니다.|สวนเปิด 28 ตุลาคม รอบสระที่ปรับปรุงใหม่ ยังไม่มีศาลา|Công viên mở ngày 28 tháng 10 quanh hồ đã chỉnh trang. Khi ấy chưa có đình.
New names|新しい名前|새 이름|ชื่อใหม่|Tên mới
After the war the park became Zhongshan Park. Bridges 1 and 2 became Zhongshan and Zhongzheng bridges.|戦後は中山公園と呼ばれ、第一橋と第二橋は中山橋と中正橋になりました。|전후 중산공원으로 바뀌고 제1교와 제2교는 중산교와 중정교가 되었습니다.|หลังสงครามเปลี่ยนชื่อเป็นสวนจงซาน สะพานหนึ่งและสองเป็นจงซานและจงเจิ้ง|Sau chiến tranh, vườn đổi tên thành Trung Sơn. Cầu số 1 và 2 thành cầu Trung Sơn và Trung Chính.
City landmark|市定古跡|시 지정 사적|โบราณสถานของเมือง|Di tích thành phố
The city listed the pavilion to preserve a landmark of railway history.|鉄道史を伝える湖心亭が市定古跡に指定されました。|철도 역사를 기려 호심정이 시 지정 사적이 되었습니다.|เมืองขึ้นทะเบียนศาลาเพื่ออนุรักษ์ประวัติศาสตร์รถไฟ|Thành phố xếp hạng đình để bảo tồn dấu ấn lịch sử đường sắt.
Original name restored|旧名の復活|원래 이름 복원|กลับสู่ชื่อเดิม|Khôi phục tên cũ
In April the name Taichung Park returned. The protected pavilion retains the old name.|4月に台中公園に戻りましたが、古跡名には中山公園が残ります。|4월에 타이중공원으로 돌아왔지만 사적 명칭에는 옛 이름이 남았습니다.|เดือนเมษายนกลับมาใช้ชื่อสวนไถจง แต่ชื่อศาลายังใช้ชื่อเดิม|Tháng Tư công viên lấy lại tên Đài Trung, tên di tích vẫn ghi tên cũ.
Restoration|修復工事|보수 공사|การบูรณะ|Trùng tu
Restoration began on the pavilion and Zhongshan Bridge, including gutters and timber.|湖心亭と中山橋で雨樋や木部の修復が始まりました。|정자와 중산교의 배수로와 목재 보수를 시작했습니다.|เริ่มซ่อมรางน้ำและไม้ของศาลาและสะพานจงซาน|Bắt đầu sửa máng nước và phần gỗ của đình và cầu Trung Sơn.
Historic photo|古写真|옛 사진|ภาพเก่า|Ảnh xưa
Postcard|絵葉書|엽서|โปสการ์ด|Bưu thiếp
City map|市街図|시가지 지도|แผนที่เมือง|Bản đồ thành phố
Park help|公園案内|공원 도우미|ผู้ช่วยสวน|Trợ giúp
Ask about park services|公園について質問|공원 이용 질문|ถามเรื่องบริการในสวน|Hỏi về dịch vụ
Send|送信|전송|ส่ง|Gửi
Automated guide. Choose a topic or type a question.|自動案内です。項目を選ぶか質問を入力してください。|자동 안내입니다. 주제를 고르거나 질문을 입력하세요.|ระบบอัตโนมัติ เลือกหัวข้อหรือพิมพ์คำถาม|Hướng dẫn tự động. Chọn chủ đề hoặc nhập câu hỏi.
For more help, contact City Hall.|詳しくは市役所へお問い合わせください。|자세한 문의는 시청으로 연락하세요.|สอบถามเพิ่มเติมที่เทศบาล|Liên hệ tòa thị chính để được hỗ trợ.
Near Pingdeng St or Si’en Church. Check accessibility on site.|平等街と思恩堂付近。設備は現地でご確認ください。|핑덩가와 쓰언당 부근. 현장 시설을 확인하세요.|ใกล้ถนนผิงเติ่งหรือโบสถ์ซือเอิน ตรวจสอบสิ่งอำนวยความสะดวกที่จุดจริง|Gần phố Pingdeng hoặc nhà thờ Si’en. Kiểm tra tiện nghi tại chỗ.
City Government|市政府|시정부|เทศบาล|Chính quyền thành phố
Tour meeting point|集合場所|집합 장소|จุดนัดพบ|Điểm hẹn
Official booking|公式予約|공식 예약|จองอย่างเป็นทางการ|Đặt lịch chính thức`.split('\n').map(row=>row.split('|')[languages.indexOf(locale)-1])
const txt=(i,zh)=>foreign?L[i]:zh
const hist=!!document.querySelector('#years')
const nav=document.querySelector('nav')
const table=hist?[2,null,2,52,53,54,2,55,52,56,'1908–1945','2023','NMTH 2001.008.0865 · 1908–1945 ／ 2023 '+L[89],57,'Wufeng Lin',58,'Kan’in Kotohito',59,53,60,54,18,61,44,62,8,63,64,65,36,35,2,18,78,L[89]+' 2023',0]:
[0,4,null,L[1]+' ☰',2,3,4,5,6,7,8,0,9,null,null,6,10,11,18,12,13,14,2,4,15,16,17,18,19,20,21,22,L[10]+' · '+L[23],8,25,5,6,22,L[10]+' · '+L[23]+' 04-2229-0280 #308',91,'2026.04.15 · '+L[26],19,4,'2026.12.06 · '+L[27],28,35,7,29,30,'Walk · Google Maps',31,32,'YouBike · Taichung Park (Gongyuan Rd), Shuangshi–Ziyou, Gongyuan–Sanmin','Bus',33,34,35,'Google Maps',36,'2026.12.21',89,'Travel Taichung','↑',37,'Wikimedia Commons · ',L[89]+' 2023',L[89]+' 2008',' · ','']
if(foreign&&!document.body.classList.contains("city")){
 const walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT)
 let n,i=0
 while(n=walker.nextNode()){
 if(!/[\u3400-\u9fff]/.test(n.data)||n.parentElement.closest('script,style'))continue
 const v=table[i++];if(v!=null)n.data=(typeof v==='number'?L[v]:v)+' '
 }
 document.querySelectorAll('img[alt]').forEach(img=>{if(img.alt)img.alt=img.id==='old'?L[80]:L[18]})
 if(hist)document.querySelector('input').ariaLabel=L[52]
 else ['prev','next','play'].forEach((id,i)=>document.getElementById(id).ariaLabel=['←','→','▶ / Ⅱ'][i])
}
if(hist){
 nav.innerHTML=document.querySelector('template').innerHTML
 if(foreign)nav.querySelectorAll('#links a').forEach((a,i)=>a.lastChild.data=L[[2,3,4,5,6,7,8][i]])
 const menu=nav.querySelector('#menu'),links=nav.querySelector('#links')
 menu.textContent=txt(1,'選單')+' ☰'
 menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'))
 links.onclick=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
}
const selector=document.createElement('select')
selector.ariaLabel='語言 Language'
selector.innerHTML=['繁中','English','日本語','한국어','ไทย','Tiếng Việt'].map((s,i)=>'<option value="'+languages[i]+'">'+s+'</option>').join('')
selector.value=locale
selector.onchange=()=>{let u=new URL(location.href);u.searchParams.set('lang',selector.value);try{localStorage.setItem('parkLang',selector.value)}catch{}location.assign(u)}
nav.append(selector)
for(const a of document.links)if(/^(index|history)\.html/.test(a.getAttribute('href'))){const dest=new URL(a.href);dest.searchParams.set('lang',locale);a.href=dest.href}



const tr=(s)=>s.split('|')[languages.indexOf(locale)]
const nearbyTitle=tr('周邊探索|Nearby|周辺探索|주변 명소|เที่ยวใกล้สวน|Quanh công viên')
const nearbyLink=document.createElement('a')
nearbyLink.href='nearby.html?lang='+locale
nearbyLink.textContent=nearbyTitle
nav.querySelector('a[href*="#walk"]').after(nearbyLink)
const garage=document.querySelector('a[href*="destination=24.1454685"]')
if(garage)garage.lastChild.data=tr('導航至精武路車道入口|Drive to Jingwu Rd entrance|精武路の車両入口へ|징우루 차량 입구 길찾기|นำทางไปทางเข้าถนนจิงอู่|Chỉ đường đến lối vào Jingwu')

document.querySelectorAll("#access .travelActions a").forEach((a,i)=>{if(i<3)a.lastChild.data=tr(["查看車站到公園的步行路線|Walking route from the station|駅からの徒歩ルート|역에서 도보 경로|เส้นทางเดินจากสถานี|Đường đi bộ từ ga","查詢公車即時到站|Live bus arrivals|バスの到着情報|실시간 버스 도착|เวลารถบัสมาถึง|Giờ xe buýt đến","查看地下停車場資訊|Underground parking details|地下駐車場の情報|지하 주차장 정보|ข้อมูลที่จอดรถใต้ดิน|Thông tin bãi đỗ xe ngầm"][i])})

const photoTitle=tr('拍照打卡|Photo spots|撮影スポット|포토 명소|จุดถ่ายภาพ|Điểm chụp ảnh')

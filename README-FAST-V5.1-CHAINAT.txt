LP360 FAST V5.1 — เมืองชัยนาท
เว็บไซต์ฉบับเต็ม ปรับจากชุดเดิมตามรายการ Excel ที่แนบ

โครงสร้างเว็บไซต์ (13 หน้าแรก + 11 หน้า User)
อำเภอ: /index.html
ห้องสมุด: /library/index.html

User | ชื่อครูตาม Excel | SEO_TITLE | เว็บไซต์
user1 | ครูสุนันท์ เลาหา | ศกร.ระดับตำบลบ้านกล้วย | /bankluai/index.html
user2 | ครูนลวรรณ เลขะวัฒนะ | ศกร.ระดับตำบลท่าชัย | /thachai/index.html
user3 | ครูนิดาทิพย์ เย็นรมภ์บวรภัค | ศกร.ระดับตำบลเขาท่าพระ | /khaothaphra/index.html
user4 | ครูกาญจนา เบ็ญจะวะชิระ | ศกร.ระดับตำบลธรรมามูล | /thammamun/index.html
user5 | ครูอรอุมา วัฒนจิตติ | ศกร.ระดับตำบลชัยนาท | /chainat/index.html
user6 | ครูรดามณี ดิเรกสุข | ศกร.ระดับตำบลนางลือ | /nanglue/index.html
user7 | ครูวชิรา น้ำทองดี | ศกร.ระดับตำบลเสือโฮก | /sueahok/index.html
user8 | ครูศศินันธ์ ณัฏวิโรจธ์ | ศกร.ระดับตำบลในเมือง1 | /naimuang1/index.html
user9 | ครูวุฒิชัย เงินยวง | ศกร.ระดับตำบลในเมือง2 | /naimuang2/index.html
user10 | ครูศิริวรรณ เหล็งพั้ง | ศกร.ระดับตำบลหาดท่าเสา | /hatthasao/index.html
user11 | ครูฐณิชา น้อยธรรมราช | กลุ่มครูผู้ช่วย | /teacher/index.html

การติดตั้ง
1. แตก ZIP แล้วนำไฟล์และโฟลเดอร์ทั้งหมดภายใน chainat-main ไปวางใน Repository ใหม่ รวม .github และ tools
2. หากนำไปแทน Repository เดิม ให้สำรองก่อนและลบโฟลเดอร์เว็บไซต์/ไฟล์ User เก่าที่ไม่อยู่ในรายการ โดยคง .git ไว้
3. ตั้งค่า Settings > Pages > Build and deployment > Source: GitHub Actions
4. Commit และ Push branch main จากนั้นตรวจสอบ workflow LP360 FAST V5.1 - Publish Pages
5. ปรับโดเมนของเมืองชัยนาทใน Settings > Pages เฉพาะเมื่อทราบโดเมนจริง; ไม่ใช้ CNAME เมืองลพบุรี

การตั้งค่า URL
sites-config.js: USER_PAGES[1–11].EXEC_URL = คอลัมน์ F, SITES ของอำเภอและตำบล MAIN_EXEC_URL = E, STUDENT_PROFILE_EXEC_URL = F
ห้องสมุด: MAIN_EXEC_URL = E; ไม่มี URL โปรไฟล์นักศึกษาใน Excel จึงเว้นว่างตามโครงสร้างเดิม
APP_CONFIG.EXEC_URL เป็น alias ของ MAIN_EXEC_URL สำหรับ API เว็บไซต์ตามระบบเดิม ไม่ใช่ URL ของหน้า User
SEO_TITLE จาก Excel คอลัมน์ C; โฟลเดอร์ตามคอลัมน์ D; ชื่อเรื่องและ Open Graph สร้าง static HTML แล้ว
AUX_EXEC_URLS สำหรับหน้า iframe เพิ่มเติมยังว่างตามต้นฉบับและไม่ได้ระบุไว้ใน Excel
ข้อมูลจริงในหน้าเว็บยังดึงจาก Apps Script ของแต่ละแห่ง รวมรายชื่อ User ใน user_all.html และ TOP 3 ตามระบบเดิม
หากชีตปลายทางยังมี URL รูปภาพ/เว็บไซต์/รายชื่อเก่า ต้องปรับในฐานข้อมูล Google Sheets ของชัยนาทด้วย

FAST V5.1
คงหน้าเว็บ, JavaScript, CSS, API, Snapshot, การตั้งค่า SEO, ไอคอนกลาง และ workflow เดิม; ปรับ workflow ให้เผยแพร่ /library/ ด้วย
Snapshot เริ่มเป็น null และสร้างจาก API ที่กำหนดเมื่อ GitHub Actions ทำงาน
แยก cache ของแต่ละเว็บไซต์และ deployment ใหม่; ผู้ดูแลอาจต้องลงชื่อเข้าใช้อีกครั้ง

การทดสอบ: ดู STRUCTURE-VALIDATION.txt; ไม่ได้เรียก Apps Script จริงหรือ deploy GitHub Pages

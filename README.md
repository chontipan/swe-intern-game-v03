# SE Intern Game ฉบับ 0.4

เล่นเกม: https://chontipan.github.io/swe-intern-game-v03/

เกมสถานการณ์งานวิศวกรรมซอฟต์แวร์ครอบคลุม Developer, Business Analyst, QA / Tester, UX/UI Designer และ DevOps / SRE รวม 80 สถานการณ์
เปิด index.html ในเบราว์เซอร์ได้โดยไม่ต้องติดตั้งแพ็กเกจ ชื่อ repo และ URL คงเดิม แต่เกมปัจจุบันเป็นฉบับ 0.4

## การปรับในฉบับ 0.4

เพิ่มแหล่งเฉพาะทางเรื่อง SLO/percentile, ความเสี่ยง GenAI, usability testing, dependency caching และ canary releases พร้อมชี้หัวข้อและขอบเขตการนำมาใช้ เพิ่มความชัดเจนของ audit trail และแยกหลักการจากนโยบายสมมติในสถานการณ์

บทสรุปหลักการแสดงหลังทุกทางเลือกเหมือนกัน ผู้เล่นจึงมีโอกาสเรียนรู้ครบ ไม่ว่าตอบถูกหรือผิด

ข้อสอบและเอกสารผู้เชี่ยวชาญฉบับ 0.4 จัดเก็บแยกจาก repo นี้ มีการปรับคำชี้แจง 4 ด้าน นิยาม audit trail เกณฑ์คะแนนบางส่วน และบรรณานุกรม ไม่เผยแพร่ข้อสอบหรือเฉลยบนเว็บ

## ฉบับ 0.5 (ร่าง): สถานการณ์จากงานวิจัย

เขียนสถานการณ์ใหม่ทั้ง 80 ข้อ (5 บทบาท × 16 สัปดาห์) โดยแต่ละข้อมาจากงานวิจัยที่ผ่าน peer review ไม่ซ้ำกันข้ามบทบาท รวม 84 ชิ้น
ปัญหาในโจทย์มาจากสถานการณ์ที่งานวิจัยศึกษา ส่วนตัวเลือกที่ได้ 2/2 มาจากผลของงานวิจัยนั้น ทุกข้อมีสามตัวเลือก ได้ 2/2, 1/2 และ 0/2
บทสรุปหลังตอบแสดงผลวิจัย ตัวอย่างประยุกต์ ขอบเขตของหลักฐาน และลิงก์อ้างอิง รายการงานวิจัยทั้งหมดอยู่ในปุ่มแหล่งอ้างอิงของเกม

ข้อควรทราบ
- อ้างอิงตรวจว่ามีอยู่จริงผ่านการค้นเว็บ DOI ใส่เฉพาะที่พบในผลค้นหา ควรอ่านต้นฉบับทุกชิ้นก่อนใช้ในงานวิจัย
- บางชิ้นเป็นงาน workshop หรือ multivocal review ที่รวมงานจากภาคปฏิบัติ ระบุไว้ในรายการอ้างอิง
- สถานการณ์เรื่องส่วนตัว (ค่าใช้จ่าย การเดินทาง ฯลฯ) ถูกนำออก เพราะไม่มีงานวิจัยรองรับคำตอบ
- เนื้อหาฉบับนี้ยังไม่ผ่านการตรวจความตรงโดยผู้เชี่ยวชาญ ต้องตรวจก่อนใช้เก็บข้อมูล

## สถานะ

ฉบับร่างพร้อมส่งผู้เชี่ยวชาญตรวจ วันที่ 13 พฤศจิกายน 2569 ยังไม่ผ่านการตรวจความตรงหรือการทดลองยืนยันคุณภาพเครื่องมือ คะแนนเกมไม่ใช่คะแนนแบบทดสอบและไม่รับรองความพร้อมฝึกงานทุกมิติ

แผน R3 ใช้ผู้เรียน 40 คน 4 สัปดาห์ ทุกคนเรียนครบ 5 บทบาท เวลา 16 สัปดาห์ในเกมเป็นเวลาจำลอง

## ที่มา

พัฒนาต่อจาก https://github.com/chontipan/swe-intern-game ที่ commit eecd02b98998d2c7e71935290219f91d4f2d3583 และฉบับปรับปรุงสำหรับการวิจัย แหล่งอ้างอิงใช้รองรับหลักการ ส่วนบริบทและคะแนนเป็นข้อเสนอที่ต้องให้ผู้เชี่ยวชาญตรวจ

## ปรับหลังรีวิวตาราง R3

อัปเดตเกมให้ตรงกับไฟล์ HTML ในชุดส่งผู้เชี่ยวชาญ R3 วันที่ 13 พฤศจิกายน 2569 ปรับคำอธิบายต้นแบบที่จำลองการตอบสนอง การติดตาม flaky test และตำแหน่งอ้างอิง โดยคง 5 บทบาท 80 สถานการณ์

## เก็บข้อมูลเพื่อการวิจัย (research logger)

ย้าย logger มาจาก [swe-intern-game-research](https://github.com/chontipan/swe-intern-game-research) v1.3.0 และปรับให้เข้ากับฉบับ 0.4 เนื้อหาสถานการณ์และค่าผลกระทบของตัวเลือก **ไม่เปลี่ยน** ตัว logger เป็นสคริปต์แยกอยู่ท้าย `index.html` ห่อฟังก์ชันเดิมไว้

### URL parameters
| พารามิเตอร์ | ผล |
|---|---|
| `?study` | หน้ายินยอม + กรอกรหัสผู้เข้าร่วม (บันทึกเฉพาะเมื่อยินยอม ลิงก์ปกติที่ไม่มี `?study` หรือ `?pid` จะไม่บันทึกอะไรเลย) |
| `?pid=P001` | กำหนดรหัสผู้เข้าร่วมผ่านลิงก์ (ยังต้องติ๊กยินยอม) |
| `?group=A` | ระบุกลุ่ม |
| `?endpoint=<URL>` | ส่งข้อมูลเข้า Cloudflare Worker (ส่งเฉพาะโหมด study ที่ยินยอมแล้ว) |
| `?admin` | แผงดาวน์โหลด CSV/JSON จาก localStorage ของเครื่องนั้น |
| `?shuffle=on\|off` | สุ่มลำดับตัวเลือกต่อสัปดาห์ (ค่าเริ่มต้นโหมด study: on) |
| `?company=startup\|bigcorp\|softwarehouse\|gov` | ล็อกบริษัท |
| `?reroll=on\|off` | อนุญาตสุ่มบริษัทใหม่ (ค่าเริ่มต้นโหมด study: off) |

ตัวอย่าง: `https://chontipan.github.io/swe-intern-game-v03/?study&group=A&company=softwarehouse`

ในฉบับ 0.4 ตัวเลือกที่ได้ 2/2 อยู่ตำแหน่งที่ 1, 2 และ 3 จำนวน 26, 27 และ 23 ตัวเลือก ซึ่งกระจายใกล้เคียงกัน แต่ยังควรเปิด shuffle เมื่อเก็บข้อมูลจริง เพื่อแยกผลของลำดับการแสดง (position effect) ออกจากการตัดสินใจ

### ข้อมูลที่บันทึก
- **choices** (รายสัปดาห์): week, scenario_title, choice_idx (ลำดับเดิม), display_pos (ตำแหน่งที่แสดง), display_order (เช่น `3|1|2` คือ index เดิมเรียงตามตำแหน่งที่แสดง), choice_text, rubric_score (0–2 ตามเกณฑ์ร่าง, ว่างสำหรับข้อสะท้อนคิด), rt_ms, feedback_ms (เวลาอ่านบทสรุปหลักการ), input (click/key), stats ก่อน/หลัง, net_money
- **sessions** (รายรอบ): pid, group, attempt, role, company, company_rerolls (จำนวนครั้งที่กดสุ่มบริษัทใหม่), weeks_completed, ending_badge (COMPLETED = จบ 16 สัปดาห์, ABANDONED = กดเริ่มใหม่กลางทาง, INCOMPLETE = ปิดหน้าก่อนจบ), score_total, score_max, final stats, tab_hidden_count, research_modal_count, เงื่อนไขการทดลอง

เก็บใน localStorage ของเบราว์เซอร์เสมอ และส่งเข้าฐานข้อมูล Cloudflare เมื่อมี endpoint (upsert ตาม session_id; ส่งบางส่วนเมื่อปิดหน้าก่อนจบ)

### ฐานข้อมูล Cloudflare (Worker + D1)
โค้ดอยู่ในโฟลเดอร์ `worker/` ใช้ Workers และ D1 แบบฟรีได้ ต้องมี Node.js และบัญชี Cloudflare

```bash
cd worker
npx wrangler login                                   # เปิดเบราว์เซอร์ให้ล็อกอิน Cloudflare
npx wrangler d1 create swe-intern-research-log       # คัดลอก database_id ที่ได้ไปใส่ใน wrangler.toml
npx wrangler d1 execute swe-intern-research-log --remote --file schema.sql
npx wrangler secret put EXPORT_TOKEN                 # ตั้งรหัสสำหรับดาวน์โหลดข้อมูล (พิมพ์เอง อย่า pipe จาก PowerShell เพราะจะติดขึ้นบรรทัดใหม่)
npx wrangler deploy                                  # ได้ URL https://swe-intern-research-log.<ชื่อบัญชี>.workers.dev
```

ตอนนี้ deploy แล้วที่ `https://swe-intern-research-log.chontipan.workers.dev/` (ตั้งไว้ใน `DEFAULT_ENDPOINT` แล้ว) ถ้า deploy ใหม่ที่อื่น ให้นำ URL ที่ได้ (ลงท้ายด้วย `/`) ไปใส่ใน `DEFAULT_ENDPOINT` ใน `index.html` หรือส่งผ่าน `?endpoint=`
Worker รับข้อมูลเฉพาะจาก `https://chontipan.github.io` (แก้ได้ที่ `ALLOWED_ORIGINS` ใน `wrangler.toml`)

ดาวน์โหลดข้อมูล (ใส่รหัส EXPORT_TOKEN):
- `https://<worker>/export/sessions.csv?token=...` (รายรอบ)
- `https://<worker>/export/choices.csv?token=...` (รายสัปดาห์)
- `https://<worker>/export/raw.json?token=...` (ข้อมูลดิบทั้งหมด รวม events)

ข้อมูลที่ส่งบางส่วนตอนปิดหน้า (partial) จะไม่เขียนทับรอบที่เล่นจบแล้ว

หมายเหตุ: `rt_ms` อาจยาวผิดปกติถ้าผู้เล่นสลับแท็บ ให้คัดกรองด้วย `tab_hidden_count`

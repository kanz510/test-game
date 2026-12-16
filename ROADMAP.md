# ROADMAP.md — Lộ trình phát triển Afterzero Huế

Lộ trình nâng cấp toàn diện **Afterzero Huế** (`afterzero/hue/`) theo định hướng đồ họa photorealistic tiệm cận Unreal Engine, gameplay FPS sinh tồn phong cách Left 4 Dead, và hiệu năng ổn định trên Safari iPhone 16 Pro Max.

---

## Giai đoạn 0 — Tiếp quản, đồng bộ & đánh giá hiện trạng (Hoàn tất)

- Đồng bộ `main` với `origin/main` (`5f78511`) và tạo nhánh dự phòng `backup/pre-takeover-hue26`.
- Kiểm toán toàn bộ mã nguồn `afterzero/hue/`, `afterzero/1997/`, pipeline đóng gói `asset-inbox`, toàn bộ 12 bộ `node --test` (54/54 PASS) và kiểm tra WebGL thực tế trên cấu hình iPhone 16 Pro Max (`932×430 @ 3x`).
- Thiết lập [AGENTS.md](./AGENTS.md) và [ROADMAP.md](./ROADMAP.md) để quản lý xuyên suốt.

---

## Giai đoạn 1 — Sửa lỗi tồn đọng, ổn định cảm ứng đa điểm & khung hình Safari iOS (Hoàn tất · Huế 27)

Mục tiêu: Xử lý toàn bộ lỗi logic, điều khiển chạm và chiếu sáng tồn đọng trước khi nâng cấp đồ họa/gameplay.

1. **Sửa lỗi điều khiển đa điểm (`afterzero/hue/touch-control.js`, `afterzero/hue/main.js`):**
   - Tách quyền điều khiển xoay camera khỏi ngón thứ hai khi đang giữ `#look` và `#fire` đồng thời (tránh nhân đôi delta `drag(dx, dy)` khi chơi 3 ngón / claw grip, vẫn giữ chạm-kéo bắn bằng 2 ngón).
   - Reset trạng thái `aiming` (`game.aiming`) và đồng bộ lớp `.held` trên nút `#aim` trong `clear()`, `pause()`, `showTitle()` để không bị kẹt FOV ngắm sau khi tạm dừng hoặc chuyển tab.
   - Cache toạ độ tâm joystick để tránh reflow DOM khi chạm `pointerdown`.
2. **Sửa lỗi chiếu sáng lúc mất điện trong Morin (`afterzero/hue/district.js`, `afterzero/hue/view.js`, `afterzero/hue/fps-arms.js`, `afterzero/1997/cast.js`):**
   - Bổ sung uniform `dark`, `flash` cho vật liệu `room` (cửa Pháp #23, bình chữa cháy #28 và nội thất GLB trong Morin) để đồng bộ tối theo mất điện và vùng sáng đèn pin giống tường/sàn `salon.js`, đồng thời nhận tia lửa súng.
   - Đồng bộ độ tối mất điện `dark`, tia chớp `lightning` và tia lửa súng lên cặp tay FPS (`fps-arms.js`).
3. **Ổn định nhịp khung hình 120Hz ProMotion & phục hồi WebGL (`afterzero/hue/touch-control.js`, `afterzero/hue/main.js`):**
   - Dùng `createFramePacer(13.5)` lọc ổn định 60 FPS trên màn hình 120Hz của iPhone 16 Pro Max.
   - Bổ sung phục hồi sạch khi `webglcontextlost` / `webglcontextrestored` kèm tuỳ chọn chuyển ngay sang đồ họa tối giản không mất màn chơi.
4. **Kiểm thử tự động Giai đoạn 1 (`afterzero/hue/touch-control.test.mjs`):**
   - Unit test state machine đa điểm (`pointerdown`/`pointermove`/`pointercancel`/`clear`), `createFramePacer`, đồng bộ chiếu sáng Morin/tay FPS và kiểm tra nhất quán query `?day=27`.

---

## Giai đoạn 2 — Nâng cấp đồ họa tiệm cận Unreal Engine (Hoàn tất · Huế 28)

Mục tiêu: Nâng độ chân thực ánh sáng, vật liệu PBR, bóng đổ và không khí hoang tàn mưa bão miền Trung mà vẫn giữ 60 FPS trên iPhone 16 Pro Max.

1. **Ánh sáng điện ảnh & PBR chuẩn hóa (`pbr.js`, `materials.js`, `salon.js`, `district.js`, `fps-arms.js`):**
   - Áp dụng **ACES Filmic Tone Mapping** (`acesTone` / `filmicGrade`) trong không gian tuyến tính đồng nhất trên toàn bộ shader ngoài trời, nội thất Morin, nhân vật, vũng axit và tay FPS.
   - Nâng cấp specular theo mô hình **GGX microfacet** (`ggxSpec`) dựa trên độ nhám vật liệu thật (mặt đường ướt, thép cầu gỉ sét, gỗ/sảnh Morin, kim loại xe và đồng hồ/da tay FPS).
2. **Nổi khối vi bề mặt, bóng đổ & chớp súng cho xe cộ/zombie (`district.js`, `view.js`):**
   - Bổ sung `bumpNormal` từ luminance + `patina` để tăng nổi khối bề mặt cho xe, đạo cụ và zombie mà không thêm chi phí texture.
   - Truyền `sunlight` (`sunAt`) và `ground` contact AO (`setShadows`) cùng tia lửa súng `flash` và tia chớp `stormFlash` cho tất cả model tĩnh lẫn zombie động.
3. **Không khí Huế hoang tàn, rong rêu & mưa giông (`acid.js`, `materials.js`, `rain.js`, `salon.js`, `view.js`):**
   - Kết nối trực tiếp `stormFlash` (`game.level.lightning`) vào bầu trời, sông Hương, mặt đường ướt, cửa sổ Morin và các vệt mưa 3D (`rain.js`).
   - Thay vũng axit `Spitter` sang shader [`acid.js`](./afterzero/hue/acid.js) sủi bọt phát sáng có viền cháy xém ăn mặt đường.
   - Mở rộng vùng phản chiếu vũng nước cho đường Lê Lợi và chế độ `Dạo phố`.

---

## Giai đoạn 3 — Chiều sâu Gameplay FPS phong cách Left 4 Dead

Mục tiêu: Mang lại nhịp căng thẳng – bùng nổ – hồi phục đặc trưng của Left 4 Dead và khai thác hết bộ 6 zombie đặc biệt.

1. **AI Director thích ứng nhịp trận đấu (`encounters.js`, `route.js`):**
   - Theo dõi cường độ chiến đấu (`intensity`: sát thương nhận vào, lượng đạn, số zombie đang áp sát) để luân chuyển tự nhiên các pha *Build-Up → Peak Horde → Relax*, điều tiết đợt `runner`/horde và vị trí xuất hiện tiếp tế công bằng hơn.
2. **Chống trả & tương tác kỹ năng Zombie đặc biệt (`skills.js`, `campaign.js`, `view.js`):**
   - Hiển thị quỹ đạo đạn dịch độc của `Spitter` trước khi nổ thành vũng axit.
   - Cho phép dùng `Shove` (đẩy) ngắt đòn vồ giữa không trung của `Hunter` hoặc ngắt tiếng hú triệu hồi bầy của `Screamer` với phản hồi âm thanh/rung hình rõ ràng.
   - Rung camera có kiểm soát và hiệu ứng va đập khi `Brute` húc/giậm đất.
3. **Cảm giác súng & vũ khí phụ:**
   - Hoàn thiện độ giật nở tâm ngắm theo nhịp bắn liên tục, tia đạn/vỏ đạn và cân nhắc bổ sung vũ khí phụ/cận chiến để tăng lựa chọn sinh tồn khi hết băng đạn.

---

## Giai đoạn 4 — Tinh chỉnh hiệu năng iPhone 16 Pro Max & Kiểm thử phát hành

Mục tiêu: Đạt chất lượng phát hành ổn định trên Safari iOS (A18 Pro) và trình duyệt di động.

1. Tinh chỉnh ngưỡng pixel cho cấp **Chi tiết cao** (`prefs.quality = 2`) phù hợp màn hình `2868×1320` của iPhone 16 Pro Max mà không gây throttling nhiệt kéo dài.
2. Kiểm tra rò rỉ bộ nhớ GPU, loại bỏ hoàn toàn các phân bổ tạm trong render loop.
3. Chạy trọn bộ kịch bản kiểm thử tự động + Playwright WebGL qua cả 4 chế độ (`Sinh tồn`, `Cả tuyến`, `Dạo phố`, `?morin`, `?infected`) với 0 lỗi trước khi gắn mốc phát hành trên `main`.

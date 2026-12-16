# AGENTS.md — Quy tắc & Kiến trúc phát triển Afterzero Huế

## 1. Tổng quan dự án

- **Kho mã nguồn:** `https://github.com/kanz510/test-game`
- **Bản game chính đang phát triển:** [`afterzero/hue/`](./afterzero/hue/index.html) — Game FPS sinh tồn zombie góc nhìn thứ nhất bối cảnh Huế hiện đại (Cầu Trường Tiền – ngã tư Lê Lợi / Hùng Vương – Khách sạn Saigon Morin), chạy trực tiếp trên **Three.js r169** (`afterzero/three.js`), tối ưu cho **Safari trên iPhone 16 Pro Max**.
- **Module dùng chung (`afterzero/1997/`):** Các file lõi như `campaign.js`, `paths.js`, `scenery.js`, `cast.js`, `sound.js`, `software.js`, `impacts.js`, `screen.css` được `afterzero/hue/` import trực tiếp. Mọi chỉnh sửa vào `afterzero/1997/` bắt buộc phải giữ tương thích ngược và vượt qua cả bộ test của `afterzero/1997/`.
- **Kho asset gốc (`asset-inbox`):** Nhánh `origin/asset-inbox` chứa 40 asset Blender GLB (`LOD0/1/2`, texture 1K–2K, rig 23 xương) và script đóng gói `afterzero/hue/pack-district.py`, `pack-fps-arms.py`, `special_poses.py`. Không gộp `asset-inbox` thô vào `main`; chỉ đóng gói các `.bin` / `.webp` / `.jpg` tối ưu sang `afterzero/hue/`.
- **Bản legacy gốc ở thư mục root (`index.html`, `Build/`, `StreamingAssets/`, `server.py`):** Bản Unity WebGL cũ ("My Perfect Hotel"). Không chỉnh sửa hoặc trộn lẫn logic của bản legacy này vào `afterzero/`.

---

## 2. Nguyên tắc kỹ thuật bắt buộc

1. **Kế thừa, không viết lại từ đầu:**
   - Bảo toàn toàn bộ kiến trúc hiện có: hệ thống shader `materials.js` / `patina.js` / `salon.js` / `district.js`, `fps-arms.js`, cơ chế AI `encounters.js` / `skills.js`, nhạc động `score.js`, chế độ `Sinh tồn`, `Cả tuyến`, `Dạo phố`, `?morin`, `?infected`, `?hero`, `?prop`.
2. **Định hướng mỹ thuật — Photorealistic tiệm cận Unreal Engine (KHÔNG chibi):**
   - Ánh sáng thực tế, độ tương phản điện ảnh (tone mapping chuẩn, PBR roughness/metallic/normal rõ khối), vật liệu bê tông ướt, thép gỉ bong sơn, tường vôi rêu mốc, vũng nước phản chiếu và bụi bẩn tự nhiên.
   - Tuyệt đối không dùng màu bệt hoạt hình, viền toon hoặc tỷ lệ đầu to chibi.
3. **Gameplay FPS Zombie phong cách Left 4 Dead:**
   - Giữ góc nhìn thứ nhất (FPS), nhịp độ chiến đấu theo bầy (horde), đẩy lùi (`Shove`), nạp đạn chiến thuật, cảnh báo zombie đặc biệt (`Runner`, `Hunter/Grab`, `Spitter`, `Brute`, `Screamer`, `Crawler`), cứu thương & tiếp tế theo khu vực, và từng bước phát triển AI Director linh hoạt.
4. **Tối ưu Three.js cho Safari trên iPhone 16 Pro Max (iOS WebKit):**
   - **Ngân sách pixel & framebuffer:** Tận dụng cơ chế tái sử dụng WebGL drawing buffer + `setViewport` của `afterzero/hue/view.js` để tránh nháy đen khi đổi độ phân giải thích ứng hoặc ẩn/hiện thanh địa chỉ Safari.
   - **120Hz ProMotion frame-pacing:** Tránh bước nhảy khung hình lệch nhịp khiến khung hình giật giữa 60 FPS và 40 FPS.
   - **Draw calls & Texture:** Gộp mesh tĩnh theo batch 16-bit index (`detail-level.js` tier LOD theo khoảng cách), hạn chế `discard` trên vật liệu mờ/tán lá (`foliage` tách riêng khỏi vật liệu đục), tránh phân bổ `Vector3`/`Matrix4`/buffer mới mỗi frame trong render loop.
   - **Cảm ứng đa điểm đồng thời (Multi-Touch):** Joystick trái + xoay góc nhìn bên phải + bắn/nhảy/đẩy/ngắm phải hoạt động độc lập qua `pointerId` (`touch-action: none`), tuyệt đối không cộng dồn delta xoay camera giữa 2 ngón và không giữ kẹt trạng thái khi mất focus/huỷ chạm (`pointercancel`, `blur`, `visibilitychange`).
5. **Quản lý cache ESM (`?day=N`):**
   - `afterzero/hue/index.html` và các import nội bộ sử dụng query version (`?day=...`). Khi sửa file JS/CSS được import qua query version, phải cập nhật đồng bộ chuỗi version ở tất cả điểm import để Safari iOS không trộn file cũ và file mới.

---

## 3. Quy trình Git, Kiểm thử & Triển khai

1. **Sao lưu trước khi sửa đổi lớn:** Luôn tạo nhánh `backup/<ten-moc>` từ `main` và đẩy lên `origin` trước mỗi đợt tái cấu trúc lớn (mốc khởi đầu: `backup/pre-takeover-hue26` tại commit `5f78511`).
2. **Không force push** lên `main` hoặc `asset-inbox`.
3. **Kiểm thử bắt buộc trước khi cập nhật `main`:**
   - **Unit & Simulation Tests:**
     ```powershell
     node --test afterzero/hue/*.test.mjs afterzero/1997/*.test.mjs
     ```
     Tất cả các bộ test phải đạt **100% PASS** (exit code `0`).
   - **WebGL Runtime Smoke Test:** Kiểm tra khởi chạy thực tế không lỗi console/HTTP/shader trên viewport ngang iPhone 16 Pro Max (`932×430`, `deviceScaleFactor: 3`, cảm ứng chạm) cho ít nhất 3 tuyến: `/afterzero/hue/index.html`, `?morin`, và `?infected`.
4. **Quy ước file mã nguồn:** UTF-8, xuống dòng chuẩn LF (`\n`), không lưu file tạm hoặc ảnh chụp test vào repository.

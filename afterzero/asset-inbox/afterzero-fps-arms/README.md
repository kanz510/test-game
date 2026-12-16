# Afterzero FPS Arms (`afterzero-fps-arms`)

Bộ cánh tay góc nhìn thứ nhất (First-Person View) cho nhân vật chính game sinh tồn zombie **Afterzero** (bối cảnh Huế hiện đại): hai cánh tay nam giới Việt Nam trưởng thành rám nắng, bàn tay giải phẫu tách đủ 5 ngón kèm móng tay, tay áo xanh ô liu bạc màu xắn gấu, và đồng hồ mặt tròn màu đen trên cổ tay trái. Không gắn vũ khí hay phông nền.

---

## Thông số kỹ thuật

- **File GLB:** `afterzero_fps_arms.glb` (`5.560.136` bytes ≈ `5,30 MB`, tự chứa toàn bộ mesh, vật liệu, texture và xương)
- **Tổng số đa giác:** **`9.224` tam giác** (`7.416` đỉnh)
  - `Arm_L`: `3.702` tam giác (`2.949` đỉnh)
  - `Arm_R`: `3.698` tam giác (`3.066` đỉnh)
  - `Sleeve_L`: `600` tam giác (`533` đỉnh)
  - `Sleeve_R`: `600` tam giác (`527` đỉnh)
  - `Watch_L`: `624` tam giác (`341` đỉnh)
- **Kích thước thực (đơn vị mét `m`):**
  - Hệ trục glTF / Three.js (`Y-up`, `-Z` hướng tới trước): **`0.52 × 0.25 × 0.63 m`**
  - Hệ trục Blender (`Z-up`, `+Y` hướng tới trước): **`0.5225 × 0.6256 × 0.2474 m`**
- **Tối ưu WebGL / Safari iPhone:**
  - Tổng số bone: `37` (nằm gọn dưới giới hạn uniform WebGL trên iOS).
  - Texture tối đa `2048×2048`, dùng JPEG cho BaseColor và PNG cho Normal/Roughness để giảm dung lượng tải & giải mã GPU trên thiết bị di động.
  - Đã kiểm tra import lại vào Blender 4.5.9 LTS (`0` đỉnh không có trọng số xương) và hiển thị trực tiếp trên Three.js `0.175.0` (`0` lỗi console).

---

## Vật liệu PBR & Texture (nhúng trong GLB)

| Vật liệu | Mesh áp dụng | Texture nhúng | Độ phân giải | Định dạng |
|---|---|---|---|---|
| `Mat_Survivor_Skin` | `Arm_L`, `Arm_R` | `skin_v2_BaseColor` | `2048×2048` | JPEG |
| `Mat_Survivor_Skin` | `Arm_L`, `Arm_R` | `skin_v2_Normal` | `2048×2048` | PNG |
| `Mat_Survivor_Skin` | `Arm_L`, `Arm_R` | `skin_v2_Roughness` | `1024×1024` | PNG |
| `Mat_Olive_Sleeve` | `Sleeve_L`, `Sleeve_R` | `sleeve_v2_BaseColor` | `1024×1024` | JPEG |
| `Mat_Olive_Sleeve` | `Sleeve_L`, `Sleeve_R` | `sleeve_v2_Normal` | `1024×1024` | PNG |
| `Mat_Olive_Sleeve` | `Sleeve_L`, `Sleeve_R` | `sleeve_v2_Roughness` | `512×512` | PNG |
| `Mat_Watch_Case` | `Watch_L` (vỏ & dây) | PBR scalar (`Metallic 0.35`, `Roughness 0.42`) | — | — |
| `Mat_Watch_Dial` | `Watch_L` (mặt số) | `watch_dial` | `512×512` | PNG |

---

## Hệ thống xương & Animation

- **Armature:** `FPS_Arms_Rig` (`37` bones)
  - Gốc: `FPS_Root`
  - Tay trái (`_L`): `UpperArm_L` → `Forearm_L` (khuỷu tay) → `Hand_L` (cổ tay) → `Thumb_01..03_L`, `Index_01..03_L`, `Middle_01..03_L`, `Ring_01..03_L`, `Pinky_01..03_L`
  - Tay phải (`_R`): `UpperArm_R` → `Forearm_R` (khuỷu tay) → `Hand_R` (cổ tay) → `Thumb_01..03_R`, `Index_01..03_R`, `Middle_01..03_R`, `Ring_01..03_R`, `Pinky_01..03_R`
- **Animation:** Không kèm clip animation sẵn; model xuất ở rest/bind pose chuẩn để Three.js xoay khớp trực tiếp hoặc gắn animation cầm vũ khí (đã kiểm tra biến dạng uốn ngón tay cầm súng tại `preview/afterzero_arms_grip_pose.png`).

---

## Ảnh preview đính kèm

- `preview/afterzero_arms_fps.png` — Góc nhìn thứ nhất (FPS)
- `preview/afterzero_arms_top.png` — Góc nhìn từ trên xuống toàn bộ hai tay
- `preview/afterzero_arms_watch_left.png` — Cận cảnh đồng hồ mặt tròn đen cổ tay trái
- `preview/afterzero_arms_hands_closeup.png` — Cận cảnh bàn tay, khớp ngón và móng tay
- `preview/afterzero_arms_grip_pose.png` — Kiểm tra gập khớp ngón tư thế cầm vũ khí

---

## Nguồn tài nguyên & Bản quyền

- **Lưới giải phẫu cơ bản:** `GEO-body_male_realistic` từ bộ **Blender Foundation Human Base Meshes Bundle v1.0.0** (phát hành chính thức trên `download.blender.org`, giấy phép **CC0 1.0 Universal**).
- **Phần dựng mới & hoàn thiện:** Cắt tách, căn chỉnh tư thế FPS, tối ưu đa giác, tay áo xắn gấu, đồng hồ mặt tròn, vẽ mặt số, shader/bake PBR Cycles (lỗ chân lông, gân tay, bụi bẩn, AO) và hệ thống xương 37 khớp được dựng mới trong **Blender 4.5.9 LTS**.
- Đồng bộ màu da, áo xanh ô liu và đồng hồ theo tài liệu tham chiếu nhân vật do chủ dự án cung cấp (không upload ảnh tham chiếu gốc lên repo).

# Zombie Nhân Viên Khách Sạn Morin (`04-zombie-morin-staff`)

Zombie nhân viên khách sạn Saigon Morin Huế, mặc áo gile cổ điển màu đỏ đô bên ngoài sơ mi trắng kèm nơ cổ lệch, quần âu đen và giày tây cũ rách bẩn.

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`8,632,256` bytes ≈ `8.23 MB`, glTF 2.0 nhúng đầy đủ texture, xương & 11 animation)
- **LOD bổ sung:**
  - `lod1.glb`: `4,214` tam giác (`8,434,900` bytes)
  - `lod2.glb`: `2,100` tam giác (`8,309,928` bytes)
- **Tổng số tam giác (LOD0):** **`8,105` tam giác** (`Zombie_Body` + `Zombie_Outfit`, 2 draw calls)
- **Kích thước thực (m):**
  - Hệ trục Three.js (`Y-up`, `-Z` hướng tới trước): **`0.85 × 1.73 × 0.33 m`** (cao `1.73 m`, chân chạm gốc `Y = 0`)
- **Hệ thống xương:** `Afterzero_Zombie_Rig` — **`23` bones** (chung cấu trúc cho toàn bộ 4 mẫu zombie)
  - `Root`, `Hips`, `Spine`, `Spine1`, `Chest`, `Neck`, `Head`, `Shoulder_L/R`, `UpperArm_L/R`, `Forearm_L/R`, `Hand_L/R`, `Thigh_L/R`, `Shin_L/R`, `Foot_L/R`, `Toe_L/R`
- **Animation nhúng (in-place, 30 fps):** `Attack_01`, `Attack_02`, `Death_01`, `Death_02`, `Hit_Front`, `Hit_Left`, `Hit_Right`, `Idle`, `Run`, `Stagger`, `Walk`

---

## Vật liệu PBR & Texture (`≤ 2048×2048`)

Vật liệu chuẩn glTF `Principled BSDF` (`Mat_Zombie_Skin`, `Mat_Zombie_Outfit`), không bake bóng đổ môi trường vào BaseColor:

| Texture | Độ phân giải | Định dạng |
|---|---|---|
| `outfit_BaseColor` | `2048x2048` | JPEG |
| `outfit_Metallic-outfit_Roughness` | `1024x1024` | PNG |
| `outfit_Normal` | `2048x2048` | PNG |
| `skin_BaseColor` | `2048x2048` | JPEG |
| `skin_Normal` | `2048x2048` | PNG |
| `skin_Roughness` | `1024x1024` | PNG |

---

## Ảnh preview

- `preview/front.png` — Mặt trước
- `preview/back.png` — Mặt sau
- `preview/side_left.png` — Mặt bên trái
- `preview/iso.png` — Góc 3/4 tổng thể

---

## Nguồn tài nguyên & Giấy phép

- **Lưới giải phẫu gốc:** `GEO-body_male_realistic` từ **Blender Foundation Human Base Meshes Bundle v1.0.0** (`download.blender.org`, giấy phép **CC0 1.0 Universal**).
- **Trang phục, giày, tóc, vật liệu PBR, xương & 11 animation:** Dựng mới bằng **Blender 4.5.9 LTS** cho dự án Afterzero (hợp lệ cho sử dụng thương mại và mã nguồn mở).

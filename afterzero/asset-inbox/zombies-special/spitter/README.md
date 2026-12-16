# Special Zombie: Spitter (Afterzero Huế) (`spitter`)

Zombie đặc biệt **Spitter** (Huế hiện đại), nữ giới Việt Nam hốc hác, tóc dài ngang vai rối bẩn, khoác áo blouse/áo choàng lao động phanh cúc màu xanh bạc hà cũ dính vết bẩn bên ngoài áo thun xám, quần tối màu và giày lười mòn. Tấn công tầm xa (`Spit_Windup`, `Spit`, `Recover`).

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`10,324,016` bytes ≈ `9.85 MB`, glTF 2.0 nhúng đầy đủ texture, xương & `14` animation)
- **LOD bổ sung:**
  - `lod1.glb`: `4,996` tam giác (`10,092,300` bytes)
  - `lod2.glb`: `2,244` tam giác (`9,952,264` bytes)
- **Tổng số tam giác (LOD0):** **`9,951` tam giác** (`Zombie_Body` + `Zombie_Outfit`, 2 draw calls)
- **Kích thước thực (m):**
  - Hệ trục Three.js (`Y-up`, `-Z` hướng tới trước): **`0.80 × 1.64 × 0.31 m`** (cao `1.64 m`, chạm gốc `Y = 0`)
- **Hệ thống xương:** `Afterzero_Zombie_Rig` — **`23` bones** (tương thích hoàn toàn với 4 zombie chuẩn)
  - `Root`, `Hips`, `Spine`, `Spine1`, `Chest`, `Neck`, `Head`, `Shoulder_L/R`, `UpperArm_L/R`, `Forearm_L/R`, `Hand_L/R`, `Thigh_L/R`, `Shin_L/R`, `Foot_L/R`, `Toe_L/R`
- **Animation nhúng (in-place, 30 fps):** `Attack_01`, `Attack_02`, `Death_01`, `Death_02`, `Hit_Front`, `Hit_Left`, `Hit_Right`, `Idle`, `Recover`, `Run`, `Spit`, `Spit_Windup`, `Stagger`, `Walk`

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

- **Ảnh tham chiếu thiết kế:** Bộ sheet **Google Flow Nano Banana 3 (2K)** dự án Afterzero Huế.
- **Lưới giải phẫu gốc:** `GEO-body_female_realistic` từ **Blender Foundation Human Base Meshes Bundle v1.0.0** (`download.blender.org`, giấy phép **CC0 1.0 Universal**).
- **Trang phục, giày/dép, tóc, vật liệu PBR, xương & `14` animation:** Dựng mới bằng **Blender 4.5.9 LTS** cho dự án Afterzero (hợp lệ cho sử dụng thương mại và mã nguồn mở).

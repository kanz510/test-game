# Special Zombie: Brute (Afterzero Huế) (`brute`)

Zombie đặc biệt **Brute** (Huế hiện đại), nam giới cơ bắp vạm vỡ đồ sộ, vai rộng gân guốc đầy vết bẩn và máu khô, mặc áo ba lỗ sờn rách, quần túi hộp công nhân nâu đất và bốt nặng. Lao húc và đập đất (`Charge`, `Slam`).

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`10,007,656` bytes ≈ `9.54 MB`, glTF 2.0 nhúng đầy đủ texture, xương & `13` animation)
- **LOD bổ sung:**
  - `lod1.glb`: `4,998` tam giác (`9,765,908` bytes)
  - `lod2.glb`: `2,595` tam giác (`9,629,364` bytes)
- **Tổng số tam giác (LOD0):** **`9,856` tam giác** (`Zombie_Body` + `Zombie_Outfit`, 2 draw calls)
- **Kích thước thực (m):**
  - Hệ trục Three.js (`Y-up`, `-Z` hướng tới trước): **`1.09 × 1.90 × 0.45 m`** (cao `1.90 m`, chạm gốc `Y = 0`)
- **Hệ thống xương:** `Afterzero_Zombie_Rig` — **`23` bones** (tương thích hoàn toàn với 4 zombie chuẩn)
  - `Root`, `Hips`, `Spine`, `Spine1`, `Chest`, `Neck`, `Head`, `Shoulder_L/R`, `UpperArm_L/R`, `Forearm_L/R`, `Hand_L/R`, `Thigh_L/R`, `Shin_L/R`, `Foot_L/R`, `Toe_L/R`
- **Animation nhúng (in-place, 30 fps):** `Attack_01`, `Attack_02`, `Charge`, `Death_01`, `Death_02`, `Hit_Front`, `Hit_Left`, `Hit_Right`, `Idle`, `Run`, `Slam`, `Stagger`, `Walk`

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
- **Lưới giải phẫu gốc:** `GEO-body_male_realistic` từ **Blender Foundation Human Base Meshes Bundle v1.0.0** (`download.blender.org`, giấy phép **CC0 1.0 Universal**).
- **Trang phục, giày/dép, tóc, vật liệu PBR, xương & `13` animation:** Dựng mới bằng **Blender 4.5.9 LTS** cho dự án Afterzero (hợp lệ cho sử dụng thương mại và mã nguồn mở).

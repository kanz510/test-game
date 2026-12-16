# Toyota Vios Sedan (Việt Nam) (`08-toyota-vios`)

Ô tô sedan Toyota Vios bản Việt Nam đúng tỷ lệ, đầy đủ nội thất đơn giản (ghế trước/sau, táp-lô, vô-lăng), 4 bánh vành đúc tách riêng (`Wheel_FL/FR/RL/RR`), 4 cửa tách riêng có pivot đúng trục bản lề (`Door_FL/FR/RL/RR`), kính trong mờ và sơn `Mat_Vehicle_Paint` đổi màu.

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`1,565,080` bytes ≈ `1.49 MB`)
- **LOD bổ sung:**
  - `lod1.glb`: `5,708` tam giác (`1,374,688` bytes)
  - `lod2.glb`: `3,108` tam giác (`1,259,440` bytes)
- **Tổng số tam giác (LOD0):** **`10,392` tam giác**
- **Object tách rời:** `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`, `Body_Interior`, `Door_FL`, `Door_FR`, `Door_RL`, `Door_RR` (bánh xe có pivot tại tâm trục để lập trình quay)
- **Kích thước thực (m):** **`2.03 × 1.47 × 4.49 m`** (Three.js `Y-up`, `-Z` hướng tới trước, bánh chạm `Y = 0`)
- **Tham chiếu thực tế:** 4.425 × 1.730 × 1.475 m (chiều dài cơ sở 2.550 m, 4 cửa tách riêng đặt pivot tại bản lề, có nội thất)

---

## Vật liệu PBR & Đổi màu sơn

- `Mat_Vehicle_Paint` — Vật liệu sơn xe riêng biệt, có thể đổi màu sơn trực tiếp qua `material.color` trong Three.js.
- `Mat_Vehicle_Trim` — Vật liệu PBR tổng hợp (lốp, vành hợp kim/nan hoa, yên, khung thép, đèn, bụi đường Huế) bake chuẩn glTF không dính bóng môi trường:
- `Mat_Vehicle_Glass` — Kính chắn gió / chóa đèn bán trong suốt.

| Texture | Độ phân giải | Định dạng |
|---|---|---|
| `vehicle_trim_BaseColor` | `2048x2048` | JPEG |
| `vehicle_trim_Metallic-vehicle_trim_Roughness` | `1024x1024` | PNG |
| `vehicle_trim_Normal` | `2048x2048` | PNG |

---

## Ảnh preview

- `preview/front.png` — Mặt trước
- `preview/back.png` — Mặt sau
- `preview/side_left.png` — Mặt bên trái
- `preview/iso.png` — Góc 3/4 tổng thể

---

## Nguồn tài nguyên & Giấy phép

- Dựng mới hoàn toàn bằng **Blender 4.5.9 LTS** dựa trên kích thước công bố của nhà sản xuất tại Việt Nam; sử dụng hợp lệ cho dự án Afterzero.

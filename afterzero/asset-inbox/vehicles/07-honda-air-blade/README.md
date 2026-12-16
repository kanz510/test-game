# Honda Air Blade 125/160 (`07-honda-air-blade`)

Xe tay ga thể thao Honda Air Blade đặc trưng đường phố Việt Nam, hầm giữa liền khối, đầu đèn đôi góc cạnh, giảm xóc sau đôi, hai bánh đúc tách riêng và vật liệu sơn `Mat_Vehicle_Paint` đổi màu.

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`1,990,648` bytes ≈ `1.90 MB`)
- **LOD bổ sung:**
  - `lod1.glb`: `3,307` tam giác (`1,878,772` bytes)
  - `lod2.glb`: `1,804` tam giác (`1,811,056` bytes)
- **Tổng số tam giác (LOD0):** **`6,016` tam giác**
- **Object tách rời:** `Wheel_Front`, `Wheel_Rear`, `Chassis` (bánh xe có pivot tại tâm trục để lập trình quay)
- **Kích thước thực (m):** **`0.70 × 1.14 × 1.80 m`** (Three.js `Y-up`, `-Z` hướng tới trước, bánh chạm `Y = 0`)
- **Tham chiếu thực tế:** 1.887 × 0.686 × 1.086 m (chiều dài cơ sở 1.286 m, hầm giữa thể thao, đèn pha đôi)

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

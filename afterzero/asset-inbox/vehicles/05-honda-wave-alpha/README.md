# Honda Wave Alpha 110cc (`05-honda-wave-alpha`)

Xe máy phổ thông Honda Wave Alpha 110cc Việt Nam đúng tỷ lệ thực, khung underbone, yếm trước, đồng hồ, ống xả mạ bạc, hai bánh nan hoa tách riêng (`Wheel_Front`, `Wheel_Rear`) và vật liệu sơn `Mat_Vehicle_Paint` đổi màu tự do.

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`2,105,036` bytes ≈ `2.01 MB`)
- **LOD bổ sung:**
  - `lod1.glb`: `3,142` tam giác (`2,000,516` bytes)
  - `lod2.glb`: `1,713` tam giác (`1,924,300` bytes)
- **Tổng số tam giác (LOD0):** **`5,716` tam giác**
- **Object tách rời:** `Wheel_Front`, `Wheel_Rear`, `Chassis` (bánh xe có pivot tại tâm trục để lập trình quay)
- **Kích thước thực (m):** **`0.70 × 1.10 × 1.80 m`** (Three.js `Y-up`, `-Z` hướng tới trước, bánh chạm `Y = 0`)
- **Tham chiếu thực tế:** 1.913 × 0.689 × 1.076 m (chiều dài cơ sở 1.224 m, vành nan hoa 17 inch)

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

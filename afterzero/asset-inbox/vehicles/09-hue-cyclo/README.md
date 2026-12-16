# Xích Lô Du Lịch Huế (`09-hue-cyclo`)

Xích lô du lịch truyền thống Huế với khoang khách phía trước, đệm da sẫm màu, mui vải bạt xanh đặc trưng Nghiệp đoàn Xích lô Huế, bộ truyền động xe đạp phía sau và 3 bánh nan hoa tách riêng.

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`1,781,588` bytes ≈ `1.70 MB`)
- **LOD bổ sung:**
  - `lod1.glb`: `3,368` tam giác (`1,676,956` bytes)
  - `lod2.glb`: `1,838` tam giác (`1,612,188` bytes)
- **Tổng số tam giác (LOD0):** **`6,132` tam giác**
- **Object tách rời:** `Wheel_FL`, `Wheel_FR`, `Wheel_Rear`, `Cyclo_Frame` (bánh xe có pivot tại tâm trục để lập trình quay)
- **Kích thước thực (m):** **`0.88 × 1.64 × 2.44 m`** (Three.js `Y-up`, `-Z` hướng tới trước, bánh chạm `Y = 0`)
- **Tham chiếu thực tế:** 2.45 × 0.90 × 1.65 m (3 bánh nan hoa tách riêng `Wheel_FL/FR/Rear`, mui vải gấp du lịch Huế)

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

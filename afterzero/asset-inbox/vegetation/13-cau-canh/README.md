# Cây Cau Cảnh Huế (`13-cau-canh`)

Cụm cau cảnh / cau vua sân vườn Huế với thân đốt vòng mảnh dẻ chuyển bẹ xanh trên ngọn và tán tàu lá lông chim rủ tự nhiên cắt alpha sạch; tách `Trunk_Branches` và `Foliage_Canopy`.

---

## Thông số kỹ thuật

- **File chính (LOD0):** `model.glb` (`1,168,464` bytes ≈ `1.11 MB`)
- **LOD bổ sung:**
  - `lod1.glb`: `1,322` tam giác (`1,131,380` bytes)
  - `lod2.glb`: `795` tam giác (`1,115,384` bytes)
- **Tổng số tam giác (LOD0):** **`2,440` tam giác** (`Trunk_Branches` + `Foliage_Canopy`)
- **Object tách rời:** `Trunk_Branches` (gốc & cành), `Foliage_Canopy` (tán lá cắt alpha, thuận tiện gắn shader gió đung đưa)
- **Kích thước thực (m):** **`5.33 × 6.19 × 5.38 m`** (gốc thân chạm `Y = 0`)

---

## Vật liệu PBR & Texture (`≤ 1024×1024`)

- `Mat_Bark` — Vỏ cây PBR (BaseColor, Normal, Roughness), không dính bóng đổ.
- `Mat_Foliage` — Cụm lá/hoa cắt `MASK` / `ALPHA_CLIP` hai mặt (`512×512` RGBA sạch nền).

| Texture | Độ phân giải | Định dạng |
|---|---|---|
| `bark_BaseColor` | `1024x1024` | JPEG |
| `bark_Normal` | `1024x1024` | PNG |
| `bark_Roughness` | `512x512` | PNG |
| `foliage_BaseColor` | `512x512` | PNG |
| `foliage_Normal` | `512x512` | PNG |

---

## Ảnh preview

- `preview/front.png` — Mặt trước
- `preview/back.png` — Mặt sau
- `preview/side_left.png` — Mặt bên trái
- `preview/iso.png` — Góc 3/4 tổng thể

---

## Nguồn tài nguyên & Giấy phép

- Dựng mới bằng **Blender 4.5.9 LTS** (hình khối thân tán và texture lá/hoa tạo mới trực tiếp); hợp lệ cho dự án Afterzero.

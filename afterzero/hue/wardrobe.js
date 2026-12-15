// Cut the additional surfaces in bind space. Keep the original bone layout
// so the scalp, loose locks and shirt collar move in a single skinned draw.
export function dress(body, geometry) {
  const { position, skin, occlusion } = body.attributes;
  const points = Array.from(position.array),
    weights = Array.from(skin.array),
    ao = Array.from(occlusion.array),
    indices = Array.from(body.index.array);
  function vertex(x, y, z, part, shade = 218) {
    const bone = part === 6 ? 2 : 1;
    weights.push(bone, bone, 0, part);
    points.push(x, y, z);
    ao.push(shade);
    return ao.length - 1;
  }
  function strip(rows, part) {
    let previous;
    for (const row of rows) {
      const next = row.map(([x, y, z, shade]) => vertex(x, y, z, part, shade));
      if (previous)
        for (let j = 1; j < next.length; j++) {
          indices.push(previous[j - 1], previous[j], next[j], previous[j - 1], next[j], next[j - 1]);
        }
      previous = next;
    }
  }
  const tau = Math.PI * 2;
  // Taper the hairline around the ears and extend it down the nape.
  function scalp(a, t, extra = 0) {
    const front = Math.cos(a),
      side = Math.sin(a);
    const limit = 1.66 - 0.83 * front + 0.075 * Math.sin(6 * a) + 0.033 * Math.cos(13 * a);
    const phi = t * limit;
    const radius = Math.sin(phi) * (1 + extra);
    return [
      0.087 * side * radius - 0.014 * (1 - t),
      1.743 + 0.149 * Math.cos(phi) + extra * 0.035,
      0.056 + 0.132 * front * radius - 0.022 * (1 - t),
      240 - t * 72,
    ];
  }
  strip(
    Array.from({ length: 9 }, (_, j) => Array.from({ length: 33 }, (_, k) => scalp((tau * k) / 32, j / 8))),
    6,
  );
  for (let k = 0; k < 53; k++) {
    const a = (k * tau) / 53,
      reach = 0.99 + 0.14 * Math.sin(17 * k) + 0.105 * Math.cos(7 * k);
    const rows = [];
    for (const t of [0, 0.53, 1]) {
      const center = a + 0.23 * t + 0.06 * Math.cos(k * 3);
      const half = 0.115 * (1 - 0.97 * t);
      const depth = 0.48 + (reach - 0.48) * t;
      rows.push([
        scalp(center - half, depth, 0.07),
        scalp(center, depth, 0.16),
        scalp(center + half, depth, 0.064),
      ]);
    }
    strip(rows, 6);
  }
  for (const s of [-1, 1]) {
    strip(
      [
        [
          [s * 0.027, 1.535, 0.125],
          [s * 0.091, 1.596, 0.039],
          [s * 0.088, 1.56, -0.06],
        ],
        [
          [s * 0.048, 1.478, 0.163],
          [s * 0.13, 1.533, 0.093],
          [s * 0.122, 1.51, -0.083],
        ],
        [
          [s * 0.022, 1.397, 0.19],
          [s * 0.108, 1.478, 0.16],
          [s * 0.162, 1.479, -0.055],
        ],
      ],
      7,
    );
    strip(
      [
        [
          [s * 0.024, 1.392, 0.188],
          [s * 0.106, 1.477, 0.158],
        ],
        [
          [s * 0.018, 1.361, 0.19],
          [s * 0.135, 1.438, 0.181],
        ],
        [
          [s * 0.015, 1.313, 0.179],
          [s * 0.043, 1.349, 0.187],
        ],
      ],
      7,
    );
  }
  return geometry(
    { position: [points, 3], skin: [weights, 4], occlusion: [ao, 1] },
    new Uint16Array(indices),
  );
}

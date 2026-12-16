// Render only at the edges, leaving the reticle and buttons clear.
export function lens(parent) {
  const layer = document.createElement('div');
  layer.className = 'rain-lens';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 12; i++) {
    const bead = document.createElement('i');
    const x = 5 + ((i * 7.19) % 23);
    bead.style.left = (i % 2 ? 100 - x : x) + '%';
    bead.style.top = 3 + ((i * 17) % 49) + '%';
    bead.style.width = 5 + (i % 5) * 1.6 + 'px';
    bead.style.animationDuration = 4.8 + (i % 4) * 0.72 + 's';
    bead.style.animationDelay = -i * 1.71 + 's';
    layer.append(bead);
  }
  parent.prepend(layer);
  return (game, enabled) => {
    const visible = enabled && !game.explore && game.level.rain > 0.05;
    if (layer.hidden === visible) layer.hidden = !visible;
    if (visible) layer.style.opacity = (game.aiming ? 0.18 : 0.54) * game.level.rain;
  };
}

'use strict';

// Where the lyric strip opens. With 启动居中 on, the strip appears in the
// centre of the primary display's work area — the most eye-catching spot on
// the desktop — no matter where it was dragged before closing. A stored
// size is still honoured because resizing is a preference; only the position
// resets. With the option off, the previous behaviour applies: the last
// persisted bounds, or the legacy bottom-centre spot on first run.
function launchBounds(display, saved, launchCenter, defWidth, defHeight) {
  const width = Number(saved && saved.width) || defWidth;
  const height = Number(saved && saved.height) || defHeight;
  const wa = display.workArea;
  if (launchCenter) {
    return {
      x: Math.round(wa.x + (wa.width - width) / 2),
      y: Math.round(wa.y + (wa.height - height) / 2),
      width,
      height
    };
  }
  if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
    return { x: saved.x, y: saved.y, width, height };
  }
  return {
    x: Math.round(wa.x + (wa.width - width) / 2),
    y: Math.round(wa.y + wa.height - height - 96),
    width,
    height
  };
}

module.exports = { launchBounds };

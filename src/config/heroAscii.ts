// Settings for the ASCII picture in the hero. Change the feel here, not in the engine.
export const heroAscii = {
  // Blank characters around the picture. Scattered characters fly into this room instead of piling up at an edge.
  padCols: 60,
  padRows: 40,
  // 0 turns an effect off, 1 is the tested default.
  twinkle: 1,
  scatter: 1,
  // Where the flower is inside the original 736 x 981 illustration. The twinkle stays out of this area.
  // Each entry is [centre x, centre y, radius x, radius y].
  flower: [
    [350, 420, 150, 150],
    [445, 405, 52, 48],
    [330, 262, 100, 100],
    [410, 560, 52, 106],
  ],
  // The part of the illustration that the text picture covers, in illustration pixels.
  imageBox: { x: 55, y: 75, width: 635, height: 840 },
} as const;

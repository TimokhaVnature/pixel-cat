const PALETTE = {
  ".": null,
  "k": "#261b24", // контур
  "w": "#fff5e4", // белый мех
  "g": "#98877f", // серо-коричневые пятна
  "p": "#e2a5a1", // уши/нос
  "e": "#1c151c", // глаза
  "y": "#ffcf56", // акцент/звёзды
  "t": "#d96b6b", // клубок
  "l": "#68b35e", // листья
  "c": "#9c5c3c"  // горшок
};

const CAT_FRAMES = {
  idle: [
    "........................",
    "....kk............kk....",
    "...kwwk..........kwwk...",
    "...kwpwk........kwpwk...",
    "...kwwwwkkkkkkkkwwwwk...",
    "...kwwwwggggggggwwwwk...",
    "...kwwwwwwwwwwwwwwwwk...",
    "...kwwwewwwwwwwewwwwk...",
    "...kwwwewwwwwwwewwwwk...",
    "...kwwwwwwkpkwwwwwwwk...",
    "...kwwwwwwk.kwwwwwwwk...",
    "....kkkkkkkkkkkkkkkk....",
    ".....kwwwwggggwwwwk.....",
    "....kwwwwggggggwwwwk.kk.",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwkwwwwwwwkwwk..kk.",
    "....kwwkwwwwwwwkwwk.....",
    ".....kk..kk..kk..kk.....",
    "........................"
  ],
  blink: [
    "........................",
    "....kk............kk....",
    "...kwwk..........kwwk...",
    "...kwpwk........kwpwk...",
    "...kwwwwkkkkkkkkwwwwk...",
    "...kwwwwggggggggwwwwk...",
    "...kwwwwwwwwwwwwwwwwk...",
    "...kwwwwwwwwwwwwwwwwk...",
    "...kwwwekkwwwwkkewwwk...",
    "...kwwwwwwkpkwwwwwwwk...",
    "...kwwwwwwk.kwwwwwwwk...",
    "....kkkkkkkkkkkkkkkk....",
    ".....kwwwwggggwwwwk.....",
    "....kwwwwggggggwwwwk.kk.",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwkwwwwwwwkwwk..kk.",
    "....kwwkwwwwwwwkwwk.....",
    ".....kk..kk..kk..kk.....",
    "........................"
  ],
  happy: [
    "........................",
    "....kk............kk....",
    "...kwwk..........kwwk...",
    "...kwpwk........kwpwk...",
    "...kwwwwkkkkkkkkwwwwk...",
    "...kwwwwggggggggwwwwk...",
    "...kwwkwwkwwwwkwwkwwk...",
    "...kwwkwkwwwwkwkwwwwk...",
    "...kwwwwwwkpkwwwwwwwk...",
    "...kwwwwwwk.kwwwwwwwk...",
    "....kkkkkkkkkkkkkkkk....",
    ".....kwwwwggggwwwwk.....",
    "....kwwwwggggggwwwwk..kk",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwkwwwwwwwkwwk.kk..",
    "....kwwkwwwwwwwkwwk.....",
    ".....kk..kk..kk..kk.....",
    "........................",
    "........................"
  ],
  eating: [
    "........................",
    "....kk............kk....",
    "...kwwk..........kwwk...",
    "...kwpwk........kwpwk...",
    "...kwwwwkkkkkkkkwwwwk...",
    "...kwwwwggggggggwwwwk...",
    "...kwwwewwwwwwwewwwwk...",
    "...kwwwwwwkpkwwwwwwwk...",
    "...kwwwwwwkkkkwwwwwwk...",
    "...kwwwwwwkwwkwwwwwwk...",
    "....kkkkkkkkkkkkkkkk....",
    ".....kwwwwggggwwwwk.....",
    "....kwwwwggggggwwwwk.kk.",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwkwwwwwwwkwwk..kk.",
    "....kwwkwwwwwwwkwwk.....",
    ".....kk..kk..kk..kk.....",
    "........................",
    "........................"
  ],
  sleep: [
    "..............yy........",
    "....kk.......y..........",
    "...kwwk.....yy..........",
    "...kwpwk........kk....kk",
    "...kwwwwkkkkkkkkwwwwk...",
    "...kwwwwggggggggwwwwk...",
    "...kwwwwwwwwwwwwwwwwk...",
    "...kwwwekkwwwwkkewwwk...",
    "...kwwwwwwkpkwwwwwwwk...",
    "...kwwwwwwk.kwwwwwwwk...",
    "....kkkkkkkkkkkkkkkk....",
    ".....kwwwwggggwwwwk.....",
    "....kwwwwggggggwwwwk.kk.",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwwwwwwwwwwwwk.kggk",
    "....kwwkwwwwwwwkwwk..kk.",
    "....kwwkwwwwwwwkwwk.....",
    ".....kk..kk..kk..kk.....",
    "........................",
    "........................"
  ]
};

const PLANT_SPRITE = [
  "......llll......",
  "....llggggll....",
  "..llgllllllgll..",
  "...llgllllgll...",
  ".....llggll.....",
  ".......kk.......",
  ".......kk.......",
  ".....kkkkkk.....",
  "....kcccccck....",
  "....kcccccck....",
  ".....kkkkkk....."
];

const TOY_SPRITE = [
  "...kkkkkk...",
  "..kttttttk..",
  ".kttkkkkttk.",
  ".kttkttkkttk",
  ".kttkkkkttk.",
  "..kttttttk..",
  "...kkkkkk..."
];

function drawMatrix(canvas, matrix, offsetY = 0) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cols = matrix[0].length;
  const startX = Math.floor((canvas.width - cols) / 2);

  matrix.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = PALETTE[row[x]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(startX + x, y + offsetY, 1, 1);
    }
  });
}

window.Sprites = {
  drawCat(canvas, stateName = "idle") {
    const frame = CAT_FRAMES[stateName] || CAT_FRAMES.idle;
    drawMatrix(canvas, frame, 2);
  },
  drawAvatar(canvas) {
    drawMatrix(canvas, CAT_FRAMES.idle, 2);
  },
  drawPlant(canvas) {
    drawMatrix(canvas, PLANT_SPRITE, 3);
  },
  drawToy(canvas) {
    drawMatrix(canvas, TOY_SPRITE, 2);
  }
};

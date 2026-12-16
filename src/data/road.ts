/** The highway: two lanes and their dashed centre line, plus two side roads (Reviews and the services band). */
export const ROAD = {
  glowX: '20%',
  dash: 'M1500 86C1300 106 1225 200 1275 280S1135 396 902 376 575 436 534 534 305 656 -40 626',
  lines: [
    { d: 'M1500 70C1300 90 1210 190 1260 270S1120 380 900 360 560 420 520 520 300 640 -40 610', width: 1.4, delay: 0 },
    { d: 'M1500 102C1300 122 1240 210 1290 290S1150 412 905 392 590 452 548 548 310 672 -40 642', width: 1.4, delay: 0.18 },
    { d: 'M-40 150C160 120 260 230 420 210S700 90 860 140', width: 1, delay: 0.36 },
    { d: 'M980 760C1060 650 1220 680 1300 600S1420 520 1500 540', width: 1, delay: 0.54 },
  ],
};

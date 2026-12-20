// choreography.js — Video-Faithful Keyframe Spline Choreography Engine (Chicken U Beauty / DesktopDance)

(function () {
  const TAU = Math.PI * 2;

  // 38 keyframes directly transcribed from the DesktopDance basketball dance video (00:02 - 00:21)
  // Coordinate space: x in [-1, 1], y in [-1.35 (jump peak) .. +1.0 (floor)]
  // Format per keyframe:
  // t: beat time (loop length = 43.0 beats)
  // hd:[x,y], nk:[x,y], pv:[x,y]
  // ls:[x,y], le:[x,y], lw:[x,y]  (left shoulder, elbow, wrist)
  // rs:[x,y], re:[x,y], rw:[x,y]  (right shoulder, elbow, wrist)
  // lk:[x,y], la:[x,y]            (left knee, ankle)
  // rk:[x,y], ra:[x,y]            (right knee, ankle)
  // b:[x,y,vis]                   (basketball x, y, visibility 0..1)
  const CXK_LOOP_LEN = 43.0;
  const CXK_KEYFRAMES = [
    // #2 (2.30s) Low crouch pop-up start
    { t: 0.0,  hd:[0.08,-0.58], nk:[0.04,-0.38], pv:[0.00,0.22],
      ls:[-0.16,-0.34], le:[-0.36,-0.06], lw:[-0.44,0.26],
      rs:[0.22,-0.34],  re:[0.42,-0.02],  rw:[0.48,0.34],
      lk:[-0.24,0.64],  la:[-0.32,1.00],  rk:[0.26,0.62],  ra:[0.30,1.00],
      b:[0.52,0.88,1] },
    // #4 (2.80s) Upright wide stance, left arm straight out, ball mid-right
    { t: 1.0,  hd:[0.00,-0.92], nk:[0.00,-0.70], pv:[0.00,0.02],
      ls:[-0.20,-0.64], le:[-0.48,-0.54], lw:[-0.72,-0.45],
      rs:[0.20,-0.64],  re:[0.38,-0.48],  rw:[0.50,-0.34],
      lk:[-0.22,0.52],  la:[-0.28,1.00],  rk:[0.24,0.52],  ra:[0.30,1.00],
      b:[0.56,-0.22,1] },
    // #6 (3.30s) Classic right-hand dribble down
    { t: 2.0,  hd:[0.04,-0.88], nk:[0.02,-0.66], pv:[0.00,0.06],
      ls:[-0.18,-0.60], le:[-0.32,-0.30], lw:[-0.38,-0.02],
      rs:[0.22,-0.60],  re:[0.42,-0.28],  rw:[0.52,0.10],
      lk:[-0.24,0.54],  la:[-0.30,1.00],  rk:[0.24,0.54],  ra:[0.32,1.00],
      b:[0.54,0.44,1] },
    // #8 (3.80s) Shift left, arms spread, ball crossing left
    { t: 3.0,  hd:[-0.04,-0.88], nk:[-0.02,-0.66], pv:[0.00,0.06],
      ls:[-0.22,-0.60], le:[-0.48,-0.42], lw:[-0.70,-0.18],
      rs:[0.18,-0.60],  re:[0.34,-0.36],  rw:[0.44,-0.08],
      lk:[-0.20,0.54],  la:[-0.24,1.00],  rk:[0.20,0.54],  ra:[0.26,1.00],
      b:[-0.56,0.42,1] },
    // #9 (4.05s) Deep left dribble hits floor far left
    { t: 4.0,  hd:[-0.06,-0.86], nk:[-0.04,-0.64], pv:[-0.02,0.08],
      ls:[-0.24,-0.58], le:[-0.44,-0.26], lw:[-0.58,0.16],
      rs:[0.18,-0.58],  re:[0.42,-0.38],  rw:[0.62,-0.16],
      lk:[-0.22,0.54],  la:[-0.26,1.00],  rk:[0.22,0.54],  ra:[0.28,1.00],
      b:[-0.66,0.68,1] },
    // #11 (4.55s) High left catch, wide T-pose
    { t: 5.0,  hd:[-0.02,-0.94], nk:[0.00,-0.72], pv:[0.00,0.00],
      ls:[-0.22,-0.66], le:[-0.50,-0.54], lw:[-0.74,-0.42],
      rs:[0.22,-0.66],  re:[0.46,-0.52],  rw:[0.66,-0.38],
      lk:[-0.20,0.52],  la:[-0.26,1.00],  rk:[0.20,0.52],  ra:[0.26,1.00],
      b:[-0.76,-0.38,1] },
    // #12 (4.80s) Crossover dip between legs
    { t: 6.0,  hd:[0.00,-0.80], nk:[0.00,-0.58], pv:[0.00,0.12],
      ls:[-0.18,-0.52], le:[-0.28,-0.20], lw:[-0.22,0.18],
      rs:[0.18,-0.52],  re:[0.28,-0.20],  rw:[0.22,0.18],
      lk:[-0.16,0.56],  la:[-0.18,1.00],  rk:[0.16,0.56],  ra:[0.18,1.00],
      b:[-0.24,0.66,1] },
    // #13 (5.05s) Crossover bounce up to right
    { t: 7.0,  hd:[0.06,-0.88], nk:[0.04,-0.66], pv:[0.02,0.04],
      ls:[-0.16,-0.60], le:[-0.30,-0.34], lw:[-0.36,-0.08],
      rs:[0.24,-0.60],  re:[0.42,-0.30],  rw:[0.52,0.06],
      lk:[-0.20,0.52],  la:[-0.26,1.00],  rk:[0.22,0.52],  ra:[0.28,1.00],
      b:[0.54,0.22,1] },
    // #14 (5.30s) High right reach
    { t: 8.0,  hd:[0.04,-0.92], nk:[0.02,-0.70], pv:[0.00,0.02],
      ls:[-0.20,-0.64], le:[-0.46,-0.48], lw:[-0.68,-0.30],
      rs:[0.22,-0.64],  re:[0.44,-0.46],  rw:[0.62,-0.28],
      lk:[-0.22,0.52],  la:[-0.28,1.00],  rk:[0.22,0.52],  ra:[0.28,1.00],
      b:[0.66,-0.24,1] },
    // #16 (5.80s) Snappy switch to left extension
    { t: 9.0,  hd:[-0.04,-0.92], nk:[-0.02,-0.70], pv:[0.00,0.02],
      ls:[-0.22,-0.64], le:[-0.50,-0.48], lw:[-0.74,-0.30],
      rs:[0.18,-0.64],  re:[0.34,-0.38],  rw:[0.40,-0.10],
      lk:[-0.18,0.52],  la:[-0.22,1.00],  rk:[0.18,0.52],  ra:[0.22,1.00],
      b:[-0.80,-0.30,1] },
    // #18-#19 (6.30s-6.55s) Chest bounce / low tuck
    { t: 10.5, hd:[-0.02,-0.84], nk:[-0.02,-0.62], pv:[0.00,0.08],
      ls:[-0.18,-0.56], le:[-0.34,-0.26], lw:[-0.36,0.08],
      rs:[0.18,-0.56],  re:[0.32,-0.26],  rw:[0.24,-0.02],
      lk:[-0.18,0.54],  la:[-0.20,1.00],  rk:[0.16,0.54],  ra:[0.18,1.00],
      b:[-0.42,0.50,1] },
    // #21-#22 (7.05s-7.30s) Iconic finger-spin / high toss near head!
    { t: 12.0, hd:[0.04,-0.94], nk:[0.02,-0.72], pv:[0.00,0.00],
      ls:[-0.18,-0.66], le:[-0.40,-0.66], lw:[-0.26,-0.74],
      rs:[0.20,-0.66],  re:[0.34,-0.36],  rw:[0.40,-0.06],
      lk:[-0.18,0.52],  la:[-0.22,1.00],  rk:[0.20,0.52],  ra:[0.24,1.00],
      b:[-0.22,-0.78,1] },
    // #24-#25 (7.80s-8.05s) Slam dribble down left
    { t: 13.5, hd:[-0.08,-0.86], nk:[-0.06,-0.64], pv:[-0.02,0.08],
      ls:[-0.24,-0.58], le:[-0.42,-0.24], lw:[-0.56,0.18],
      rs:[0.16,-0.58],  re:[0.30,-0.30],  rw:[0.34,0.00],
      lk:[-0.16,0.54],  la:[-0.18,1.00],  rk:[0.16,0.54],  ra:[0.20,1.00],
      b:[-0.60,0.64,1] },
    // #26 (8.30s) Dramatic body whip left
    { t: 14.5, hd:[-0.26,-0.82], nk:[-0.18,-0.60], pv:[0.02,0.06],
      ls:[-0.36,-0.56], le:[-0.56,-0.36], lw:[-0.46,-0.12],
      rs:[0.04,-0.56],  re:[0.32,-0.46],  rw:[0.50,-0.26],
      lk:[-0.08,0.54],  la:[-0.10,1.00],  rk:[0.22,0.54],  ra:[0.28,1.00],
      b:[-0.46,0.18,1] },
    // #28 (8.80s) Low left dribble before throw
    { t: 15.5, hd:[-0.06,-0.86], nk:[-0.04,-0.64], pv:[0.00,0.06],
      ls:[-0.22,-0.58], le:[-0.42,-0.28], lw:[-0.56,0.12],
      rs:[0.18,-0.58],  re:[0.32,-0.32],  rw:[0.24,-0.04],
      lk:[-0.16,0.54],  la:[-0.20,1.00],  rk:[0.16,0.54],  ra:[0.20,1.00],
      b:[-0.64,0.58,1] },
    // #31 (9.55s) Wind-up toss high left
    { t: 16.5, hd:[-0.02,-0.94], nk:[0.00,-0.72], pv:[0.00,0.00],
      ls:[-0.20,-0.66], le:[-0.42,-0.74], lw:[-0.56,-0.82],
      rs:[0.20,-0.66],  re:[0.36,-0.40],  rw:[0.44,-0.12],
      lk:[-0.16,0.52],  la:[-0.20,1.00],  rk:[0.18,0.52],  ra:[0.22,1.00],
      b:[-0.60,-0.84,1] },
    // #32 (9.80s) THROW BALL OFF-SCREEN LEFT!
    { t: 17.5, hd:[-0.06,-0.92], nk:[-0.04,-0.70], pv:[0.00,0.02],
      ls:[-0.24,-0.64], le:[-0.52,-0.62], lw:[-0.78,-0.58],
      rs:[0.18,-0.64],  re:[0.42,-0.44],  rw:[0.58,-0.22],
      lk:[-0.16,0.52],  la:[-0.20,1.00],  rk:[0.18,0.52],  ra:[0.22,1.00],
      b:[-1.70,-0.64,1] },
    // #33 (10.05s) Wide T-pose after ball throw (NO BALL!)
    { t: 18.5, hd:[0.00,-0.94], nk:[0.00,-0.72], pv:[0.00,0.00],
      ls:[-0.24,-0.66], le:[-0.52,-0.58], lw:[-0.76,-0.52],
      rs:[0.24,-0.66],  re:[0.52,-0.58],  rw:[0.76,-0.52],
      lk:[-0.14,0.52],  la:[-0.16,1.00],  rk:[0.14,0.52],  ra:[0.16,1.00],
      b:[-2.60,-0.50,0] },
    // #34-#35 (10.30s-10.55s) Sideways profile turn (narrow stance)
    { t: 19.5, hd:[0.04,-0.92], nk:[0.04,-0.70], pv:[0.02,0.02],
      ls:[-0.06,-0.64], le:[-0.14,-0.34], lw:[-0.04,-0.08],
      rs:[0.12,-0.64],  re:[0.22,-0.34],  rw:[0.14,-0.08],
      lk:[-0.04,0.52],  la:[-0.06,1.00],  rk:[0.06,0.52],  ra:[0.08,1.00],
      b:[-2.60,-0.50,0] },
    // #37-#38 (11.05s-11.30s) ICONIC 鐵山靠 (Tie Shan Kao) #1 — Wide A-frame + right shoulder thrust!
    { t: 21.0, hd:[0.26,-0.78], nk:[0.20,-0.56], pv:[0.04,0.06],
      ls:[0.02,-0.52],  le:[-0.18,-0.24], lw:[0.06,-0.10],
      rs:[0.38,-0.50],  re:[0.48,-0.22],  rw:[0.24,-0.08],
      lk:[-0.28,0.54],  la:[-0.48,1.00],  rk:[0.28,0.54],  ra:[0.44,1.00],
      b:[-2.60,-0.50,0] },
    // #40 (11.80s) Deep 鐵山靠 #2 — Dramatic lean right, huge Eiffel-tower legs!
    { t: 22.5, hd:[0.34,-0.76], nk:[0.26,-0.54], pv:[0.04,0.06],
      ls:[0.06,-0.50],  le:[-0.14,-0.22], lw:[0.12,-0.12],
      rs:[0.44,-0.48],  re:[0.54,-0.20],  rw:[0.28,-0.08],
      lk:[-0.30,0.54],  la:[-0.52,1.00],  rk:[0.26,0.54],  ra:[0.38,1.00],
      b:[-2.60,-0.50,0] },
    // #42 (12.30s) Snap back + Left leg kick up!
    { t: 23.5, hd:[0.16,-0.88], nk:[0.12,-0.66], pv:[0.02,0.04],
      ls:[-0.08,-0.60], le:[-0.30,-0.42], lw:[-0.14,-0.24],
      rs:[0.30,-0.60],  re:[0.44,-0.34],  rw:[0.26,-0.14],
      lk:[-0.24,0.46],  la:[-0.46,0.72],  rk:[0.16,0.52],  ra:[0.22,1.00],
      b:[-2.60,-0.50,0] },
    // #44-#45 (12.80s-13.05s) Horizontal Left Arm Point, legs snapped straight!
    { t: 25.0, hd:[0.02,-0.94], nk:[0.02,-0.72], pv:[0.00,0.00],
      ls:[-0.18,-0.66], le:[-0.48,-0.56], lw:[-0.78,-0.48],
      rs:[0.20,-0.66],  re:[0.36,-0.40],  rw:[0.46,-0.16],
      lk:[-0.06,0.52],  la:[-0.08,1.00],  rk:[0.06,0.52],  ra:[0.08,1.00],
      b:[-2.60,-0.50,0] },
    // #47-#48 (13.55s-13.80s) Smooth sideways groove preparing for jump
    { t: 26.5, hd:[0.00,-0.86], nk:[0.00,-0.64], pv:[0.00,0.08],
      ls:[-0.16,-0.58], le:[-0.24,-0.28], lw:[-0.18,0.02],
      rs:[0.16,-0.58],  re:[0.28,-0.28],  rw:[0.22,0.04],
      lk:[-0.06,0.54],  la:[-0.08,1.00],  rk:[0.08,0.54],  ra:[0.10,1.00],
      b:[-2.60,-0.50,0] },
    // #50 (14.30s) HUGE AIRBORNE JUMP!! Whole body lifts way up!
    { t: 28.0, hd:[0.00,-1.32], nk:[0.00,-1.10], pv:[0.00,-0.44],
      ls:[-0.22,-1.04], le:[-0.46,-1.00], lw:[-0.68,-0.96],
      rs:[0.22,-1.04],  re:[0.46,-1.00],  rw:[0.68,-0.96],
      lk:[-0.14,-0.02], la:[-0.18,0.34],  rk:[0.14,-0.02], ra:[0.18,0.34],
      b:[-2.60,-0.50,0] },
    // #52 (14.80s) Deep coiled crouch landing!
    { t: 29.0, hd:[-0.16,-0.62], nk:[-0.08,-0.42], pv:[0.04,0.22],
      ls:[-0.24,-0.38], le:[-0.36,-0.08], lw:[-0.24,0.18],
      rs:[0.12,-0.38],  re:[0.26,-0.08],  rw:[0.20,0.18],
      lk:[-0.16,0.62],  la:[-0.12,1.00],  rk:[0.14,0.62],  ra:[0.12,1.00],
      b:[-1.80,-0.30,0] },
    // #54 (15.30s) BALL FLIES BACK IN! Pops tall and catches on left
    { t: 30.5, hd:[0.00,-0.94], nk:[0.00,-0.72], pv:[0.00,0.00],
      ls:[-0.22,-0.66], le:[-0.46,-0.50], lw:[-0.64,-0.34],
      rs:[0.20,-0.66],  re:[0.38,-0.46],  rw:[0.48,-0.24],
      lk:[-0.16,0.52],  la:[-0.20,1.00],  rk:[0.16,0.52],  ra:[0.20,1.00],
      b:[-0.68,-0.34,1] },
    // #56 (15.80s) Fast crossover to low right
    { t: 31.5, hd:[0.04,-0.84], nk:[0.02,-0.62], pv:[0.00,0.08],
      ls:[-0.18,-0.56], le:[-0.32,-0.28], lw:[-0.36,0.02],
      rs:[0.20,-0.56],  re:[0.36,-0.22],  rw:[0.44,0.14],
      lk:[-0.18,0.54],  la:[-0.22,1.00],  rk:[0.18,0.54],  ra:[0.22,1.00],
      b:[0.46,0.38,1] },
    // #57 (16.05s) Wide right lunge with ball out right
    { t: 32.5, hd:[0.08,-0.88], nk:[0.06,-0.66], pv:[0.00,0.04],
      ls:[-0.18,-0.60], le:[-0.44,-0.42], lw:[-0.64,-0.20],
      rs:[0.26,-0.60],  re:[0.50,-0.36],  rw:[0.70,-0.10],
      lk:[-0.28,0.54],  la:[-0.38,1.00],  rk:[0.26,0.54],  ra:[0.36,1.00],
      b:[0.76,-0.04,1] },
    // #58 (16.30s) Deep crouch dribble low left
    { t: 33.5, hd:[-0.24,-0.60], nk:[-0.16,-0.40], pv:[-0.04,0.20],
      ls:[-0.32,-0.36], le:[-0.44,-0.04], lw:[-0.48,0.32],
      rs:[0.08,-0.36],  re:[0.26,-0.10],  rw:[0.32,0.18],
      lk:[-0.20,0.62],  la:[-0.24,1.00],  rk:[0.18,0.62],  ra:[0.22,1.00],
      b:[-0.50,0.66,1] },
    // #60 (16.80s) Upright left extension
    { t: 34.5, hd:[-0.04,-0.92], nk:[-0.02,-0.70], pv:[0.00,0.02],
      ls:[-0.22,-0.64], le:[-0.46,-0.42], lw:[-0.66,-0.16],
      rs:[0.20,-0.64],  re:[0.40,-0.42],  rw:[0.54,-0.18],
      lk:[-0.18,0.52],  la:[-0.22,1.00],  rk:[0.18,0.52],  ra:[0.22,1.00],
      b:[-0.72,-0.14,1] },
    // #61 (17.05s) Low right bounce
    { t: 35.5, hd:[0.04,-0.82], nk:[0.02,-0.60], pv:[0.00,0.10],
      ls:[-0.18,-0.54], le:[-0.30,-0.24], lw:[-0.32,0.08],
      rs:[0.20,-0.54],  re:[0.34,-0.20],  rw:[0.38,0.20],
      lk:[-0.16,0.56],  la:[-0.20,1.00],  rk:[0.16,0.56],  ra:[0.20,1.00],
      b:[0.38,0.58,1] },
    // #63 (17.55s) Deep left crossover
    { t: 36.5, hd:[0.14,-0.68], nk:[0.08,-0.48], pv:[0.00,0.16],
      ls:[-0.14,-0.44], le:[-0.34,-0.12], lw:[-0.50,0.26],
      rs:[0.26,-0.44],  re:[0.38,-0.16],  rw:[0.30,0.12],
      lk:[-0.18,0.58],  la:[-0.22,1.00],  rk:[0.18,0.58],  ra:[0.22,1.00],
      b:[-0.54,0.64,1] },
    // #66-#67 (18.30s-18.55s) Tall upright left dribble
    { t: 37.5, hd:[-0.02,-0.92], nk:[0.00,-0.70], pv:[0.00,0.02],
      ls:[-0.22,-0.64], le:[-0.46,-0.42], lw:[-0.66,-0.14],
      rs:[0.20,-0.64],  re:[0.42,-0.44],  rw:[0.58,-0.22],
      lk:[-0.18,0.52],  la:[-0.24,1.00],  rk:[0.18,0.52],  ra:[0.24,1.00],
      b:[-0.70,-0.04,1] },
    // #69 (19.05s) Swagger right crossover extension
    { t: 38.5, hd:[-0.10,-0.90], nk:[-0.06,-0.68], pv:[0.00,0.02],
      ls:[-0.26,-0.62], le:[-0.50,-0.44], lw:[-0.64,-0.24],
      rs:[0.16,-0.62],  re:[0.44,-0.42],  rw:[0.68,-0.14],
      lk:[-0.20,0.52],  la:[-0.24,1.00],  rk:[0.20,0.52],  ra:[0.24,1.00],
      b:[0.74,-0.08,1] },
    // #71-#72 (19.55s-19.80s) Rapid left dribble wide arms
    { t: 39.5, hd:[-0.02,-0.92], nk:[0.00,-0.70], pv:[0.00,0.02],
      ls:[-0.22,-0.64], le:[-0.48,-0.48], lw:[-0.70,-0.32],
      rs:[0.20,-0.64],  re:[0.42,-0.42],  rw:[0.54,-0.18],
      lk:[-0.18,0.52],  la:[-0.24,1.00],  rk:[0.18,0.52],  ra:[0.24,1.00],
      b:[-0.70,-0.26,1] },
    // #74-#75 (20.30s-20.55s) Low left bounce into chest catch
    { t: 41.0, hd:[0.02,-0.88], nk:[0.02,-0.66], pv:[0.00,0.04],
      ls:[-0.18,-0.60], le:[-0.36,-0.34], lw:[-0.26,-0.14],
      rs:[0.20,-0.60],  re:[0.38,-0.34],  rw:[0.44,-0.10],
      lk:[-0.16,0.54],  la:[-0.20,1.00],  rk:[0.16,0.54],  ra:[0.20,1.00],
      b:[-0.24,-0.14,1] },
    // #77-#78 (21.05s-21.30s) Finale high spin near head, left arm out
    { t: 42.0, hd:[0.04,-0.94], nk:[0.02,-0.72], pv:[0.00,0.00],
      ls:[-0.20,-0.66], le:[-0.48,-0.58], lw:[-0.72,-0.48],
      rs:[0.20,-0.66],  re:[0.34,-0.58],  rw:[0.18,-0.64],
      lk:[-0.18,0.52],  la:[-0.22,1.00],  rk:[0.18,0.52],  ra:[0.22,1.00],
      b:[0.14,-0.68,1] },
  ];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // Smooth Catmull-Rom interpolation for 1D value
  function catmullRom(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return 0.5 * (
      (2 * p1) +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3
    );
  }

  function sampleCXKPose(beat, amp, beatPulse) {
    const n = CXK_KEYFRAMES.length;
    const bt = ((beat % CXK_LOOP_LEN) + CXK_LOOP_LEN) % CXK_LOOP_LEN;

    // Find segment [i1, i2]
    let i1 = n - 1;
    for (let i = 0; i < n; i++) {
      if (CXK_KEYFRAMES[i].t <= bt) i1 = i;
      else break;
    }
    const i0 = (i1 - 1 + n) % n;
    const i2 = (i1 + 1) % n;
    const i3 = (i1 + 2) % n;

    const k0 = CXK_KEYFRAMES[i0];
    const k1 = CXK_KEYFRAMES[i1];
    const k2 = CXK_KEYFRAMES[i2];
    const k3 = CXK_KEYFRAMES[i3];

    let segLen = k2.t - k1.t;
    if (segLen <= 0) segLen += CXK_LOOP_LEN;
    let local = bt - k1.t;
    if (local < 0) local += CXK_LOOP_LEN;
    const u = Math.max(0, Math.min(1, local / segLen));

    const interp2 = (key) => {
      const x = catmullRom(k0[key][0], k1[key][0], k2[key][0], k3[key][0], u);
      const y = catmullRom(k0[key][1], k1[key][1], k2[key][1], k3[key][1], u);
      // Scale horizontal exaggeration by amplitude while keeping floor anchor stable
      return { x: x * amp, y: 1.0 - (1.0 - y) * (0.85 + 0.15 * amp) };
    };

    const pulseY = beatPulse * 0.035 * amp;
    const shiftY = (pt) => ({ x: pt.x, y: pt.y + pulseY });

    const hd = shiftY(interp2('hd'));
    const nk = shiftY(interp2('nk'));
    const pv = shiftY(interp2('pv'));
    const ls = shiftY(interp2('ls'));
    const le = shiftY(interp2('le'));
    const lw = shiftY(interp2('lw'));
    const rs = shiftY(interp2('rs'));
    const re = shiftY(interp2('re'));
    const rw = shiftY(interp2('rw'));
    const lk = shiftY(interp2('lk'));
    const la = interp2('la'); // keep feet grounded cleanly (except during jump!)
    const rk = shiftY(interp2('rk'));
    const ra = interp2('ra');

    const bx = lerp(k1.b[0], k2.b[0], u) * amp;
    const by = lerp(k1.b[1], k2.b[1], u);
    const bVis = lerp(k1.b[2], k2.b[2], u);

    return {
      hd, nk, pv,
      ls, le, lw,
      rs, re, rw,
      lk, la, rk, ra,
      ball: {
        x: bx,
        y: by,
        vis: bVis,
        spin: beat * 6.0,
        squash: by > 0.62 ? 1.2 : 1.0,
      },
    };
  }

  // Secondary procedural modes (鐵山靠 loop, 科目三, 自由蹦迪)
  function sampleOtherPose(mode, beat, amp, beatPulse) {
    const A = amp;
    const pulse = beatPulse * 0.05 * A;
    if (mode === 'tieshankao') {
      // Dedicated loop of the iconic Tie Shan Kao frames (#37-#42)
      const subBeat = 20.5 + (((beat * 1.15) % 4.0) + 4.0) % 4.0;
      return sampleCXKPose(subBeat, amp, beatPulse);
    }
    if (mode === 'kemusan') {
      const sway = Math.sin(beat * Math.PI) * 0.24 * A;
      const bounce = Math.abs(Math.sin(beat * TAU)) * 0.07 * A + pulse;
      const wave = Math.sin(beat * TAU) * 0.22 * A;
      const kneeSw = Math.sin(beat * Math.PI) * 0.22 * A;
      return {
        hd: { x: -sway * 0.25, y: -0.92 + bounce },
        nk: { x: sway * 0.15, y: -0.70 + bounce },
        pv: { x: sway * 0.65, y: 0.04 + bounce },
        ls: { x: -0.22 + sway * 0.2, y: -0.64 + bounce },
        le: { x: -0.46 * A + sway * 0.2, y: -0.34 + wave * 0.4 + bounce },
        lw: { x: -0.18 + sway * 0.6, y: -0.32 - wave + bounce },
        rs: { x: 0.22 + sway * 0.2, y: -0.64 + bounce },
        re: { x: 0.46 * A + sway * 0.2, y: -0.34 - wave * 0.4 + bounce },
        rw: { x: 0.18 + sway * 0.6, y: -0.32 + wave + bounce },
        lk: { x: -0.18 + kneeSw, y: 0.54 + bounce * 0.5 },
        la: { x: -0.24 - kneeSw * 0.35, y: 1.00 },
        rk: { x: 0.18 + kneeSw, y: 0.54 + bounce * 0.5 },
        ra: { x: 0.24 - kneeSw * 0.35, y: 1.00 },
        ball: {
          x: Math.cos(beat * Math.PI) * 0.66 * A,
          y: -0.25 + Math.sin(beat * TAU) * 0.24 * A,
          vis: 1,
          spin: beat * 5,
          squash: 1,
        },
      };
    }
    // Disco / Party Bounce
    const bounce = Math.abs(Math.sin(beat * Math.PI)) * 0.16 * A + pulse;
    const sway = Math.sin(beat * Math.PI * 0.5) * 0.18 * A;
    const armUp = Math.sin(beat * Math.PI) * 0.38 * A;
    return {
      hd: { x: sway, y: -0.94 + bounce },
      nk: { x: sway, y: -0.72 + bounce },
      pv: { x: sway * 0.8, y: 0.02 + bounce },
      ls: { x: -0.22 + sway, y: -0.66 + bounce },
      le: { x: -0.48 * A + sway, y: -0.56 - armUp * 0.4 + bounce },
      lw: { x: -0.68 * A + sway, y: -0.82 - armUp + bounce },
      rs: { x: 0.22 + sway, y: -0.66 + bounce },
      re: { x: 0.48 * A + sway, y: -0.56 + armUp * 0.4 + bounce },
      rw: { x: 0.68 * A + sway, y: -0.82 + armUp + bounce },
      lk: { x: -0.24 * A + sway * 0.4, y: 0.50 + bounce * 0.4 },
      la: { x: -0.32 * A, y: 1.00 },
      rk: { x: 0.24 * A + sway * 0.4, y: 0.50 + bounce * 0.4 },
      ra: { x: 0.32 * A, y: 1.00 },
      ball: {
        x: Math.cos(beat * Math.PI) * 0.72 * A,
        y: -0.45 + Math.sin(beat * Math.PI) * 0.42 * A,
        vis: 1,
        spin: beat * 7,
        squash: 1,
      },
    };
  }

  function lerpPt2(a, b, t) {
    return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
  }

  // Distribute `count` icons cleanly along the skeleton matching DesktopDance proportions
  function sampleSkeletonPoints(mode, beat, amp, beatPulse, count, cx, cy, scale) {
    const pose = mode === 'basketball'
      ? sampleCXKPose(beat, amp, beatPulse)
      : sampleOtherPose(mode, beat, amp, beatPulse);

    const pts = [];

    // Video-faithful proportions (tighter head, long bold legs & expressive arms)
    const nHead = Math.max(5, Math.round(count * 0.15));
    const nTorso = Math.max(4, Math.round(count * 0.13));
    const nArm = Math.max(4, Math.round(count * 0.15)); // per arm
    const rem = count - nHead - nTorso - nArm * 2;
    const nLLeg = Math.max(5, Math.floor(rem / 2));
    const nRLeg = Math.max(5, rem - nLLeg);

    const toScreen = (p, z = 0) => ({
      x: cx + p.x * scale,
      y: cy + p.y * scale,
      z,
      s: 1,
    });

    // 1. Head ring (tight crisp oval loop like the video)
    const headRx = 0.135;
    const headRy = 0.155;
    for (let i = 0; i < nHead; i++) {
      const a = (i / nHead) * TAU - Math.PI / 2;
      pts.push({
        part: 'head',
        ...toScreen({
          x: pose.hd.x + Math.cos(a) * headRx,
          y: pose.hd.y + Math.sin(a) * headRy,
        }, -0.1),
      });
    }

    // 2. Torso spine (neck -> pelvis)
    for (let i = 0; i < nTorso; i++) {
      const t = nTorso <= 1 ? 0.5 : i / (nTorso - 1);
      pts.push({
        part: 'torso',
        ...toScreen(lerpPt2(pose.nk, pose.pv, t), 0.05),
      });
    }

    // 3. Left Arm (shoulder -> elbow -> wrist)
    for (let i = 0; i < nArm; i++) {
      const t = nArm <= 1 ? 0.5 : i / (nArm - 1);
      const p = t < 0.5
        ? lerpPt2(pose.ls, pose.le, t * 2)
        : lerpPt2(pose.le, pose.lw, (t - 0.5) * 2);
      pts.push({ part: 'lArm', ...toScreen(p, -0.05) });
    }

    // 4. Right Arm (shoulder -> elbow -> wrist)
    for (let i = 0; i < nArm; i++) {
      const t = nArm <= 1 ? 0.5 : i / (nArm - 1);
      const p = t < 0.5
        ? lerpPt2(pose.rs, pose.re, t * 2)
        : lerpPt2(pose.re, pose.rw, (t - 0.5) * 2);
      pts.push({ part: 'rArm', ...toScreen(p, -0.05) });
    }

    // 5. Left Leg (hip -> knee -> ankle)
    const lHip = { x: pose.pv.x - 0.09, y: pose.pv.y + 0.03 };
    for (let i = 0; i < nLLeg; i++) {
      const t = nLLeg <= 1 ? 0.5 : i / (nLLeg - 1);
      const p = t < 0.5
        ? lerpPt2(lHip, pose.lk, t * 2)
        : lerpPt2(pose.lk, pose.la, (t - 0.5) * 2);
      pts.push({ part: 'lLeg', ...toScreen(p, 0.02) });
    }

    // 6. Right Leg (hip -> knee -> ankle)
    const rHip = { x: pose.pv.x + 0.09, y: pose.pv.y + 0.03 };
    for (let i = 0; i < nRLeg; i++) {
      const t = nRLeg <= 1 ? 0.5 : i / (nRLeg - 1);
      const p = t < 0.5
        ? lerpPt2(rHip, pose.rk, t * 2)
        : lerpPt2(pose.rk, pose.ra, (t - 0.5) * 2);
      pts.push({ part: 'rLeg', ...toScreen(p, 0.02) });
    }

    const headProj = toScreen(pose.hd, -0.15);
    const ballProj = {
      ...toScreen(pose.ball, -0.2),
      vis: pose.ball.vis,
      spin: pose.ball.spin,
      squash: pose.ball.squash,
    };

    return { points: pts, head: headProj, ball: ballProj };
  }

  window.Choreography = {
    sampleSkeletonPoints,
  };
})();

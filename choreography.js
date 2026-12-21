// choreography.js — Real Cai Xukun Motion Capture + Procedural Dance Engine (Chicken U Beauty)

(function () {
  const TAU = Math.PI * 2;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpPt2(a, b, t) {
    return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
  }

  // Sample real 25fps MediaPipe Pose motion capture from window.CXK_REAL_MOCAP
  // Frame layout: [hd.x, hd.y, nk.x, nk.y, pv.x, pv.y, ls, le, lw, rs, re, rw, lk, la, rk, ra, b.x, b.y, b.vis]
  function sampleRealMocap(timeSec, amp, beatPulse, dataset) {
    const mc = dataset || window.CXK_REAL_MOCAP;
    if (!mc || !mc.frames || mc.frames.length === 0) {
      return null;
    }

    const n = mc.frames.length;
    const dur = mc.duration || n / mc.fps;
    const tWrap = ((timeSec % dur) + dur) % dur;
    const fPos = tWrap * mc.fps;
    const i0 = Math.floor(fPos) % n;
    const i1 = (i0 + 1) % n;
    const u = fPos - Math.floor(fPos);

    const a = mc.frames[i0];
    const b = mc.frames[i1];
    const pulseY = beatPulse * 0.025 * amp;

    const getPt = (idx, applyPulse = true) => {
      const x = lerp(a[idx], b[idx], u) * amp;
      const rawY = lerp(a[idx + 1], b[idx + 1], u);
      const y = 1.0 - (1.0 - rawY) * (0.88 + 0.12 * amp) + (applyPulse ? pulseY : 0);
      return { x, y };
    };

    const hd = getPt(0);
    const nk = getPt(2);
    const pv = getPt(4);
    const ls = getPt(6);
    const le = getPt(8);
    const lw = getPt(10);
    const rs = getPt(12);
    const re = getPt(14);
    const rw = getPt(16);
    const lk = getPt(18);
    const la = getPt(20, false); // keep grounded feet crisp
    const rk = getPt(22);
    const ra = getPt(24, false);

    const bVis = lerp(a[28], b[28], u);
    const bx = lerp(a[26], b[26], u) * amp;
    const by = 1.0 - (1.0 - lerp(a[27], b[27], u)) * (0.88 + 0.12 * amp);

    return {
      hd, nk, pv,
      ls, le, lw,
      rs, re, rw,
      lk, la, rk, ra,
      ball: {
        x: bx,
        y: by,
        vis: bVis > 0.15 ? bVis : 0,
        spin: timeSec * 12.0,
        squash: by > 0.72 ? 1.18 : 1.0,
      },
    };
  }

  // Secondary modes: 鐵山靠, 科目三, 晚安大小姐, 星期五晚上(16蹲), 自由蹦迪
  function sampleOtherPose(mode, beat, amp, beatPulse, mocapTimeSec) {
    const A = amp;
    const pulse = beatPulse * 0.05 * A;
    if (mode === 'tieshankao') {
      // Loop the real Tie Shan Kao + shoulder pop segment (11.5s - 18.0s of the original clip)
      const segStart = 11.5;
      const segLen = 6.5;
      const t = segStart + (((mocapTimeSec % segLen) + segLen) % segLen);
      const real = sampleRealMocap(t, amp, beatPulse);
      if (real) {
        real.ball.vis = 0;
        return real;
      }
    }
    if (mode === 'kemusan') {
      const realKm3 = sampleRealMocap(mocapTimeSec, amp, beatPulse, window.KM3_REAL_MOCAP);
      if (realKm3) {
        // Match CXK visual height (1.751 vs 1.218 -> 1.44x) and align feet to floor shadow
        const kScale = 1.44;
        const joints = ['hd', 'nk', 'pv', 'ls', 'le', 'lw', 'rs', 're', 'rw', 'lk', 'la', 'rk', 'ra'];
        for (const k of joints) {
          realKm3[k].x = realKm3[k].x * kScale;
          realKm3[k].y = (realKm3[k].y - 0.014) * kScale + 0.084;
        }
        realKm3.ball.vis = 0;
        return realKm3;
      }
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
    if (mode === 'yareyare') {
      const realYare = sampleRealMocap(mocapTimeSec, amp * 1.08, beatPulse, window.YARE_REAL_MOCAP);
      if (realYare) {
        realYare.ball.vis = 0;
        return realYare;
      }
    }
    if (mode === 'friday16') {
      const realFri = sampleRealMocap(mocapTimeSec, amp * 1.08, beatPulse, window.FRI_REAL_MOCAP);
      if (realFri) {
        realFri.ball.vis = 0;
        return realFri;
      }
    }
    if (mode === 'dechi') {
      const realDechi = sampleRealMocap(mocapTimeSec, amp * 1.12, beatPulse, window.DECHI_REAL_MOCAP);
      if (realDechi) {
        realDechi.ball.vis = 0;
        return realDechi;
      }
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

  // Distribute `count` icons cleanly along the skeleton

  // Multi-dancer formation (4 real dancers side-by-side for 朋友的酒DJ)
  function sampleMultiDancerPoints(mc, beat, amp, beatPulse, count, cx, cy, scale, mocapTimeSec) {
    const nDancers = mc.dancers.length;
    const pts = [];
    // `count` is total items (when mode === 'pengyou', app.js provides 4 * state.count!)
    const basePer = Math.floor(count / nDancers);
    const extra = count % nDancers;

    const dScale = scale * 0.66;
    const spacing = scale * 1.04;
    const startX = cx - spacing * (nDancers - 1) * 0.5;
    const toScreenFor = (dCx) => (p, z = 0) => ({
      x: dCx + p.x * dScale,
      y: cy + p.y * dScale,
      z,
      s: 0.64,
    });

    for (let d = 0; d < nDancers; d++) {
      const dCount = basePer + (d < extra ? 1 : 0);
      const dCx = startX + d * spacing;
      const toScreen = toScreenFor(dCx);
      const pose = sampleRealMocap(mocapTimeSec, amp, beatPulse, {
        fps: mc.fps,
        duration: mc.duration,
        frames: mc.dancers[d],
      });
      if (!pose) continue;

      const nHead = Math.max(2, Math.round(dCount * 0.16));
      const nTorso = Math.max(2, Math.round(dCount * 0.16));
      const nArm = Math.max(2, Math.round(dCount * 0.16));
      const rem = Math.max(2, dCount - nHead - nTorso - nArm * 2);
      const nLLeg = Math.max(1, Math.floor(rem / 2));
      const nRLeg = Math.max(1, rem - nLLeg);

      // Head
      for (let i = 0; i < nHead; i++) {
        const a = (i / Math.max(1, nHead)) * TAU - Math.PI / 2;
        pts.push({
          part: 'head',
          ...toScreen({
            x: pose.hd.x + Math.cos(a) * 0.11,
            y: pose.hd.y + Math.sin(a) * 0.13,
          }, -0.1),
        });
      }
      // Torso
      for (let i = 0; i < nTorso; i++) {
        const t = nTorso <= 1 ? 0.5 : i / (nTorso - 1);
        pts.push({ part: 'torso', ...toScreen(lerpPt2(pose.nk, pose.pv, t), 0.05) });
      }
      // Left Arm
      for (let i = 0; i < nArm; i++) {
        const t = nArm <= 1 ? 0.5 : i / (nArm - 1);
        const p = t < 0.5 ? lerpPt2(pose.ls, pose.le, t * 2) : lerpPt2(pose.le, pose.lw, (t - 0.5) * 2);
        pts.push({ part: 'lArm', ...toScreen(p, -0.05) });
      }
      // Right Arm
      for (let i = 0; i < nArm; i++) {
        const t = nArm <= 1 ? 0.5 : i / (nArm - 1);
        const p = t < 0.5 ? lerpPt2(pose.rs, pose.re, t * 2) : lerpPt2(pose.re, pose.rw, (t - 0.5) * 2);
        pts.push({ part: 'rArm', ...toScreen(p, -0.05) });
      }
      // Left Leg
      const lHip = { x: pose.pv.x - 0.08, y: pose.pv.y + 0.03 };
      for (let i = 0; i < nLLeg; i++) {
        const t = nLLeg <= 1 ? 0.5 : i / (nLLeg - 1);
        const p = t < 0.5 ? lerpPt2(lHip, pose.lk, t * 2) : lerpPt2(pose.lk, pose.la, (t - 0.5) * 2);
        pts.push({ part: 'lLeg', ...toScreen(p, 0.02) });
      }
      // Right Leg
      const rHip = { x: pose.pv.x + 0.08, y: pose.pv.y + 0.03 };
      for (let i = 0; i < nRLeg; i++) {
        const t = nRLeg <= 1 ? 0.5 : i / (nRLeg - 1);
        const p = t < 0.5 ? lerpPt2(rHip, pose.rk, t * 2) : lerpPt2(pose.rk, pose.ra, (t - 0.5) * 2);
        pts.push({ part: 'rLeg', ...toScreen(p, 0.02) });
      }
    }

    // Pad or trim to exact count
    while (pts.length > count) pts.pop();
    while (pts.length < count) pts.push({ ...pts[pts.length - 1] });

    return {
      points: pts,
      head: { x: cx, y: cy - dScale * 0.85, z: -0.15, s: 0.68 },
      ball: { x: cx, y: cy, z: -0.2, s: 1, vis: 0, spin: 0, squash: 1 },
    };
  }

  function sampleSkeletonPoints(mode, beat, amp, beatPulse, count, cx, cy, scale, mocapTimeSec = 0) {
    if (mode === 'pengyou' && window.PENGYOU_REAL_MOCAP && window.PENGYOU_REAL_MOCAP.dancers) {
      return sampleMultiDancerPoints(window.PENGYOU_REAL_MOCAP, beat, amp, beatPulse, count, cx, cy, scale, mocapTimeSec);
    }
    let pose = null;
    if (mode === 'basketball') {
      pose = sampleRealMocap(mocapTimeSec, amp, beatPulse);
    }
    if (!pose) {
      pose = sampleOtherPose(mode, beat, amp, beatPulse, mocapTimeSec);
    }

    const pts = [];

    // Tight head ring, expressive arms & legs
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

    // 1. Head ring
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
    sampleRealMocap,
  };
})();

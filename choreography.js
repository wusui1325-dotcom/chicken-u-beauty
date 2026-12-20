// choreography.js — 3D Skeleton Choreography Engine for DesktopDance / Chicken U Beauty

(function () {
  const TAU = Math.PI * 2;

  // Rotate a 3D point around Y axis (yaw) and subtle X tilt
  function project3D(p, rotY, tiltX, cx, cy, scale) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    const focal = 4.2;
    const persp = focal / (focal + z2 * 0.35);
    return {
      x: cx + x1 * scale * persp,
      y: cy + y2 * scale * persp,
      z: z2,
      s: persp,
    };
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpPt(a, b, t) {
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      z: lerp(a.z, b.z, t),
    };
  }

  // Compute skeleton joints + basketball position for a given mode & beat phase
  function computePose(mode, beat, amp, beatPulse) {
    const A = amp;
    const pulse = beatPulse * 0.08 * A;

    // Default neutral standing pose in normalized units (y: -1.15 head top to +1.05 feet)
    let rotY = 0;
    let tiltX = 0;
    let rootX = 0;
    let rootY = 0;

    // Joints in 3D space
    let headCenter = { x: 0, y: -0.92, z: 0 };
    let neck = { x: 0, y: -0.68, z: 0 };
    let chest = { x: 0, y: -0.45, z: 0 };
    let pelvis = { x: 0, y: 0.05, z: 0 };

    let lShoulder = { x: -0.26, y: -0.62, z: 0 };
    let rShoulder = { x: 0.26, y: -0.62, z: 0 };
    let lElbow = { x: -0.46, y: -0.26, z: 0.08 };
    let rElbow = { x: 0.46, y: -0.26, z: 0.08 };
    let lWrist = { x: -0.44, y: 0.08, z: 0.22 };
    let rWrist = { x: 0.44, y: 0.08, z: 0.22 };

    let lHip = { x: -0.15, y: 0.08, z: 0 };
    let rHip = { x: 0.15, y: 0.08, z: 0 };
    let lKnee = { x: -0.24, y: 0.54, z: 0.08 };
    let rKnee = { x: 0.24, y: 0.54, z: 0.08 };
    let lAnkle = { x: -0.28, y: 1.0, z: 0 };
    let rAnkle = { x: 0.28, y: 1.0, z: 0 };

    let ball = { x: 0.52, y: 0.6, z: 0.28, spin: beat * 5, squash: 1 };

    if (mode === 'basketball') {
      // 32-beat full "Chicken U Beauty" (雞你太美) choreography cycle
      const cycle = ((beat % 32) + 32) % 32;
      const bSin = Math.sin(beat * Math.PI);
      const bCos = Math.cos(beat * Math.PI);
      const bounce = Math.abs(Math.sin(beat * Math.PI)) * 0.12 * A;
      const halfSin = Math.sin(beat * Math.PI * 0.5);

      if (cycle < 8) {
        // Phase 1: Classic iconic shoulder bounce + right/left crossover dribble
        const side = cycle < 4 ? 1 : -1;
        rootX = halfSin * 0.14 * A;
        rootY = bounce + pulse;
        rotY = side * 0.22 * A + Math.sin(beat * Math.PI * 0.5) * 0.18 * A;

        const shPop = Math.sin(beat * TAU) * 0.09 * A;
        lShoulder.y = -0.62 + shPop;
        rShoulder.y = -0.62 - shPop;
        headCenter.x = -rootX * 0.35;
        headCenter.y = -0.92 + bounce * 0.6;

        // Dribbling arm vs flair arm
        const dribPump = Math.sin(beat * TAU) * 0.16 * A;
        if (side > 0) {
          rElbow = { x: 0.48 * A, y: -0.25 + dribPump * 0.5, z: 0.18 };
          rWrist = { x: 0.54 * A, y: 0.06 + dribPump, z: 0.34 };
          lElbow = { x: -0.48 * A, y: -0.42 - shPop, z: 0.12 };
          lWrist = { x: -0.28 * A, y: -0.18 + shPop, z: 0.25 };
        } else {
          lElbow = { x: -0.48 * A, y: -0.25 + dribPump * 0.5, z: 0.18 };
          lWrist = { x: -0.54 * A, y: 0.06 + dribPump, z: 0.34 };
          rElbow = { x: 0.48 * A, y: -0.42 + shPop, z: 0.12 };
          rWrist = { x: 0.28 * A, y: -0.18 - shPop, z: 0.25 };
        }

        // Wide A-frame rhythmic knee bounce
        const kneeBend = bounce * 1.1;
        lKnee = { x: -0.28 * A, y: 0.54 - kneeBend * 0.4, z: 0.14 + kneeBend };
        rKnee = { x: 0.28 * A, y: 0.54 - kneeBend * 0.4, z: 0.14 + kneeBend };
        lAnkle = { x: -0.34 * A, y: 1.0, z: 0 };
        rAnkle = { x: 0.34 * A, y: 1.0, z: 0 };

        // Ball bounces between dribbling hand and floor
        const ballArc = Math.abs(Math.sin(beat * Math.PI));
        const hand = side > 0 ? rWrist : lWrist;
        ball.x = hand.x * 1.12;
        ball.y = lerp(0.96, hand.y + 0.14, ballArc);
        ball.z = hand.z + 0.12;
        ball.squash = ballArc < 0.12 ? 1.24 : 1.0;
      } else if (cycle < 16) {
        // Phase 2: Iconic 360° 3D Spin + Behind-the-back / Crossover Dribble (just like 00:07-00:10!)
        const localT = (cycle - 8) / 8;
        rotY = localT * TAU * 1.0; // smooth full 360 spin
        rootY = bounce * 0.9 + pulse;
        rootX = Math.sin(localT * TAU) * 0.12 * A;

        lShoulder.y = -0.62 + bSin * 0.07 * A;
        rShoulder.y = -0.62 - bSin * 0.07 * A;

        lElbow = { x: -0.44 * A, y: -0.3 + bSin * 0.12, z: 0.22 };
        lWrist = { x: -0.24 * A, y: 0.02 + bSin * 0.14, z: 0.38 };
        rElbow = { x: 0.44 * A, y: -0.3 - bSin * 0.12, z: -0.18 };
        rWrist = { x: 0.24 * A, y: 0.02 - bSin * 0.14, z: -0.32 };

        // Stepping stride during spin
        const step = Math.sin(beat * Math.PI) * 0.22 * A;
        lKnee = { x: -0.18, y: 0.52, z: step };
        rKnee = { x: 0.18, y: 0.52, z: -step };
        lAnkle = { x: -0.22, y: 1.0 - Math.max(0, step) * 0.3, z: step * 1.2 };
        rAnkle = { x: 0.22, y: 1.0 - Math.max(0, -step) * 0.3, z: -step * 1.2 };

        // Ball orbits & bounces around the dancer
        const ballArc = Math.abs(Math.sin(beat * Math.PI));
        ball.x = Math.cos(beat * Math.PI * 0.5) * 0.58 * A;
        ball.z = Math.sin(beat * Math.PI * 0.5) * 0.55 * A;
        ball.y = lerp(0.96, 0.1, ballArc);
        ball.squash = ballArc < 0.12 ? 1.25 : 1.0;
      } else if (cycle < 24) {
        // Phase 3: Iconic Tie Shan Kao (鐵山靠) Shoulder Thrust + Crossover Dribble!
        const thrust = Math.sin(beat * Math.PI) * 0.28 * A;
        rotY = -0.42 * A + Math.sin(beat * Math.PI * 0.5) * 0.35 * A;
        rootX = thrust;
        rootY = bounce * 1.15 + pulse;

        chest.x = thrust * 0.55;
        headCenter.x = -thrust * 0.25;
        lShoulder = { x: -0.28 + thrust * 0.5, y: -0.66 - Math.abs(thrust) * 0.2, z: 0.12 };
        rShoulder = { x: 0.28 + thrust * 0.5, y: -0.56 + Math.abs(thrust) * 0.2, z: -0.12 };

        lElbow = { x: -0.54 * A + thrust * 0.4, y: -0.36, z: 0.2 };
        lWrist = { x: -0.22 + thrust * 0.3, y: -0.12, z: 0.32 };
        rElbow = { x: 0.52 * A + thrust * 0.4, y: -0.22, z: 0.15 };
        rWrist = { x: 0.38 + thrust * 0.3, y: 0.12, z: 0.3 };

        lKnee = { x: -0.3 * A, y: 0.54, z: 0.16 };
        rKnee = { x: 0.3 * A, y: 0.54, z: 0.16 };
        lAnkle = { x: -0.38 * A, y: 1.0, z: 0 };
        rAnkle = { x: 0.38 * A, y: 1.0, z: 0 };

        // Crossover bounce left <-> right between legs
        const cross = Math.sin(beat * Math.PI * 0.5);
        const ballArc = Math.abs(Math.sin(beat * Math.PI));
        ball.x = cross * 0.58 * A;
        ball.y = lerp(0.96, 0.16, ballArc);
        ball.z = 0.35;
        ball.squash = ballArc < 0.12 ? 1.25 : 1.0;
      } else {
        // Phase 4: Energetic Finale — Double Shoulder Pop + Fast Crossover Bounce
        const pop = Math.sin(beat * TAU) * 0.14 * A;
        rotY = Math.sin(beat * Math.PI * 0.5) * 0.42 * A;
        rootX = bCos * 0.16 * A;
        rootY = bounce * 1.25 + pulse;

        lShoulder.y = -0.62 + pop;
        rShoulder.y = -0.62 - pop;
        headCenter.y = -0.92 + Math.abs(pop) * 0.5;

        lElbow = { x: -0.54 * A, y: -0.34 + pop, z: 0.14 };
        lWrist = { x: -0.42 * A, y: -0.02 - pop, z: 0.34 };
        rElbow = { x: 0.54 * A, y: -0.34 - pop, z: 0.14 };
        rWrist = { x: 0.42 * A, y: -0.02 + pop, z: 0.34 };

        lKnee = { x: -0.26 * A + bSin * 0.1, y: 0.52, z: 0.18 };
        rKnee = { x: 0.26 * A + bSin * 0.1, y: 0.52, z: 0.18 };
        lAnkle = { x: -0.34 * A, y: 1.0, z: 0 };
        rAnkle = { x: 0.34 * A, y: 1.0, z: 0 };

        const ballArc = Math.abs(Math.sin(beat * Math.PI * 1.5));
        ball.x = Math.sin(beat * Math.PI) * 0.54 * A;
        ball.y = lerp(0.96, 0.08, ballArc);
        ball.z = 0.38;
        ball.squash = ballArc < 0.15 ? 1.28 : 1.0;
      }
    } else if (mode === 'tieshankao') {
      // Dedicated Tie Shan Kao loop
      const thrust = Math.sin(beat * Math.PI) * 0.34 * A;
      const bounce = Math.abs(Math.sin(beat * Math.PI)) * 0.13 * A;
      rotY = -0.52 * A + Math.sin(beat * Math.PI * 0.5) * 0.28 * A;
      rootX = thrust;
      rootY = bounce + pulse;
      chest.x = thrust * 0.65;
      headCenter.x = -thrust * 0.3;
      lShoulder = { x: -0.3 + thrust * 0.6, y: -0.68, z: 0.18 };
      rShoulder = { x: 0.3 + thrust * 0.6, y: -0.54, z: -0.14 };
      lElbow = { x: -0.58 * A + thrust * 0.4, y: -0.38, z: 0.24 };
      lWrist = { x: -0.18 + thrust * 0.3, y: -0.14, z: 0.36 };
      rElbow = { x: 0.52 * A + thrust * 0.4, y: -0.22, z: 0.1 };
      rWrist = { x: 0.36 + thrust * 0.3, y: 0.08, z: 0.25 };
      lKnee = { x: -0.32 * A, y: 0.54, z: 0.18 };
      rKnee = { x: 0.32 * A, y: 0.54, z: 0.18 };
      lAnkle = { x: -0.4 * A, y: 1.0, z: 0 };
      rAnkle = { x: 0.4 * A, y: 1.0, z: 0 };

      const ballArc = Math.abs(Math.sin(beat * Math.PI));
      ball.x = 0.55 * A;
      ball.y = lerp(0.96, 0.12, ballArc);
      ball.z = 0.32;
      ball.squash = ballArc < 0.12 ? 1.25 : 1.0;
    } else if (mode === 'kemusan') {
      // Kemusan (科目三): snappy ankle twist + alternating wrist wave + hip sway
      const sway = Math.sin(beat * Math.PI) * 0.24 * A;
      const bounce = Math.abs(Math.sin(beat * TAU)) * 0.09 * A;
      rotY = Math.sin(beat * Math.PI * 0.5) * 0.3 * A;
      rootX = sway;
      rootY = bounce + pulse;
      pelvis.x = sway * 0.7;
      headCenter.x = -sway * 0.25;

      const wave = Math.sin(beat * TAU) * 0.24 * A;
      lElbow = { x: -0.45 * A, y: -0.36 + wave * 0.4, z: 0.2 };
      lWrist = { x: -0.2 + sway * 0.6, y: -0.32 - wave, z: 0.42 };
      rElbow = { x: 0.45 * A, y: -0.36 - wave * 0.4, z: 0.2 };
      rWrist = { x: 0.2 + sway * 0.6, y: -0.32 + wave, z: 0.42 };

      const kneeSwing = Math.sin(beat * Math.PI) * 0.24 * A;
      lKnee = { x: -0.18 + kneeSwing, y: 0.54, z: 0.16 };
      rKnee = { x: 0.18 + kneeSwing, y: 0.54, z: 0.16 };
      lAnkle = { x: -0.24 - kneeSwing * 0.4, y: 1.0, z: 0 };
      rAnkle = { x: 0.24 - kneeSwing * 0.4, y: 1.0, z: 0 };

      // Floating rhythmic orbit ball
      ball.x = Math.cos(beat * Math.PI) * 0.62 * A;
      ball.y = -0.3 + Math.sin(beat * TAU) * 0.25 * A;
      ball.z = 0.3;
    } else {
      // Party / Disco Bounce
      const bounce = Math.abs(Math.sin(beat * Math.PI)) * 0.18 * A;
      rotY = Math.sin(beat * Math.PI * 0.25) * 0.65 * A;
      rootX = Math.sin(beat * Math.PI * 0.5) * 0.2 * A;
      rootY = bounce + pulse;

      const armUp = Math.sin(beat * Math.PI) * 0.42 * A;
      lElbow = { x: -0.5 * A, y: -0.55 - armUp * 0.4, z: 0.12 };
      lWrist = { x: -0.62 * A, y: -0.82 - armUp, z: 0.2 };
      rElbow = { x: 0.5 * A, y: -0.55 + armUp * 0.4, z: 0.12 };
      rWrist = { x: 0.62 * A, y: -0.82 + armUp, z: 0.2 };

      lKnee = { x: -0.26 * A, y: 0.5 - bounce * 0.5, z: 0.18 };
      rKnee = { x: 0.26 * A, y: 0.5 - bounce * 0.5, z: 0.18 };
      lAnkle = { x: -0.34 * A, y: 1.0, z: 0 };
      rAnkle = { x: 0.34 * A, y: 1.0, z: 0 };

      ball.x = Math.cos(beat * Math.PI) * 0.72 * A;
      ball.y = -0.5 + Math.sin(beat * Math.PI) * 0.45 * A;
      ball.z = Math.sin(beat * Math.PI) * 0.45;
    }

    // Apply root offset to all body joints
    const shift = (p) => ({ x: p.x + rootX, y: p.y + rootY, z: p.z });
    return {
      rotY,
      tiltX,
      headCenter: shift(headCenter),
      neck: shift(neck),
      chest: shift(chest),
      pelvis: shift(pelvis),
      lShoulder: shift(lShoulder),
      rShoulder: shift(rShoulder),
      lElbow: shift(lElbow),
      rElbow: shift(rElbow),
      lWrist: shift(lWrist),
      rWrist: shift(rWrist),
      lHip: shift(lHip),
      rHip: shift(rHip),
      lKnee: shift(lKnee),
      rKnee: shift(rKnee),
      lAnkle: shift(lAnkle),
      rAnkle: shift(rAnkle),
      ball: { x: ball.x + rootX * 0.5, y: ball.y, z: ball.z, spin: ball.spin, squash: ball.squash },
    };
  }

  // Sample `count` 3D points along the skeleton so it matches the DesktopDance silhouette
  function sampleSkeletonPoints(mode, beat, amp, beatPulse, count, cx, cy, scale) {
    const pose = computePose(mode, beat, amp, beatPulse);
    const pts3D = [];

    // Proportional allocation across body parts (sums cleanly to `count`)
    const nHead = Math.max(6, Math.round(count * 0.21));
    const nTorso = Math.max(4, Math.round(count * 0.15));
    const nArm = Math.max(4, Math.round(count * 0.15)); // per arm
    const remaining = count - nHead - nTorso - nArm * 2;
    const nLLeg = Math.max(4, Math.floor(remaining / 2));
    const nRLeg = Math.max(4, remaining - nLLeg);

    // 1. Head ring (hollow oval loop, just like the video!)
    const headRx = 0.21;
    const headRy = 0.24;
    for (let i = 0; i < nHead; i++) {
      const a = (i / nHead) * TAU - Math.PI / 2;
      pts3D.push({
        part: 'head',
        x: pose.headCenter.x + Math.cos(a) * headRx,
        y: pose.headCenter.y + Math.sin(a) * headRy,
        z: pose.headCenter.z + Math.sin(a * 2) * 0.03,
      });
    }

    // 2. Torso (neck -> chest -> pelvis)
    for (let i = 0; i < nTorso; i++) {
      const t = nTorso <= 1 ? 0.5 : i / (nTorso - 1);
      const p = t < 0.5
        ? lerpPt(pose.neck, pose.chest, t * 2)
        : lerpPt(pose.chest, pose.pelvis, (t - 0.5) * 2);
      pts3D.push({ part: 'torso', ...p });
    }

    // 3. Left Arm (shoulder -> elbow -> wrist)
    for (let i = 0; i < nArm; i++) {
      const t = nArm <= 1 ? 0.5 : i / (nArm - 1);
      const p = t < 0.5
        ? lerpPt(pose.lShoulder, pose.lElbow, t * 2)
        : lerpPt(pose.lElbow, pose.lWrist, (t - 0.5) * 2);
      pts3D.push({ part: 'lArm', ...p });
    }

    // 4. Right Arm (shoulder -> elbow -> wrist)
    for (let i = 0; i < nArm; i++) {
      const t = nArm <= 1 ? 0.5 : i / (nArm - 1);
      const p = t < 0.5
        ? lerpPt(pose.rShoulder, pose.rElbow, t * 2)
        : lerpPt(pose.rElbow, pose.rWrist, (t - 0.5) * 2);
      pts3D.push({ part: 'rArm', ...p });
    }

    // 5. Left Leg (hip -> knee -> ankle)
    for (let i = 0; i < nLLeg; i++) {
      const t = nLLeg <= 1 ? 0.5 : i / (nLLeg - 1);
      const p = t < 0.5
        ? lerpPt(pose.lHip, pose.lKnee, t * 2)
        : lerpPt(pose.lKnee, pose.lAnkle, (t - 0.5) * 2);
      pts3D.push({ part: 'lLeg', ...p });
    }

    // 6. Right Leg (hip -> knee -> ankle)
    for (let i = 0; i < nRLeg; i++) {
      const t = nRLeg <= 1 ? 0.5 : i / (nRLeg - 1);
      const p = t < 0.5
        ? lerpPt(pose.rHip, pose.rKnee, t * 2)
        : lerpPt(pose.rKnee, pose.rAnkle, (t - 0.5) * 2);
      pts3D.push({ part: 'rLeg', ...p });
    }

    const projected = pts3D.map((p) => ({
      part: p.part,
      ...project3D(p, pose.rotY, pose.tiltX, cx, cy, scale),
    }));

    const headProj = project3D(pose.headCenter, pose.rotY, pose.tiltX, cx, cy, scale);
    const ballProj = project3D(pose.ball, pose.rotY * 0.5, pose.tiltX, cx, cy, scale);
    ballProj.spin = pose.ball.spin;
    ballProj.squash = pose.ball.squash;

    return { points: projected, head: headProj, ball: ballProj };
  }

  window.Choreography = {
    sampleSkeletonPoints,
  };
})();

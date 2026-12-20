// audio.js — Built-in 120 BPM Procedural Hip-Hop Beat + Custom Audio + Mic Beat Sync

class BeatEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.bpm = 120;
    this.speedMultiplier = 1.0;
    this.enabled = true;

    // Built-in synth scheduler
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.timerId = null;

    // External audio or mic
    this.mode = 'synth'; // 'synth' | 'file' | 'mic'
    this.audioEl = null;
    this.analyser = null;
    this.freqData = null;
    this.micStream = null;
    this.fileSource = null;

    // Real-time beat pulse (0..1)
    this.pulse = 0;
    this.energy = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setSpeed(mult) {
    this.speedMultiplier = mult;
    if (this.audioEl) {
      this.audioEl.playbackRate = Math.max(0.5, Math.min(2.0, mult));
    }
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!flag) {
      this.stopAudioOnly();
    } else if (this.isPlaying) {
      this.start();
    }
  }

  start() {
    this.isPlaying = true;
    if (!this.enabled) return;
    this.ensureContext();

    if (this.mode === 'file' && this.audioEl) {
      this.audioEl.play().catch(() => {});
      return;
    }
    if (this.mode === 'mic') {
      return;
    }

    // Start built-in procedural 120 BPM trap/hip-hop beat
    this.stopSynthTimer();
    this.nextNoteTime = this.ctx.currentTime + 0.04;
    this.timerId = setInterval(() => this.scheduleSynth(), 25);
  }

  pause() {
    this.isPlaying = false;
    this.stopAudioOnly();
  }

  stopAudioOnly() {
    this.stopSynthTimer();
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  stopSynthTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  scheduleSynth() {
    if (!this.ctx || !this.isPlaying || !this.enabled || this.mode !== 'synth') return;
    const effectiveBpm = this.bpm * this.speedMultiplier;
    const secondsPer16th = 60.0 / effectiveBpm / 4.0;

    while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
      this.playStep(this.stepIndex, this.nextNoteTime);
      this.nextNoteTime += secondsPer16th;
      this.stepIndex = (this.stepIndex + 1) % 16;
    }
  }

  playStep(step, time) {
    const ctx = this.ctx;
    // Catchy 16-step hip-hop / trap groove
    const kickSteps = [0, 3, 6, 8, 10];
    const snareSteps = [4, 12];
    const hatSteps = [0, 2, 4, 6, 8, 10, 12, 14, 15];
    // Pentatonic bounce synth riff (Hz)
    const riff = {
      0: 293.66,  // D4
      2: 349.23,  // F4
      4: 392.00,  // G4
      6: 440.00,  // A4
      8: 392.00,  // G4
      10: 349.23, // F4
      12: 523.25, // C5
      14: 440.00, // A4
    };

    if (kickSteps.includes(step)) {
      this.triggerKick(time);
      this.pulse = 1.0;
    }
    if (snareSteps.includes(step)) {
      this.triggerSnare(time);
      this.pulse = Math.max(this.pulse, 0.78);
    }
    if (hatSteps.includes(step)) {
      this.triggerHat(time, step === 15 ? 0.08 : 0.045);
    }
    if (riff[step]) {
      this.triggerSynth(time, riff[step], step === 12 ? 0.16 : 0.11);
    }
  }

  triggerKick(time) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
    gain.gain.setValueAtTime(0.45, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.23);
  }

  triggerSnare(time) {
    const ctx = this.ctx;
    const bufferSize = ctx.sampleRate * 0.12;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1100;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(time);
  }

  triggerHat(time, vol = 0.05) {
    const ctx = this.ctx;
    const bufferSize = Math.floor(ctx.sampleRate * 0.04);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.038);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(time);
  }

  triggerSynth(time, freq, vol = 0.12) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);
    filter.frequency.exponentialRampToValueAtTime(420, time + 0.14);

    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.17);
  }

  async loadAudioFile(file) {
    this.ensureContext();
    this.stopMic();
    this.stopSynthTimer();

    if (this.audioEl) {
      this.audioEl.pause();
      URL.revokeObjectURL(this.audioEl.src);
    }

    const url = URL.createObjectURL(file);
    this.audioEl = new Audio(url);
    this.audioEl.loop = true;
    this.audioEl.playbackRate = this.speedMultiplier;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

    const src = this.ctx.createMediaElementSource(this.audioEl);
    src.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
    this.fileSource = src;
    this.mode = 'file';

    if (this.isPlaying && this.enabled) {
      await this.audioEl.play().catch(() => {});
    }
  }

  async toggleMic() {
    if (this.mode === 'mic') {
      this.stopMic();
      this.mode = this.audioEl ? 'file' : 'synth';
      if (this.isPlaying && this.enabled) this.start();
      return false;
    }

    this.ensureContext();
    this.stopSynthTimer();
    if (this.audioEl) this.audioEl.pause();

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.micStream = stream;
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

    const src = this.ctx.createMediaStreamSource(stream);
    src.connect(this.analyser);
    this.mode = 'mic';
    return true;
  }

  stopMic() {
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
  }

  // Called every animation frame to read live beat pulse
  samplePulse(dt) {
    if ((this.mode === 'file' || this.mode === 'mic') && this.analyser && this.freqData) {
      this.analyser.getByteFrequencyData(this.freqData);
      // Bass bins (low frequencies)
      let bassSum = 0;
      for (let i = 0; i < 12; i++) bassSum += this.freqData[i];
      const bass = bassSum / (12 * 255);
      this.energy = bass;
      if (bass > 0.35) {
        this.pulse = Math.max(this.pulse, Math.min(1, (bass - 0.25) * 1.6));
      }
    }
    this.pulse = Math.max(0, this.pulse - dt * 3.8);
    return this.pulse;
  }
}

window.BeatEngine = BeatEngine;

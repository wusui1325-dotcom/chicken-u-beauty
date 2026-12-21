// audio.js — Built-in 雞你太美 (jinitaimei.mp3) synced track + Custom Audio + Mic Beat Sync + Fallback Synth

const TRACK_URLS = {
  cxk: 'jinitaimei.mp3?v=20261221v13',
  kemusan: 'kemusan.mp3?v=20261221v13',
  yareyare: 'yareyare.mp3?v=20261221v13',
  friday16: 'friday16.mp3?v=20261221v13',
  pengyou: 'pengyou.mp3?v=20261221v13',
  dechi: 'dechi.mp3?v=20261221v14',
};
const DEFAULT_TRACK_URL = TRACK_URLS.cxk;

class BeatEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.bpm = 107; // Original song tempo
    this.speedMultiplier = 1.0;
    this.enabled = true;

    // Built-in synth fallback scheduler
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.timerId = null;

    // Audio mode: 'default-track' | 'file' | 'mic' | 'synth'
    this.mode = 'default-track';
    this.audioEl = null;
    this.analyser = null;
    this.freqData = null;
    this.micStream = null;
    this.fileSource = null;
    this.defaultTrackLoaded = false;
    this.currentTrackKey = 'cxk';
    this.customFileUrl = null;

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

  initDefaultTrack() {
    if (this.defaultTrackLoaded) return;
    this.defaultTrackLoaded = true;
    this.ensureContext();

    this.audioEl = new Audio(TRACK_URLS[this.currentTrackKey] || DEFAULT_TRACK_URL);
    this.audioEl.preload = 'auto';
    this.audioEl.loop = true;
    this.audioEl.crossOrigin = 'anonymous';
    this.audioEl.playbackRate = Math.max(0.5, Math.min(2.0, this.speedMultiplier));

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

    try {
      const src = this.ctx.createMediaElementSource(this.audioEl);
      const boost = this.ctx.createGain();
      boost.gain.value = 1.35;
      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.value = -2;
      limiter.knee.value = 6;
      limiter.ratio.value = 12;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.15;
      src.connect(boost);
      boost.connect(limiter);
      limiter.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      if (!this.mediaDest) {
        this.mediaDest = this.ctx.createMediaStreamDestination();
      }
      this.analyser.connect(this.mediaDest);
      this.fileSource = src;
    } catch {
      // Fallback safely if media source already connected
    }

    this.audioEl.addEventListener('error', () => {
      // If MP3 fails to load for any reason, fall back to built-in 107 BPM synth
      if (this.mode === 'default-track') {
        this.mode = 'synth';
        if (this.isPlaying && this.enabled) {
          this.startSynth();
        }
      }
    });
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

  getPlaybackTime() {
    if (
      (this.mode === 'default-track' || this.mode === 'file') &&
      this.audioEl &&
      !this.audioEl.paused &&
      !isNaN(this.audioEl.currentTime)
    ) {
      return this.audioEl.currentTime;
    }
    return null;
  }

  resetDefaultTrack() {
    if (this.mode === 'default-track' && this.audioEl) {
      this.audioEl.currentTime = 0;
    }
  }

  setTrackForMode(danceMode) {
    const nextKey = (danceMode === 'kemusan' || danceMode === 'yareyare' || danceMode === 'friday16' || danceMode === 'pengyou' || danceMode === 'dechi')
      ? danceMode
      : 'cxk';
    if (nextKey === this.currentTrackKey) return;
    this.currentTrackKey = nextKey;
    if (this.mode !== 'default-track') return;
    if (!this.defaultTrackLoaded || !this.audioEl) return;

    const wasPlaying = this.isPlaying && this.enabled && !this.audioEl.paused;
    this.audioEl.pause();
    this.audioEl.src = TRACK_URLS[nextKey];
    this.audioEl.currentTime = 0;
    this.audioEl.playbackRate = Math.max(0.5, Math.min(2.0, this.speedMultiplier));
    if (wasPlaying || (this.isPlaying && this.enabled)) {
      this.audioEl.play().catch(() => {});
    }
  }

  start() {
    this.isPlaying = true;
    if (!this.enabled) return;
    this.ensureContext();

    if (this.mode === 'default-track') {
      this.initDefaultTrack();
      this.audioEl.play().catch(() => {
        // Retry once unlocked or fallback to synth
      });
      return;
    }
    if (this.mode === 'file' && this.audioEl) {
      this.audioEl.play().catch(() => {});
      return;
    }
    if (this.mode === 'mic') {
      return;
    }

    this.startSynth();
  }

  startSynth() {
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
    const kickSteps = [0, 3, 6, 8, 10];
    const snareSteps = [4, 12];
    const hatSteps = [0, 2, 4, 6, 8, 10, 12, 14, 15];
    const riff = {
      0: 293.66,
      2: 349.23,
      4: 392.00,
      6: 440.00,
      8: 392.00,
      10: 349.23,
      12: 523.25,
      14: 440.00,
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

    if (this.customFileUrl) {
      URL.revokeObjectURL(this.customFileUrl);
      this.customFileUrl = null;
    }

    const url = URL.createObjectURL(file);
    this.customFileUrl = url;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = url;
      this.audioEl.currentTime = 0;
    } else {
      this.audioEl = new Audio(url);
      this.audioEl.loop = true;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
      const src = this.ctx.createMediaElementSource(this.audioEl);
      src.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      this.fileSource = src;
    }
    this.audioEl.playbackRate = Math.max(0.5, Math.min(2.0, this.speedMultiplier));
    this.mode = 'file';

    if (this.isPlaying && this.enabled) {
      await this.audioEl.play().catch(() => {});
    }
  }

  async toggleMic() {
    if (this.mode === 'mic') {
      this.stopMic();
      this.mode = this.customFileUrl ? 'file' : 'default-track';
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

  getAudioStreamTrack() {
    if (this.mode === 'default-track' || this.mode === 'file') {
      if (this.mediaDest && this.mediaDest.stream) {
        const tracks = this.mediaDest.stream.getAudioTracks();
        if (tracks.length > 0) return tracks[0];
      }
    }
    return null;
  }

  samplePulse(dt) {
    if ((this.mode === 'default-track' || this.mode === 'file' || this.mode === 'mic') && this.analyser && this.freqData) {
      this.analyser.getByteFrequencyData(this.freqData);
      let bassSum = 0;
      for (let i = 0; i < 12; i++) bassSum += this.freqData[i];
      const bass = bassSum / (12 * 255);
      this.energy = bass;
      if (bass > 0.32) {
        this.pulse = Math.max(this.pulse, Math.min(1, (bass - 0.22) * 1.6));
      }
    }
    this.pulse = Math.max(0, this.pulse - dt * 3.8);
    return this.pulse;
  }
}

window.BeatEngine = BeatEngine;

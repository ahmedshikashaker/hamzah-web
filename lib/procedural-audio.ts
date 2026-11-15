"use client";

/**
 * Zero-dependency Web Audio API procedural sound engine for HamzahShowreel.
 * Synthesizes:
 * 1. Warm obsidian cinematic ambient drone (detuned D2/A2/F#3/A3 oscillators + LFO low-pass filter)
 * 2. Soft sub-bass scene transition pulses
 * 3. Crisp harmonic UI chimes on unmute / chapter jump
 */
export class ShowreelAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneNodes: OscillatorNode[] = [];
  private lfoNode: OscillatorNode | null = null;
  private active = false;

  public start(): boolean {
    if (typeof window === "undefined") return false;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      if (this.active) return true;

      const now = this.ctx.currentTime;
      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.14, now + 1.1);
      master.connect(this.ctx.destination);
      this.masterGain = master;

      // Warm low-pass filter modulated by a slow LFO
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(340, now);
      filter.Q.setValueAtTime(1.4, now);
      filter.connect(master);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.14, now);
      lfoGain.gain.setValueAtTime(130, now);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start(now);
      this.lfoNode = lfo;

      // Warm cinematic chord: D2 (73.42Hz), A2 (110Hz), D3 (146.83Hz), F#3 (185Hz), E4 (329.63Hz)
      const voices: { freq: number; type: OscillatorType; detune: number; gain: number }[] = [
        { freq: 73.42, type: "sine", detune: -4, gain: 0.42 },
        { freq: 110.0, type: "triangle", detune: 5, gain: 0.24 },
        { freq: 146.83, type: "sawtooth", detune: -7, gain: 0.12 },
        { freq: 185.0, type: "triangle", detune: 6, gain: 0.14 },
        { freq: 329.63, type: "sine", detune: 3, gain: 0.06 },
      ];

      this.droneNodes = voices.map((v) => {
        const osc = this.ctx!.createOscillator();
        const vGain = this.ctx!.createGain();
        osc.type = v.type;
        osc.frequency.setValueAtTime(v.freq, now);
        osc.detune.setValueAtTime(v.detune, now);
        vGain.gain.setValueAtTime(v.gain, now);
        osc.connect(vGain);
        vGain.connect(filter);
        osc.start(now);
        return osc;
      });

      this.active = true;
      this.playChime(587.33); // Crisp D5 confirmation chime
      return true;
    } catch {
      return false;
    }
  }

  public setPlaying(isPlaying: boolean) {
    if (!this.ctx || !this.masterGain || !this.active) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(isPlaying ? 0.14 : 0.0001, now, 0.25);
  }

  /** Soft sub-bass impact triggered when crossing into a new scene or product card */
  public triggerScenePulse(accentFreq = 55) {
    if (!this.ctx || !this.active) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(accentFreq * 1.6, now);
      osc.frequency.exponentialRampToValueAtTime(accentFreq * 0.65, now + 0.55);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.7);
    } catch {
      // Ignore audio scheduling errors
    }
  }

  /** Crisp UI chime when clicking chapters, language toggle, or sound toggle */
  public playChime(baseFreq = 523.25) {
    if (!this.ctx || !this.active) return;
    try {
      const now = this.ctx.currentTime;
      [baseFreq, baseFreq * 1.5].forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
        gain.gain.linearRampToValueAtTime(0.065, now + idx * 0.045 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.28);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.32);
      });
    } catch {
      // Ignore
    }
  }

  public stop() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
      }
      const nodes = [...this.droneNodes];
      const lfo = this.lfoNode;
      this.droneNodes = [];
      this.lfoNode = null;
      this.active = false;
      window.setTimeout(() => {
        nodes.forEach((n) => {
          try {
            n.stop();
            n.disconnect();
          } catch {
            // already stopped
          }
        });
        try {
          lfo?.stop();
          lfo?.disconnect();
        } catch {
          // already stopped
        }
      }, 220);
    } catch {
      this.active = false;
    }
  }

  public destroy() {
    this.stop();
    if (this.ctx) {
      try {
        void this.ctx.close();
      } catch {
        // Ignore
      }
      this.ctx = null;
    }
  }
}

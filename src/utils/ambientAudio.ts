const PENTATONIC_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
const DRONE_VOICES: ReadonlyArray<{ freq: number; detune: number; gain: number }> = [
  { freq: 130.81, detune: -3, gain: 0.34 },
  { freq: 196.0, detune: 2, gain: 0.28 },
  { freq: 261.63, detune: -2, gain: 0.2 },
  { freq: 329.63, detune: 4, gain: 0.14 },
];
const COMPLETE_CHORD = [261.63, 329.63, 392.0, 493.88, 587.33, 659.25];

function getAudioContextClass(): typeof AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

class CalmAudioEngine {
  private ctx: AudioContext | null = null;
  private echoInput: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscillators: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private musicActive = false;

  private ensureContext(): AudioContext | null {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }
    const Ctor = getAudioContextClass();
    if (!Ctor) {
      return null;
    }
    try {
      const ctx = new Ctor();
      this.ctx = ctx;

      // Jemný filtrovaný prostorový dozvuk (skleněná ozvěna)
      const delay = ctx.createDelay(1.2);
      delay.delayTime.setValueAtTime(0.42, ctx.currentTime);

      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.32, ctx.currentTime);

      const echoFilter = ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.setValueAtTime(1450, ctx.currentTime);

      const echoOut = ctx.createGain();
      echoOut.gain.setValueAtTime(0.36, ctx.currentTime);

      const input = ctx.createGain();
      input.gain.setValueAtTime(1, ctx.currentTime);

      input.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(feedback);
      feedback.connect(delay);
      echoFilter.connect(echoOut);
      echoOut.connect(ctx.destination);

      this.echoInput = input;
      return ctx;
    } catch {
      return null;
    }
  }

  public isMusicActive(): boolean {
    return this.musicActive;
  }

  public playNote(frequencyHz: number, volume = 0.12): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(volume, now + 0.032);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(2200, now);

    master.connect(toneFilter);
    toneFilter.connect(ctx.destination);
    if (this.echoInput) {
      toneFilter.connect(this.echoInput);
    }

    // Základní křišťálový tón
    const fundamental = ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(frequencyHz, now);

    // Měkká kvinta pro hloubku zpívající mísy
    const fifth = ctx.createOscillator();
    fifth.type = 'triangle';
    fifth.frequency.setValueAtTime(frequencyHz * 1.498, now);
    const fifthGain = ctx.createGain();
    fifthGain.gain.setValueAtTime(0.18, now);

    // Jemný horní shimmer oktávy
    const octave = ctx.createOscillator();
    octave.type = 'sine';
    octave.frequency.setValueAtTime(frequencyHz * 2, now);
    const octaveGain = ctx.createGain();
    octaveGain.gain.setValueAtTime(0.11, now);

    fundamental.connect(master);
    fifth.connect(fifthGain);
    fifthGain.connect(master);
    octave.connect(octaveGain);
    octaveGain.connect(master);

    fundamental.start(now);
    fifth.start(now);
    octave.start(now);
    fundamental.stop(now + 3.2);
    fifth.stop(now + 3.2);
    octave.stop(now + 3.2);
  }

  public playCompletionChord(): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    const baseTime = ctx.currentTime;
    COMPLETE_CHORD.forEach((freq, idx) => {
      const start = baseTime + idx * 0.22;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.072, start + 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 4.2);

      gain.connect(ctx.destination);
      if (this.echoInput) {
        gain.connect(this.echoInput);
      }

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.connect(gain);
      osc.start(start);
      osc.stop(start + 4.3);
    });
  }

  private playSoftAmbientDrop(): void {
    if (!this.musicActive) {
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    const note = PENTATONIC_NOTES[Math.floor(Math.random() * PENTATONIC_NOTES.length)];
    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1050, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 1.0);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.6);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    if (this.echoInput) {
      gain.connect(this.echoInput);
    }

    osc.start(now);
    osc.stop(now + 5.8);
  }

  public startMusic(): boolean {
    if (this.musicActive) {
      return true;
    }
    const ctx = this.ensureContext();
    if (!ctx) {
      return false;
    }

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.055, now + 2.0);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    const oscillators = DRONE_VOICES.map((voice) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(voice.freq, now);
      osc.detune.setValueAtTime(voice.detune, now);
      const vGain = ctx.createGain();
      vGain.gain.setValueAtTime(voice.gain, now);
      osc.connect(vGain);
      vGain.connect(filter);
      osc.start(now);
      return osc;
    });

    this.droneGain = masterGain;
    this.droneOscillators = oscillators;
    this.musicActive = true;

    this.playSoftAmbientDrop();
    this.chimeTimer = window.setInterval(() => {
      this.playSoftAmbientDrop();
    }, 4400);

    return true;
  }

  public stopMusic(): void {
    this.musicActive = false;
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    const ctx = this.ctx;
    const gain = this.droneGain;
    const oscillators = this.droneOscillators;
    this.droneGain = null;
    this.droneOscillators = [];

    if (!ctx || !gain) {
      return;
    }

    const now = ctx.currentTime;
    try {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
      oscillators.forEach((osc) => {
        try {
          osc.stop(now + 0.95);
        } catch {
          // Oscilátor již byl ukončen
        }
      });
    } catch {
      // Bezpečné ignorování chyby
    }
  }
}

export const calmAudio = new CalmAudioEngine();

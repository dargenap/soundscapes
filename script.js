console.log("Hello, World! This is a simple JavaScript file.");
const btn = document.getElementById("playBtn");

let started = false;

const trem = new Tone.Tremolo({
  frequency: 4, // Geschwindigkeit der Lautstärkeänderung
  depth: 0.5, // Intensität der Lautstärkeänderung
}).toDestination();

const feedback = new Tone.FeedbackDelay({
  delayTime: "4n", // Verzögerung = Achtelnote
  feedback: 0.6, // wie stark das Echo zurückgeführt wird
  wet: 0.3, // Anteil des Effekts (0 = trocken, 1 = nur Effekt)
}).toDestination();

const reverbMountain = new Tone.Reverb({
  decay: 8, // langer Nachhall = großer, weiter Raum
  wet: 0.5, // Hall-Anteil (0 = trocken, 1 = nur Hall)
}).connect(trem);

// Großer Hall für die "Weite" – diesen Bus teilen sich später alle Elemente
const reverb = new Tone.Reverb({
  decay: 8, // langer Nachhall = großer, weiter Raum
  wet: 0.5, // Hall-Anteil (0 = trocken, 1 = nur Hall)
}).connect(feedback);

const chorus = new Tone.Chorus({
  frequency: 1.5, // Geschwindigkeit der Modulation
  delayTime: 3.5, // Verzögerung des Effekts
  depth: 1, // Intensität der Modulation
}).connect(reverb);

const bitCrush = new Tone.BitCrusher({
  bits: 6, // weniger Bits = mehr Verzerrung
  wet: 0.2, // Anteil des Effekts (0 = trocken, 1 = nur Effekt)
}).connect(chorus);

// Tiefpassfilter: dämpft die Höhen -> dunkler, wärmer, "schwerer"
const mountainFilter = new Tone.Filter({
  type: "lowpass",
  frequency: 700, // alles über ~700 Hz wird leiser
  rolloff: -24,
}).connect(reverbMountain);

const forestDist = new Tone.Distortion({
  distortion: 0.3, // Verzerrung (0 = keine, 1 = sehr stark)
  oversample: "none", // Oversampling = bessere Klangqualität
  wet: 0.3, // Anteil des Effekts (0 = trocken, 1 = nur Effekt)
}).toDestination();

const forestReverb = new Tone.JCReverb({
  roomSize: 0.8, // Raumgröße (0 = klein, 1 = groß)
  wet: 0.5, // Anteil des Effekts (0 = trocken, 1 = nur Effekt)
}).connect(forestDist);

const forestSynth = new Tone.PolySynth(Tone.Synth, {
  oscillator: {
    frequency: 700,
    type: "fatsawtooth", // "fat" + Wellenform → mehrstimmiger Oszillator
    count: 3, // 3 leicht verstimmte Sägezähne übereinander
    spread: 30, // Verstimmung in Cent → breiter, "warmer" Klang
    phase: 10, // Startphase der Oszillatoren
  },
  envelope: {
    attack: 0.8, // sanft einblenden, passt zu Wald/Pad
    decay: 0.3,
    sustain: 0.6,
    release: 1,
  },
  volume: -30,
}).connect(forestReverb);

// PolySynth = kann mehrere Töne gleichzeitig -> wir spielen einen Akkord
const mountainSynth = new Tone.PolySynth(Tone.AMSynth, {
  harmonicity: 3, // Modulator:Träger-Verhältnis – höher = mehr Schimmer
  oscillator: { type: "sine" },
  envelope: {
    attack: 3, // SEHR langsam einblenden -> Drone-Charakter
    decay: 0.2,
    sustain: 1, // hält die volle Lautstärke, solange die Note klingt
    release: 4, // langsam ausklingen
  },
  modulation: { type: "sine" },
  modulationEnvelope: {
    attack: 2,
    decay: 0,
    sustain: 1,
    release: 3,
  },
  volume: 10, // Pads sitzen im Hintergrund, nicht zu laut
}).connect(mountainFilter);

const flussSynth = new Tone.FMSynth({
  harmonicity: 2,
  modulationIndex: 5,
  oscillator: { type: "sine" },
  envelope: {
    attack: 0.1,
    decay: 0.05,
    sustain: 0.2,
    release: 0.1,
  },
  modulation: { type: "sine" },
  modulationEnvelope: {
    attack: 0.1,
    decay: 0.2,
    sustain: 0.2,
    release: 0.1,
  },
}).connect(bitCrush);

const flussNotes = ["A4", "C5", "E5", "D5", "C5", "E5", "G4", "D5"];

const flussSequence = new Tone.Sequence(
  (time, note) => {
    flussSynth.triggerAttackRelease(note, "8n", time);
  },
  flussNotes,
  "8n",
).start(0);

const mountainNotes = [
  ["E2", "G3", "A3"],
  ["D2", "G3", "A4"],
];

const forestNotes = [
  ["E4", "A3", "D4"],
  ["G4", "D3", "A4"],
];

const forestSequence = new Tone.Sequence(
  (time, chord) => {
    forestSynth.triggerAttackRelease(chord, "2m", time);
  },
  forestNotes,
  "2m",
).start(0);

const mountainSequence = new Tone.Sequence(
  (time, chord) => {
    mountainSynth.triggerAttackRelease(chord, "2m", time);
  },
  mountainNotes,
  "2m",
).start(0);

const bpmSlider = document.getElementById("bpmSlider");
bpmSlider.addEventListener("input", (event) => {
  const bpm = event.target.value;
  Tone.Transport.bpm.value = bpm;
  document.getElementById("bpmValue").textContent = `${bpm} BPM`;
});

btn.addEventListener("click", async () => {
  if (!started) {
    await Tone.start();
    Tone.Transport.start();
    started = true;
    console.log("audio ready");
  } else {
    Tone.Transport.stop();
    started = false;
    console.log("audio stopped");
  }
});

# 🎵🏔️ Soundscape Builder — Projekt-Roadmap

Eine interaktive Web-App, in der man eine Landschaft baut (Berge, Wasser, Wald, Stadt …) und jedes Element einen Klang in ein gemeinsames, generatives Musikstück einbringt. Portfolio-Stück, das 3D/Design + Web + Musik in einem zeigt.

**Stack (Empfehlung):**
- **Audio:** Tone.js (+ optional Tonal.js für Tonleitern/Akkorde)
- **Visuals MVP:** 2D/Isometrie auf Hex- oder Quadrat-Grid (SVG oder Canvas)
- **Framework:** Plain JS *oder* React (React lohnt sich, wenn du State/UI sauber willst)
- **3D (optional, v2):** Three.js / React Three Fiber
- **Deploy:** Vercel, Netlify oder GitHub Pages

**Leitprinzip:** Alles teilt sich ein gemeinsames musikalisches Korsett (eine Tonart, ein Tempo, eine geteilte Clock, ein gemeinsamer Hall-Bus). Dadurch klingt *jede* gebaute Landschaft harmonisch — egal was der Nutzer macht.

---

## Phase 0 — Grundlagen lernen (bevor du baust)

> Ziel: Du verstehst die Bausteine, bevor du sie kombinierst. Nicht alles perfekt lernen — nur so viel, dass du Phase 1 starten kannst.

- [ ] **JavaScript-Auffrischung** (nur falls nötig: Funktionen, Arrays, Objekte, `async`, DOM-Events)
- [ ] **Tone.js-Grundlagen:** Synth erzeugen, eine Note spielen (`triggerAttackRelease`), `Tone.Transport`, `Tone.Loop`, Effekte (Reverb, Delay)
- [ ] **Musiktheorie-Minimum:** Was ist eine Tonleiter? Warum klingt **Pentatonik** „immer gut"? (Das ist dein Sicherheitsnetz.)
- [ ] **Hex-Grids** (oder erstmal Quadrat-Grid) verstehen: Koordinaten, Nachbarn, Klick → Zelle

**Ressourcen:**
- Tone.js offizielle Doku + Live-Beispiele → https://tonejs.github.io/ und https://tonejs.github.io/examples/
- Einsteiger-Tutorial „Let's Make Music with JavaScript and Tone.js" (Jim Bennett) → https://medium.com/dev-red/tutorial-lets-make-music-with-javascript-and-tone-js-f6ac39d95b8c
- Generative Musik mit Tone.js (Henry Koehler, sehr passend zu deinem Projekt — erklärt den „Loops mit Primzahl-Längen"-Trick für sich endlos entwickelnde Musik) → https://medium.com/@henryk1229/musical-sequencing-in-tone-js-eb4cd720c00f
- **Tero Parviainen — „How Generative Music Works"** (interaktiver Essay, baut auf Tone.js auf — Pflichtlektüre für dein Konzept; einfach den Titel googeln, ist gut auffindbar)
- Hex-Grids: **Red Blob Games — Hexagonal Grids** (die kanonische Referenz schlechthin) → https://www.redblobgames.com/grids/hexagons/
- Tonleitern/Akkorde per Code: Tonal.js → https://github.com/tonaljs/tonal
- Inspiration zum Anspielen: **Chrome Music Lab** → https://musiclab.chromeexperiments.com/ (besonders „Kandinsky", „Song Maker")

---

## Phase 1 — Audio-Kern als Proof of Concept (ohne Visuals!)

> Ziel: Beweisen, dass das musikalische Konzept klingt — komplett ohne UI. Nur Code + Buttons.

- [ ] Tone.js einbinden, „Start Audio"-Button (wegen Browser-Autoplay-Policy, s. Fallstricke)
- [ ] **Globale Clock** aufsetzen: `Tone.Transport`, Tempo (z.B. 80 BPM)
- [ ] **Eine Tonart + Pentatonik** als Notenpool definieren (z.B. C-Dur-Pentatonik)
- [ ] **3–4 „Schichten"** hart codiert anlegen, je als eigene `Tone.Loop`, die nur Töne aus dem Pool spielt:
  - Pad/Drone (tief, lang) ← „Berge"
  - Melodie-Arpeggio ← „Fluss"
  - Pluck-Akzente ← „Wald"
  - Percussion-Puls ← „Stadt"
- [ ] **Gemeinsamer Hall-/Delay-Bus**, durch den alle Schichten laufen
- [ ] **Master-Limiter** drüber (gegen Clipping)
- [ ] Buttons zum Ein-/Ausschalten jeder Schicht → hören: Klingt jede Kombination gut?

**Erfolgskriterium:** Du kannst Schichten beliebig an/aus schalten und es klingt *immer* musikalisch. Wenn ja → das ganze Projekt funktioniert.

**Ressourcen:** Tone.js-Doku (`Transport`, `Loop`, `Reverb`, `Limiter`), Henry-Koehler-Artikel oben.

---

## Phase 2 — Grid + Platzierung (MVP-UI)

> Ziel: Statt Buttons baut man jetzt eine Landschaft, die die Schichten steuert.

- [ ] **Grid rendern** (Hex oder Quadrat) — SVG ist am einfachsten zum Starten
- [ ] **Klick auf Zelle** → Element platzieren (erstmal aus einer kleinen Palette wählen)
- [ ] **Element-Typ → Audio-Schicht** koppeln: Zelle mit „Wald" aktiviert/verstärkt die Wald-Schicht
- [ ] **Dichte-Logik:** mehr Zellen eines Typs = dichtere/lautere Schicht (z.B. mehr Wald = mehr Pluck-Noten)
- [ ] Element wieder entfernen (Rechtsklick/Radierer)

**Erfolgskriterium:** Man malt eine Landschaft und hört sie sich verändern.

**Ressourcen:**
- Red Blob Games (Hex-Koordinaten, Klick-zu-Zelle) → https://www.redblobgames.com/grids/hexagons/
- Falls React: SVG einfach als JSX rendern; bei Plain JS: SVG via DOM oder Canvas

---

## Phase 3 — Das musikalische Korsett festziehen (damit's *richtig* gut klingt)

> Ziel: Aus „funktioniert" wird „klingt schön". Hier steckt die Magie.

- [ ] **Quantisierung:** Alle Trigger auf das Raster (`@8n`, `@4n`) legen — nichts spielt „daneben"
- [ ] **Frequenz-Trennung:** Pads tief, Melodie hoch, Percussion eigenes Band → kein Matsch
- [ ] **Humanisierung:** leichte Zufalls-Variation in Timing/Velocity → klingt lebendig statt mechanisch
- [ ] **Wahrscheinlichkeits-Trigger:** bei vielen Elementen nicht alles gleichzeitig — Noten probabilistisch auslösen (schützt auch die Performance)
- [ ] **Register pro Element:** großer Berg = tiefere Oktave, kleiner Hügel = höher (synästhetisch & musikalisch)
- [ ] Optional: **sich evolvierende Loops** mit unterschiedlich langen (Primzahl-)Loop-Längen → wiederholt sich nie exakt

**Ressourcen:** Tero Parviainen „How Generative Music Works"; Henry-Koehler-Artikel (Primzahl-Loops).

---

## Phase 4 — Customization in Ebenen (Tiefe ohne Überforderung)

> Ziel: Anfänger bauen sofort los, Fortgeschrittene können fein justieren.

- [ ] **Ebene 1 (jeder):** funktioniert schon durch Klicken — fertig.
- [ ] **Ebene 2 (Detail-Panel):** Element anwählen → 2–3 Regler: Dichte, Oktave/Register, Mute. Optional 2–3 Timbre-Varianten pro Typ.
- [ ] **Ebene 3 (Mood-Presets):** ein Klick tauscht global Synth-Palette + Skala + Tempo + Effekte → „Ambient / Lo-Fi / Cinematic / Dreamy". **Vervielfacht die gefühlte Vielfalt extrem billig** — dieselbe Karte klingt komplett anders.
- [ ] **Element-Set erweitern** auf ~7–8 Typen: Berg, Wasser, Fluss, Wald, Ebene (= Stille/Raum!), Stadt, + Spezial (Kirche/Tempel ← dein Modell, Leuchtturm-Ping, Feuer-Noise …)

**Merksatz:** Einzigartigkeit kommt aus **Kombinatorik**, nicht aus 1000 Handsounds. Kleine, gut kuratierte Palette × Platzierung × Dichte × Mood = praktisch unendlich.

---

## Phase 5 — Politur & Visuals

> Ziel: Sieht so gut aus, wie es klingt.

- [ ] **Visuelle Identität:** Low-Poly / Flat-Design / Pastell — eine klare Ästhetik wählen
- [ ] **Räumliches Audio:** Position der Zelle = Stereo-Pan; Kameranähe = Lautstärke
- [ ] **Visuelles Feedback:** Element „pulst"/leuchtet, wenn sein Sound triggert → Bild & Klang verbunden
- [ ] Sanfte Übergänge beim Platzieren/Entfernen (kein hartes An/Aus)
- [ ] Aufräumen: Onboarding-Hinweis, „Clear"-Button, Lautstärke-Master

**Ressourcen:** Awwwards-Galerien zur Stil-Inspiration (`/websites/3d/`, `/three-js/`); Farb-/Designgefühl aus deinen Gestaltungs-Modulen.

---

## Phase 6 — Shareable machen & deployen

> Ziel: Leute spielen damit — und es zeigt, dass du echtes State-Management kannst.

- [ ] **Map serialisieren** (Grid-Zustand → kompakter String / Base64)
- [ ] **In die URL packen** → Link teilen lädt exakt diese Landschaft (Killer-Feature)
- [ ] Optional: „Export als Bild" oder kurze Audio-Aufnahme
- [ ] **Deployen** (Vercel/Netlify/GitHub Pages) + auf deine Portfolio-Seite verlinken/einbetten

**Ressourcen:** Vercel-Docs, Netlify-Docs; `URLSearchParams` (MDN) für die Serialisierung.

---

## Phase 7 (optional / v2) — die Aufwertungen

> Erst angehen, wenn Phasen 1–6 stehen. Nicht früher.

- [ ] **Playhead-Sequencer:** ein Balken wandert über die Karte und triggert Elemente beim Überstreichen (à la Electroplankton) → man „spielt" seine Landschaft wie ein Instrument
- [ ] **3D-Upgrade:** von 2D-Tiles zu Three.js / React Three Fiber; Kamera fliegt über die Welt
- [ ] **Eigene Modelle einbauen** — hier kann deine **Kirche** als platzierbares Element auftauchen (als glTF), ein Element unter vielen
- [ ] Mehr Element-Typen, Tag/Nacht-Zyklus (= musikalische Variation über Zeit)

**Ressourcen:**
- React Three Fiber Doku → https://r3f.docs.pmnd.rs/
- Three.js Journey (Bruno Simon, der Standard-Kurs) → https://threejs-journey.com/
- glTF-Export aus Blender (Blender-Doku / YouTube)

---

## ⚠️ Bekannte Fallstricke (vorher wissen)

- **Autoplay:** AudioContext startet erst nach einer Nutzer-Geste → immer hinter „Start"-Button. (MDN: „Autoplay guide for media and Web Audio APIs")
- **Voice-Limit:** Zu viele gleichzeitige Tone.js-Stimmen würgen den Browser → Max-Polyphonie deckeln, dicht besiedelte Bereiche probabilistisch triggern.
- **Frequenz-Matsch:** ohne Frequenz-Trennung klingt alles brei­ig → Register sauber verteilen, evtl. leichtes Sidechain/Ducking.
- **Scope-Creep:** Die Idee wächst endlos. MVP eng halten (Phasen 1–2), dann iterieren.
- **Mobile/iOS:** Web-Audio hat auf iOS Eigenheiten → früh auf dem Handy testen.

---

## ⏱️ Realistische Zeitschätzung (nebenbei zum Studium, grob)

| Phase | Aufwand (grob) |
|---|---|
| 0 — Grundlagen | 1–2 Wochen (lernen) |
| 1 — Audio-Kern | 1 Woche → **erster „Aha"-Moment** |
| 2 — Grid + MVP | 1–2 Wochen → **vorzeigbar** |
| 3 — Korsett | ~1 Woche (viel Feintuning/Gehör) |
| 4 — Customization | 1–2 Wochen |
| 5 — Politur | 1–2 Wochen |
| 6 — Shareable/Deploy | wenige Tage |
| 7 — v2 (optional) | offen |

**Nach Phase 2 hast du schon ein echtes Portfolio-Stück.** Alles danach macht es besser, ist aber nicht Pflicht für „vorzeigbar". Lieber Phase 1–6 *fertig* als Phase 7 *halb*.

---

## 🔗 Alle Ressourcen gebündelt

**Audio / Tone.js**
- Tone.js Doku & Beispiele: https://tonejs.github.io/ · https://tonejs.github.io/examples/
- Tutorial (Jim Bennett): https://medium.com/dev-red/tutorial-lets-make-music-with-javascript-and-tone-js-f6ac39d95b8c
- Generative Musik (Henry Koehler): https://medium.com/@henryk1229/musical-sequencing-in-tone-js-eb4cd720c00f
- Tero Parviainen „How Generative Music Works" (googeln — interaktiver Essay)
- Tonal.js (Tonleitern/Akkorde): https://github.com/tonaljs/tonal

**Grid / Visuals**
- Red Blob Games – Hexagonal Grids: https://www.redblobgames.com/grids/hexagons/
- Inspiration: Chrome Music Lab https://musiclab.chromeexperiments.com/ · Awwwards https://www.awwwards.com/websites/3d/

**3D (für v2)**
- React Three Fiber: https://r3f.docs.pmnd.rs/
- Three.js Journey: https://threejs-journey.com/

**Web-Grundlagen / Referenz**
- MDN (JS, Web Audio, URLSearchParams): https://developer.mozilla.org/
- javascript.info (falls JS-Auffrischung nötig): https://javascript.info/

**Deploy**
- Vercel https://vercel.com/ · Netlify https://www.netlify.com/ · GitHub Pages

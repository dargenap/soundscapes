# Soundscape Builder

*(working title)*

An interactive web experiment: paint a landscape onto a hex grid and listen to it. Every element you place adds a layer to a shared generative piece of music. Mountains hum as low pads, rivers run as melodic arpeggios, forests add plucked accents, a city brings percussion. The more of an element you place, the denser its layer becomes.

## Why it always sounds musical

Every layer is locked into the same musical framework:

- one global key and scale (pentatonic by default, so nothing can clash)
- one shared clock — all layers are quantized to `Tone.Transport`
- a shared reverb bus and a master limiter, so everything sits in the same room
- elements store scale degrees instead of absolute notes, so changing the key retunes the entire map at once

The uniqueness of a map comes from combination, not from a huge sound library: element types × placement × density × mood presets.

## Status

Work in progress. Currently building the audio core (phase 1 of the roadmap below): hard-coded layers for mountain, river and forest running against a shared transport and reverb bus. No grid or UI yet.

## Tech

- Plain JavaScript, no build step
- [Tone.js](https://tonejs.github.io/) for synthesis, sequencing and effects
- SVG for the grid (planned)
- possibly Three.js for a 3D version later

## Running locally

No install needed.

1. Clone the repo
2. Open `index.html` in a browser, or serve the folder with a static server (e.g. the VS Code Live Server extension)
3. Click "Start audio" — browsers block all sound until the page receives a user gesture

## Project structure (target)

```
index.html
src/
  elements.js      element type definitions: sound role, scale degrees, color
  state.js         the map (cells) and global settings, save/load
  music.js         scales, degree-to-note conversion, chords
  audioEngine.js   builds Tone.js voices from element definitions, owns the transport
  grid.js          hex math: coordinates, neighbors, click-to-cell
  render.js        draws the scene from state
  ui.js            panels and controls, writes to state
  main.js          wires everything together
```

Data flows in one direction: the UI writes to the state, the audio engine and the renderer only read from it.

## Roadmap

1. Audio core — hard-coded layers, shared clock, reverb bus *(in progress)*
2. Hex grid and placement — paint elements, density drives the layers
3. Musical polish — quantization, humanization, probability triggers
4. Customization — per-element controls, mood presets
5. Visual polish — spatial audio, visual feedback on triggers
6. Sharing — serialize the map into a URL
7. Maybe later: 3D version, playhead sequencer, custom models

## Inspiration

Brian Eno's generative music, Electroplankton, Chrome Music Lab, Dorfromantik.

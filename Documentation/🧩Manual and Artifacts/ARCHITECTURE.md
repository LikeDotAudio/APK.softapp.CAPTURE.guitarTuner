# Architecture — CAPTURE.guitarTuner

How to use it and how it works inside. One page, no build, no dependencies: `index.html` (inline CSS and the Web Audio / canvas script), the shared detector `/FrontEnd/shared/pitch-detect.js` (WEB.Frontend-Assets) and `display.json`.

← [Wiki home](../README.md)

## Use

- In the portal: the **Tuner** app (`display.json` id `Tuner`, group Utilities › Instruments) opens `APK:Softapps/CAPTURE/CAPTURE.guitarTuner/index.html`.
- Locally: `python3 -m http.server` in this folder, then `http://localhost:8000/`. `getUserMedia` needs `localhost` or HTTPS.
- Pick a string → **START TUNER** → play the string; **REFERENCE TONE** sounds the target for 5 s.
- Theme: follows the OS; set `data-theme="light"` or `"dark"` on `<html>` to force one.

## Inside

```
START ─▶ initAudio() ─▶ getUserMedia ─▶ MediaStreamSource ─▶ AnalyserNode (fftSize 2048)
 every frame: update()
   reference tone ringing? → hold needle
   getFloatTimeDomainData → PitchDetect.autoCorrelate(): RMS gate 0.01, trim ends < 0.2,
       autocorrelation, first peak after the descent, parabolic refinement → f = sampleRate / lag
   drawMeter(f): cents = PitchDetect.centsOff(f, target) → colour (in tune / sharp / flat from tokens),
       needle smoothed 20 %/frame over ±50 ¢, announce() in words
STOP ─▶ stop tracks, close AudioContext, reset
```

| Function | Job |
|---|---|
| `readPalette()` | reads the colour tokens from `:root` for the canvas; re-run on `prefers-color-scheme` change and on `data-theme` mutation |
| `playReferenceTone(f)` | 5 s sine, gain 0.3 with exponential fade; sets `referenceUntil` |
| `PitchDetect.autoCorrelate(buf, sr)` | shared `pitch-detect.js`: pitch in Hz or `-1` (too quiet / no peak). Tested: `node --test tests/*.test.js` |
| `PitchDetect.centsOff(f, target)` | shared `pitch-detect.js`: deviation in cents |
| `drawMeter(f)` | arc, in-tune band, 5 ¢ ticks (labelled every 25), needle, hub |
| `announce(text)` | writes the live region only when the text changes |

Nothing on the page uses the bus, so `display.json` declares no topic (dropped 2026-10-30). The detector is the shared `/FrontEnd/shared/pitch-detect.js` (moved there from this repo by WEB.Frontend-Assets 1fa0fe5e); AUDIO.Sampler uses the same file.

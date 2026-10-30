# Architecture — CAPTURE.guitarTuner

How to use it and how it works inside. One self-contained page: `index.html` (inline CSS and JS, no build, no dependencies) plus `display.json`.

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
   getFloatTimeDomainData → autoCorrelate(): RMS gate 0.01, trim ends < 0.2,
       autocorrelation, first peak after the descent, parabolic refinement → f = sampleRate / lag
   drawMeter(f): cents = 1200·log2(f / target) → colour (in tune / sharp / flat from tokens),
       needle smoothed 20 %/frame over ±50 ¢, announce() in words
STOP ─▶ stop tracks, close AudioContext, reset
```

| Function | Job |
|---|---|
| `readPalette()` | reads the colour tokens from `:root` for the canvas; re-run on `prefers-color-scheme` change and on `data-theme` mutation |
| `playReferenceTone(f)` | 5 s sine, gain 0.3 with exponential fade; sets `referenceUntil` |
| `autoCorrelate(buf, sr)` | pitch or `-1` |
| `drawMeter(f)` | arc, in-tune band, 5 ¢ ticks (labelled every 25), needle, hub |
| `announce(text)` | writes the live region only when the text changes |

`display.json` names topic `APK.audio/Gui/Display/Tuner`; nothing on the page uses the bus.

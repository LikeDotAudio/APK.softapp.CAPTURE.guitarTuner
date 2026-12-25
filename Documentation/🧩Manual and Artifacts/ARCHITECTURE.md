# Architecture — CAPTURE.guitarTuner

← [Wiki home](../README.md)

```
START --> getUserMedia --> MediaStreamSource --> AnalyserNode (2048)
each frame: update()
  tone ringing?  yes: hold the needle
  autoCorrelate -> frequency -> drawMeter (cents, colour, needle) -> announce
STOP --> stop tracks, close AudioContext
```

| File | What it is |
|---|---|
| `index.html` | Style, markup and script of the page. |
| `/FrontEnd/shared/pitch-detect.js` | Shared pitch detector (WEB.Frontend-Assets). |
| `tests/pitchDetect.test.js` | `node --test tests/*.test.js`: all six strings at 44.1 and 48 kHz. |
| `display.json` | Launch Pad manifest. |
| `vendor/` | `apk-contracts` and `apk-softapp` copies. |

| Function | Job | Line |
|---|---|---|
| `readPalette` | Reads colour tokens for the canvas. | 319 |
| `announce` | Writes the status line when it changes. | 339 |
| `startListening` | Opens the microphone. | 362 |
| `playReferenceTone` | Plays the 5 s tone. | 400 |
| `stopTuner` | Releases the microphone. | 462 |
| `update` | One frame of measurement. | 495 |
| `drawMeter` | Draws the dial. | 525 |

The portal serves this folder from the WEB.Frontend-Assets image. An edit is live after that image is built again.

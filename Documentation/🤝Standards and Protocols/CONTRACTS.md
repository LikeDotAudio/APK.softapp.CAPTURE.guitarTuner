# Contracts — CAPTURE.guitarTuner

← [Wiki home](../README.md)

## Manifest
| Key | Value | Kept by |
|---|---|---|
| `id` / `name` | `Tuner` / `Tuner` | `display.json` |
| `group` / `subGroup` | `Ingest & Capture` / `Capture Tools` | `display.json` |
| `kind` / `class` / `autostart` | `web` / `execution` / `false` | `display.json` |
| `app` | `APK:Softapps/CAPTURE/CAPTURE.guitarTuner/index.html` | `display.json` |

## Application description and problems
| Item | Value | Kept by |
|---|---|---|
| `APKSoftapp.describe` | name `Guitar Tuner`, inputs, outputs and controls of the page | `index.html:271` |
| Problem codes | `permission_denied`, `device_busy`, `device_unreachable`, `unsupported_browser` | `index.html:362-392` |
| Without the SDK | `alert('Microphone access denied or not available.')` | `index.html:381` |

## Shared detector (`/FrontEnd/shared/pitch-detect.js`, WEB.Frontend-Assets)
| Item | Contract | Kept by |
|---|---|---|
| `PitchDetect.autoCorrelate(buffer, sampleRate)` | frequency in Hz, or `-1` | `pitch-detect.js:18` |
| `SILENCE_RMS` / `EDGE_THRESHOLD` | `0.01` / `0.2` | `pitch-detect.js:13-14` |
| `PitchDetect.centsOff(freq, target)` | `1200 * log2(freq / target)` | `pitch-detect.js:61` |

## Constants of the page
| Item | Value | Kept by |
|---|---|---|
| `IN_TUNE_CENTS` / `SCALE_CENTS` | 5 / 50 | `index.html:310-311` |
| `fftSize` | 2048 | `index.html:369` |
| String targets | E2 82.41, A2 110.00, D3 146.83, G3 196.00, B3 246.94, E4 329.63 Hz | `index.html:253-258` |
| Reference tone | 5 s sine | `index.html:400-423` |

## Web APIs used
`getUserMedia`, `AudioContext`, `AnalyserNode`, `OscillatorNode`, canvas 2D. The page has no port and no MQTT topic.

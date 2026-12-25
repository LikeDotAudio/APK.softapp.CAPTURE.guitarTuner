# Principles — CAPTURE.guitarTuner

The principles this page keeps, each pointed at the line that keeps it. Ecosystem rules are cited, not copied: [Refusal over fabrication](../../../../../../../Documentation/%F0%9F%8F%9BPhilosophy/Doctrine/readme.Refusal%20over%20fabrication.md), [Soft Apps](../../../../../../../Documentation/%F0%9F%8F%9BPhilosophy/Soft%20Apps/readme.Soft%20Apps.md).

← [Wiki home](../README.md)

| # | Principle | Kept by |
|---|---|---|
| 1 | **Measure in the unit the job uses.** Cents, not percent. | `index.html:310-311`, `drawMeter` `:525` |
| 2 | **Refuse rather than guess.** Too quiet gives `-1`, and the display keeps the last reading. | shared `pitch-detect.js:13`, `:18`; `tests/pitchDetect.test.js` |
| 3 | **Do not measure yourself.** The reference tone blocks the detector. | `index.html:423`, `update` `:495-500` |
| 4 | **Release what you hold.** STOP stops the microphone tracks. | `stopTuner` `index.html:462` |
| 5 | **One control, one action.** A string button does not sound or open the microphone. | `index.html:430` |
| 6 | **The canvas is not the only readout.** A status line says the reading. | `index.html:250`, `announce` `:339` |
| 7 | **Colours are tokens, in both themes.** The canvas reads them. | `readPalette` `index.html:319`, `:329` |
| 8 | **One detector for all.** The pitch code is shared, and AUDIO.Sampler uses it too. | `index.html:268` |

## Where the page falls short
- The colour tokens of the surface are local to this page.
- The tuner does not detect the nearest string.
- The START button overlaps the help text below it at some window sizes.

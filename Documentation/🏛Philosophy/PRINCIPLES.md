# Principles — CAPTURE.guitarTuner

The principles this page keeps, each pointed at the line that keeps it. Ecosystem rules are cited, not copied: [Refusal over fabrication](../../../../../../../Documentation/%F0%9F%8F%9BPhilosophy/Doctrine/readme.Refusal%20over%20fabrication.md), [Soft Apps](../../../../../../../Documentation/%F0%9F%8F%9BPhilosophy/Soft%20Apps/readme.Soft%20Apps.md), [The corner law and the two-tier token rule](../../../../../../../Documentation/%F0%9F%8F%9BPhilosophy/Soft%20Apps/The%20corner%20law%20and%20the%20two-tier%20token%20rule.md).

← [Wiki home](../README.md)

| # | Principle | Kept by |
|---|---|---|
| 1 | **Measure in the unit the job uses.** Cents, not per cent of frequency: green within ±5 ¢, full travel ±50 ¢. | `index.html:293–294`, `drawMeter` `:551` |
| 2 | **Refuse rather than guess.** Below RMS 0.01 `autoCorrelate()` returns `-1` and the display keeps its last reading. | `pitchDetect.js` `autoCorrelate` (`SILENCE_RMS`), tested in `tests/pitchDetect.test.js` |
| 3 | **Do not measure yourself.** While the reference tone rings the detector is blocked, so the tuner cannot tune to its own speaker. | `index.html:395`, `update` `:467` |
| 4 | **Release what you hold.** STOP stops the microphone tracks (recording indicator off) and closes the context so START works again. | `stopTuner` `index.html:434`, `:444` |
| 5 | **One control, one action.** Choosing a string neither sounds it nor opens the microphone; the speaker button and START each do one thing. | string handler after `playReferenceTone` `:372` |
| 6 | **The canvas is not the only readout.** A polite `role="status"` region says what the needle shows, rounded to 5 ¢ and never repeating itself. | `index.html:252`, `announce` `:322` |
| 7 | **Every colour is a token, in both themes.** All colours are `:root` custom properties — light by default, dark by OS setting, `data-theme` overriding; the canvas reads them through `readPalette()` and re-reads on a theme change. | `index.html:39`, `:69`, `:302–313` |
| 8 | **One table, written once.** The six target frequencies live only in the buttons' `data-note`/`data-freq`. | string buttons in `#string-selector` |

## Where the page still falls short

- **Not yet the one detector.** `pitchDetect.js` is pure and tested, but four other softapps still carry their own copy until WEB.Frontend-Assets hosts it at `/FrontEnd/shared/pitch-detect.js` (handoffs filed).

- **Surface tokens are local — kept by design.** Light default plus a `data-theme` override is this page's rule; the shared `apk-palette.css` is dark-default and `prefers-color-scheme` only. The reading colours (in tune = good, flat = dead, sharp = kinda) come from `/APK:OS/vendor/apk-contracts/apk-tokens.css`.
- **Microphone refusal is an `alert()`** (`index.html:363`), not an inline message.
- **Manual string choice only.** It never detects the nearest string.

# 🔍 Architecture audit — CAPTURE.guitarTuner (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
A browser guitar tuner: microphone pitch detection (autocorrelation with parabolic interpolation over a 2,048-sample window) against the six standard strings, a cents needle meter and a sine reference tone. `index.html` (inline CSS + Web Audio / canvas script) and `pitchDetect.js` (the pure detector, node-tested). Whole repo read.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| Browser Web Audio / microphone | `navigator.mediaDevices.getUserMedia` (`index.html:349`), `AnalyserNode` `fftSize = 2048` (`index.html:352`), `OscillatorNode` (`index.html:380`) | Platform API |
| OS launcher | `display.json` (`app`, no topic) | Conformist to the launcher manifest |
| OS theme | honours `data-theme="light"\|"dark"` on `<html>` (`index.html:9-10`) | Conformist |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | No reference to any other repo, no shared state. |
| Boundary Integrity | 3 | The detector (shared `pitch-detect.js`) is split from the Web Audio graph and the dial. |
| Duplication Control | 3 | One shared pitch detector (`/FrontEnd/shared/pitch-detect.js`), also used by AUDIO.Sampler; state tones from the contract tokens; surfaces local by design. |
| Testing & Contracts | 3 | `node --test tests/*.test.js`: six strings at two sample rates, sharp reading, silence. |
| Change management | 2 | No dead topic any more; still no version or tags. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **GOOD: correct domain rule, written once in the page.** The meter reads in cents (`IN_TUNE_CENTS = 5`, `SCALE_CENTS = 50`) with a comment explaining why percent-of-frequency was wrong; the string table lives only in the buttons' `data-note`/`data-freq` attributes and is read on click.
2. **GOOD: releases the microphone.** `micStream` is held so `stopTuner()` can stop the tracks; the reference oscillator is stopped before a new one starts.
3. **Good: one pitch detector.** The page loads `/FrontEnd/shared/pitch-detect.js`; AUDIO.Sampler uses the same file. The other three "copies" named by the audit were tempo estimators (onset-envelope autocorrelation in AUDIO.PitchClass, SCANALYZER `audioAnalysis.ts` `estimateBpm`, PROCESSOR.DroneKiln `kiln-dsp.js`), not pitch detectors — nothing to converge.
4. **Surface tokens stay local — kept by design.** The page is light by default and honours `data-theme` on `<html>` (PRINCIPLES 7); the shared `apk-palette.css` is dark by default and follows only `prefers-color-scheme`, so adopting it would break both. The readings' colours (in tune / sharp / flat) do come from `apk-tokens.css`.
5. **No version or tags — Needs owner: publishing release tags.** Releases are commits only.

# Delivery — CAPTURE.guitarTuner

How it is built, tested and shipped, and where it lands.

← [Wiki home](../README.md)

| Step | What happens | Automated? |
|---|---|---|
| Build | None — `index.html` is served as written. | — |
| Check | Open it from a static server; headless Chrome renders both themes (`google-chrome --headless=new --screenshot …`, with `--force-dark-mode` for dark). | `node --test tests/*.test.js` (pitch detector, 15 tests). No CI. |
| Image | The Softapps tree is copied as source into **WEB.Frontend-Assets** (`Portal-WebStatic`, nginx): the page lands at `/APK:Softapps/CAPTURE/CAPTURE.guitarTuner/index.html` behind the gateway (WEB.Traffic-Router, HTTPS on the gateway port, so the microphone is allowed). An edit is live only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. | Copy automatic on rebuild; rebuild by hand. |
| Listed | The OS app walker reads `display.json` (`kind: web`, `app: …/index.html`) and shows **Tuner** under Utilities › Instruments. | Automatic once the image carries it. |
| Publish | `git push` to <https://github.com/LikeDotAudio/APK.softapp.CAPTURE.guitarTuner>; `.apk.scripts/deploy_all.py` pushes every submodule. No public URL of its own. | Run by hand. |
| Smoke | `.apk.scripts/smoke.py` checks HEAD is on origin ([SMOKE](../%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)). | Run by hand. |

Not automated: the image rebuild after an edit.

## Delivered from the 2026-10-30 audit
- **Detector is a pure module** — the autocorrelation + parabolic interpolation and the cents rule moved out of the page's inline script into `pitchDetect.js` (no DOM, no Web Audio; UMD `window.PitchDetect` / `module.exports`); `index.html` loads it and keeps only the audio graph and the dial. Written as the shared detector for the five softapps that each carry one; hosting it in WEB.Frontend-Assets and the four consumers adopting it are handed off. Part of the APK:OS Launch Pad (Utilities › Instruments). Verified: `node --check` on the page script; `node --test tests/*.test.js`.
- **Pitch test** — `tests/pitchDetect.test.js`: E2…E4 sines at 44.1/48 kHz read within ±5 cents, a 20-cent-sharp A reads 15–25 cents sharp, silence and sub-floor signals read `-1`, octave = 1200 cents. Verified: `node --test tests/*.test.js` → 15/15 pass.
- **Dead topic dropped** — `APK.audio/Gui/Display/Tuner` removed from `display.json` (the page neither publishes nor subscribes; no other repo references it). Publishing a retained reading can come back once the shared bus helper exists.
- **Colour tokens** — the needle/readout colours are states and now take the contract state tones (`apk-tokens.css`: `--apk-state-good` in tune, `--apk-state-dead` flat, `--apk-state-kinda` sharp, `--apk-state-good-tint` wash); the canvas still reads them through `readPalette()`. Kept by design: the surface tokens stay local, because the page is light-default with a `data-theme` override and the shared `apk-palette.css` is dark-default, `prefers-color-scheme` only (PRINCIPLES). Verified: `node --check` on the page script; `node --test tests/*.test.js`.
- **One shared pitch detector** (final round) — WEB.Frontend-Assets now serves this repo's detector as `/FrontEnd/shared/pitch-detect.js` (1fa0fe5e); `index.html` loads it and the local `pitchDetect.js` is deleted. `tests/pitchDetect.test.js` runs the same synthetic-string tests against the shared file and checks the page carries no detector of its own. AUDIO.Sampler adopted it (d7d879b); AUDIO.PitchClass, SCANALYZER `audioAnalysis.ts` and PROCESSOR.DroneKiln turned out to autocorrelate onset envelopes for tempo, not pitch, so there was nothing to converge. Verified: `node --test tests/*.test.js` → 16 pass; `node WEB.Frontend-Assets/SRC/FrontEnd/shared/pitch-detect.test.js` passes.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`1a8ff4b`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`b49cec6`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`21f9ad5`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`1b8c7c1`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`8377fa0`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`0cfa3af`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`bac3a2a`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`6fcb574`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.

# CAPTURE.guitarTuner

> 📷 **Tuner** 🎸 — a single-page guitar tuner: microphone in, pitch by autocorrelation, deviation in cents on a needle, a sine reference tone on demand.

📖 **Read more:** [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

📚 **Wiki:** [Documentation/README.md](Documentation/README.md) — [principles](Documentation/%F0%9F%8F%9BPhilosophy/PRINCIPLES.md), [architecture](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/%F0%9F%8C%8DPublishing/DELIVERY.md).

---

## 🧩 Architectural Role
* **Family**: Softapps · `CAPTURE` (data capture, ingestion and scrapers)
* **Category**: group `Ingest & Capture`, sub-group `Capture Tools` (`display.json`)
* **Pipeline Stage**: none declared — there is no `stage` key in `display.json`.

---

## ⚙️ Repository Overview
One page, no build: `index.html` (inline CSS, the Web Audio graph and the dial), which loads the monorepo's one shared pitch detector `/FrontEnd/shared/pitch-detect.js` (WEB.Frontend-Assets), plus `display.json`.

How it works (`index.html`):
* **START TUNER** opens the microphone (`getUserMedia({ audio: true })`) into an `AnalyserNode` with `fftSize = 2048`. Pressing it again stops the tuner, **releases the microphone tracks** and closes the `AudioContext`, so it can be started again.
* Each animation frame `PitchDetect.autoCorrelate()` (shared `/FrontEnd/shared/pitch-detect.js`) takes the 2,048-sample time-domain buffer, returns nothing below an RMS of 0.01, trims the ends below a 0.2 threshold, autocorrelates, takes the strongest peak after the first descent, and refines it by parabolic interpolation. Pitch = sample rate / lag.
* The target is **chosen by hand** from six string buttons — E2 82.41, A2 110.00, D3 146.83, G3 196.00, B3 246.94, E4 329.63 Hz; it does not detect the nearest string. Low E is selected at load.
* The needle reads **cents** from the target, `PitchDetect.centsOff(f, target)` = `1200·log2(f/target)`: green within ±5 cents (`IN_TUNE_CENTS`), orange sharp, red flat, full travel ±50 cents (`SCALE_CENTS`), smoothed 20 % per frame.
* **REFERENCE TONE** plays a 5-second sine at the target (gain 0.3, exponential fade). While it sounds the tuner ignores the microphone so it does not tune to itself.
* A polite `role="status"` live region reads the needle in words, rounded to 5 cents and never repeating itself; the string buttons carry `aria-pressed` and spoken labels.

---

## 🚀 Usage & Integration
* **Web Portal Entry**: `display.json` → `kind: "web"`, `app: "APK:Softapps/CAPTURE/CAPTURE.guitarTuner/index.html"`, id `Tuner`. The OS application walker finds `index.html` and lists it as a `web` app.
* **Served from**: the `/srv/www/Softapps` copy baked into the WEB.Frontend-Assets image (`PODS/POD.THIN/WEB.Frontend-Assets/Docker/Dockerfile`), so an edit is live only after that image is rebuilt.
* **Run locally**: any static server, e.g. `python3 -m http.server` here, then open `http://localhost:8000/`. `getUserMedia` needs a secure context — `localhost` or HTTPS.
* **Tests**: `node --test tests/*.test.js` (runs against the shared detector in the monorepo checkout) — synthetic sines at all six strings at 44.1 and 48 kHz must read within the ±5-cent in-tune band; a 20-cent-sharp string reads ~20 cents sharp; silence reads nothing.
* **Ports / MQTT**: none. The page neither publishes nor subscribes, so `display.json` declares no topic.
* **Remote Repository**: `https://github.com/LikeDotAudio/APK.softapp.CAPTURE.guitarTuner.git`

---

## 🏛 Philosophy
What the code actually does, in the ecosystem's vocabulary (`Documentation/🏛Philosophy`):

* **Measure in the unit the job uses.** Cents, not percent of frequency — the comment beside `IN_TUNE_CENTS` records that the old ±5 % band passed most of a semitone on low E.
* **One control, one action.** Choosing a string does not sound it or open the microphone; the speaker button and START each do one thing (comment above the string-button handler).
* **Release what you hold.** `stopTuner()` stops the microphone tracks, not just the audio context, so the browser's recording indicator goes off.
* **Do not measure yourself.** `referenceUntil` freezes the needle while the reference tone plays.
* **Refuse rather than guess.** Below the RMS floor `autoCorrelate()` returns `-1` and the display keeps its last reading instead of inventing a pitch.
* **The canvas is not the only readout.** Everything the needle shows is also in the live region, for a screen reader.
* **Every colour is a token, in both themes.** All colours are CSS custom properties in `:root` — light by default, dark under `prefers-color-scheme: dark`, and `data-theme="light"|"dark"` on `<html>` overriding either. The canvas spells none: `readPalette()` reads the same tokens and re-reads them on an OS or `data-theme` change. The tokens are local to this page, not the shared Soft Apps token tier.

---

## ⚠️ Known gaps
* The string table lives only in the six buttons' `data-note` / `data-freq`.
* An `alert()` is the fallback for a refused microphone when the SDK does not load; with the SDK the page shows a problem card.

## 🛣 Plans
Plans live only in `Documentation/🛣Roadmap/roadmap.htm` at the APK.audio root.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 3/3 since 2026-11-12 00:15 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->

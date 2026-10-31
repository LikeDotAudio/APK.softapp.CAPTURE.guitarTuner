# 🛣 Improvements — CAPTURE.guitarTuner (from the 2026-10-30 architecture audit)

What this repo should change to meet the standard, most valuable first. Source: [🔍Audits/ARCHITECTURE-AUDIT.md](../%F0%9F%94%8DAudits/ARCHITECTURE-AUDIT.md).
← [Roadmap](INDEX.md)

| # | Improvement | Category | Effort (S/M/L) | Evidence |
|---|---|---|---|---|
| 1 | Converge the five pitch detectors on one shared module: this repo's side is done (`pitchDetect.js`, pure and tested). **Waiting on WEB.Frontend-Assets** to host it at `/FrontEnd/shared/pitch-detect.js` and on AUDIO.PitchClass-SongAnalyzer, AUDIO.Sampler, SCANALYZER.Like.audio and PROCESSOR.DroneKiln to adopt it (handoffs filed); then switch this page's `<script src>` to the shared path. | Duplication Control | M | `pitchDetect.js`, finding 3 |
| 2 | Take colour tokens from the shared Frontend-Assets palette — **Waiting on foundation W09** (`apk-palette.css` not published yet). | Duplication Control | S | `index.html:9-15` |

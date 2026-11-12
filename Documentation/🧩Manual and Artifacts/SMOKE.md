# Smoke test — CAPTURE.guitarTuner

Is `CAPTURE.guitarTuner` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**✅ PASS** — 3/3 checks, since 2026-11-12 00:15 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.CAPTURE.guitarTuner](https://github.com/LikeDotAudio/APK.softapp.CAPTURE.guitarTuner.git) | ✅ | HEAD is on origin |
| web | [index.html](https://apk.audio/APK%3ASoftapps/CAPTURE/CAPTURE.guitarTuner/index.html) | ✅ | HTTP 200 |
| app | `OS/Tuner & Pitch Detector` → `PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.guitarTuner/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.guitarTuner`

<!-- smoke:sig 10d8b2f82aef since 2026-11-12 00:15 EST -->

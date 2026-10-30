# Delivery — CAPTURE.guitarTuner

How it is built, tested and shipped, and where it lands.

← [Wiki home](../README.md)

| Step | What happens | Automated? |
|---|---|---|
| Build | None — `index.html` is served as written. | — |
| Check | Open it from a static server; headless Chrome renders both themes (`google-chrome --headless=new --screenshot …`, with `--force-dark-mode` for dark). | No CI (no `.github/`), no tests. |
| Image | The Softapps tree is copied as source into **WEB.Frontend-Assets** (`Portal-WebStatic`, nginx): the page lands at `/APK:Softapps/CAPTURE/CAPTURE.guitarTuner/index.html` behind the gateway (WEB.Traffic-Router, HTTPS on the gateway port, so the microphone is allowed). An edit is live only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. | Copy automatic on rebuild; rebuild by hand. |
| Listed | The OS app walker reads `display.json` (`kind: web`, `app: …/index.html`) and shows **Tuner** under Utilities › Instruments. | Automatic once the image carries it. |
| Publish | `git push` to <https://github.com/LikeDotAudio/APK.softapp.CAPTURE.guitarTuner>; `.apk.scripts/deploy_all.py` pushes every submodule. No public URL of its own. | Run by hand. |
| Smoke | `.apk.scripts/smoke.py` checks HEAD is on origin ([SMOKE](../%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)). | Run by hand. |

Not automated: any test of pitch detection, and the image rebuild after an edit.

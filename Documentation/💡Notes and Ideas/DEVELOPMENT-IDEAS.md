# Development ideas — CAPTURE.guitarTuner

← [Wiki home](../README.md)

These are directions that the code shows, with their reasons. Roadmap items live only in the APK.audio root `roadmap.htm`.

## Shared detection
The detector moved out of this page into `/FrontEnd/shared/pitch-detect.js`. Other tools can tune or measure pitch with the same tested code.

## Cents everywhere
A tuner that speaks in cents reads the same on every string. The code gives a model for any meter that compares a value with a target.

## Accessible instruments
The live text line shows that a needle instrument can also speak. It rounds to 5 cents, so a screen reader is not flooded.

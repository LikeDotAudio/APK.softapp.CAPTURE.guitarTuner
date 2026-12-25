# Manual — CAPTURE.guitarTuner

← [Wiki home](../README.md)

## Purpose
The Tuner helps you to tune a six-string guitar in standard tuning. It listens with the microphone and shows the difference in cents.

## Before you start
1. Use a device with a microphone.
2. Open the page with `https://` or from `localhost`. A browser hides the microphone on plain `http://`.

## Start
1. Open the Launch Pad.
2. Select **Tuner**.

## Operate
1. Select the button for the string that you want to tune.
2. Select **START TUNER**.
3. Allow the microphone.
4. Play one string.
5. Turn the tuning peg until the needle is in the green band.
6. Select **STOP TUNER** when you finish.

## Hear the target note
1. Select a string button.
2. Select **REFERENCE TONE**.
3. Listen for 5 seconds.

NOTE: The needle does not move while the tone plays.

## The screen
![Tuner reading a 110 Hz test signal against the A string](../%F0%9F%93%B8Shots/tuner.png)

*The browser microphone here is a test file with a 110.3 Hz sine wave.*

| Item | Meaning |
|---|---|
| Needle | Difference from the target, from 50 cents flat to 50 cents sharp. |
| Colour | Green is within 5 cents. Orange is sharp. Red is flat. |
| Note | The selected string. |
| Number | The measured frequency in hertz. |
| Text line | The needle in words, rounded to 5 cents. |

## Troubleshooting
| Problem | Cause | Action |
|---|---|---|
| A card says the microphone is refused | You or the browser blocked it. | Allow the microphone for this site, then try again. |
| A card says the device is busy | Another program holds the microphone. | Close that program. |
| The needle does not move | The signal is too quiet. | Move nearer to the microphone. |
| The reading is wrong by an octave or more | Noise or a strong harmonic. | Play one string alone in a quiet room. |

## Limits
- The tuner has six fixed targets: E2, A2, D3, G3, B3 and E4.
- You select the string. The tuner does not find it.
- The reference pitch is A = 440 Hz. You cannot change it.

# Character — CAPTURE.guitarTuner

← [Wiki home](../README.md)

This page measures carefully and says what it measured, in the unit that a musician uses.

## The scars are in the comments
The needle once used percent of frequency. The comment explains why that was wrong: a percentage of 82.41 Hz is a wide band in cents, so the old band of plus or minus 5 percent called a string far off "in tune".

> `const IN_TUNE_CENTS = 5;   // the green band, ±`
> — `index.html:310`

> `const SCALE_CENTS = 50;    // the needle's full travel, ± -- a semitone end to end`
> — `index.html:311`

The stop button once closed the audio context and could not start again. The code now stops the tracks and makes a new context (`index.html:462`).

## It does not listen to itself
> Ignore what the microphone hears while we are the thing making the sound. The needle holds its last position rather than tracking us.
> — `index.html:498-499`

## It gives words as well as a picture
A `role="status"` line says the needle in words, and it does not repeat the same words (`index.html:250`, `:339`).

## Odd choices
The six strings are in the button attributes only. The smoothed needle rests hard left when there is no reading (`index.html:523`).

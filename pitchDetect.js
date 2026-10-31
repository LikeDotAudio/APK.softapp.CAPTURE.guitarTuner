// pitchDetect.js -- the tuner's pitch detector, pure (no DOM, no Web Audio), so
// it can be tested with synthetic buffers (node --test tests/*.test.js) and
// shared. It is the candidate for the ONE shared pitch detector: the same
// autocorrelation is written again in AUDIO.PitchClass-SongAnalyzer,
// AUDIO.Sampler (oaScanMeasure.js), SCANALYZER (audioAnalysis.ts) and
// PROCESSOR.DroneKiln. Its home is to be WEB.Frontend-Assets
// SRC/FrontEnd/shared/pitch-detect.js (served /FrontEnd/shared/pitch-detect.js);
// until that is published this file is the source and the page loads it as
// a sibling. Browser: window.PitchDetect. Node: require('./pitchDetect.js').
(function (root) {
    'use strict';

    const SILENCE_RMS = 0.01;   // below this the buffer is "too quiet": no reading
    const EDGE_THRESHOLD = 0.2; // trim the buffer to where it first/last crosses this

    /* Autocorrelation with parabolic peak interpolation. Returns the detected
       fundamental in Hz, or -1 when the buffer is too quiet or has no peak. */
    function autoCorrelate(buffer, sampleRate) {
        const SIZE = buffer.length;
        let rms = 0;
        for (let i = 0; i < SIZE; i++) rms += buffer[i] * buffer[i];
        rms = Math.sqrt(rms / SIZE);
        if (rms < SILENCE_RMS) return -1;

        let r1 = 0, r2 = SIZE - 1;
        for (let i = 0; i < SIZE / 2; i++) {
            if (Math.abs(buffer[i]) < EDGE_THRESHOLD) { r1 = i; break; }
        }
        for (let i = 1; i < SIZE / 2; i++) {
            if (Math.abs(buffer[SIZE - i]) < EDGE_THRESHOLD) { r2 = SIZE - i; break; }
        }

        const slice = buffer.slice(r1, r2);
        const L = slice.length;
        const correlations = new Float32Array(L);
        for (let tau = 0; tau < L; tau++) {
            for (let i = 0; i < L - tau; i++) correlations[tau] += slice[i] * slice[i + tau];
        }

        // The first peak after the initial drop.
        let d = 0;
        while (d < L - 1 && correlations[d] > correlations[d + 1]) d++;
        let maxval = -1, maxpos = -1;
        for (let i = d; i < L; i++) {
            if (correlations[i] > maxval) { maxval = correlations[i]; maxpos = i; }
        }
        if (maxpos <= 0) return -1;

        let T0 = maxpos;
        if (maxpos < L - 1) {
            const y1 = correlations[maxpos - 1], y2 = correlations[maxpos], y3 = correlations[maxpos + 1];
            const a = (y1 + y3 - 2 * y2) / 2;
            const b = (y3 - y1) / 2;
            if (a !== 0) T0 = maxpos - b / (2 * a);
        }
        return sampleRate / T0;
    }

    /* Deviation of `freq` from `target` in cents (1/100 semitone; same size at
       every pitch, which is why the meter reads in them). */
    function centsOff(freq, target) {
        return 1200 * Math.log2(freq / target);
    }

    const api = { autoCorrelate, centsOff, SILENCE_RMS };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.PitchDetect = api;
})(typeof self !== 'undefined' ? self : this);

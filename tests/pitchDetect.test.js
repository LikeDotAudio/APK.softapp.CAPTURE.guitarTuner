// node --test tests/*.test.js -- synthetic sines at the six standard strings, against
// the detector this page loads: the shared /FrontEnd/shared/pitch-detect.js
// (WEB.Frontend-Assets SRC/FrontEnd/shared/, read from the monorepo checkout).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const SHARED = path.join(__dirname, '..', '..', '..', '..', 'WEB.Frontend-Assets', 'SRC', 'FrontEnd', 'shared', 'pitch-detect.js');
const { autoCorrelate, centsOff } = require(SHARED);

test('the page loads the shared detector and carries none of its own', () => {
    const page = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.ok(page.includes('<script src="/FrontEnd/shared/pitch-detect.js"></script>'));
    assert.ok(!/function autoCorrelate/.test(page));
    assert.ok(!fs.existsSync(path.join(__dirname, '..', 'pitchDetect.js')));
});

const STRINGS = { E2: 82.41, A2: 110.0, D3: 146.83, G3: 196.0, B3: 246.94, E4: 329.63 };
const N = 2048; // the page's AnalyserNode fftSize

function sine(freq, rate, amp = 0.5, phase = 0) {
    const b = new Float32Array(N);
    for (let i = 0; i < N; i++) b[i] = amp * Math.sin(2 * Math.PI * freq * i / rate + phase);
    return b;
}

for (const rate of [44100, 48000]) {
    for (const [note, f] of Object.entries(STRINGS)) {
        test(`${note} ${f} Hz at ${rate} Hz reads within 5 cents (the in-tune band)`, () => {
            const got = autoCorrelate(sine(f, rate), rate);
            assert.ok(got > 0, `no reading for ${note}`);
            assert.ok(Math.abs(centsOff(got, f)) < 5, `${note}: got ${got.toFixed(2)} Hz`);
        });
    }
}

test('a string 20 cents sharp reads sharp by about 20 cents', () => {
    const f = 110 * Math.pow(2, 20 / 1200);
    const c = centsOff(autoCorrelate(sine(f, 48000), 48000), 110);
    assert.ok(c > 15 && c < 25, `cents ${c}`);
});

test('silence gives no reading', () => {
    assert.strictEqual(autoCorrelate(new Float32Array(N), 48000), -1);
    assert.strictEqual(autoCorrelate(sine(110, 48000, 0.005), 48000), -1);
});

test('centsOff: an octave is 1200 cents, unison is 0', () => {
    assert.strictEqual(centsOff(220, 110), 1200);
    assert.strictEqual(centsOff(110, 110), 0);
});

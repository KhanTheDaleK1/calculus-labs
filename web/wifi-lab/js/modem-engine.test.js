/* eslint-env node */
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

// Read the wifi-app.js file
const code = fs.readFileSync('./web/wifi-lab/js/wifi-app.js', 'utf8');

// Mock globals needed by wifi-app.js
const sandbox = {
    window: {
        AudioContext: class {},
        webkitAudioContext: class {},
        onload: null,
        location: { protocol: 'https:', hostname: 'localhost' },
        addEventListener: () => {}
    },
    document: {
        getElementById: () => ({
            value: "",
            getContext: () => ({fillRect: () => {}, fillStyle: "", strokeStyle: "", beginPath: () => {}, moveTo: () => {}, lineTo: () => {}, stroke: () => {}}),
            clientWidth: 400,
            clientHeight: 150,
            dataset: {},
            style: {},
            children: [],
            firstChild: null,
            removeChild: () => {},
            scrollTop: 0,
            scrollHeight: 0,
            appendChild: () => {},
            innerText: ""
        }),
        createElement: () => ({style: {}})
    },
    navigator: {
        mediaDevices: {
            enumerateDevices: () => Promise.resolve([])
        }
    },
    console: console,
    Float32Array: Float32Array,
    Math: Math,
    Set: Set,
    Date: Date,
    URL: class {},
    Blob: class {},
    requestAnimationFrame: () => {},
    alert: () => {},
    Performance: class {},
    performance: { now: () => Date.now() },
    setTimeout: setTimeout,
    setInterval: setInterval
};

// Evaluate the code in the context of the sandbox
vm.createContext(sandbox);
try {
    vm.runInContext(code, sandbox);
} catch (e) {
    console.error('Error running script:', e);
}

console.log('Keys in sandbox:', Object.keys(sandbox));

// Now test ModemEngine (which is now in the sandbox)
console.log('Testing ModemEngine...');
const engine = new sandbox.ModemEngine(44100, 1200, 20);
assert.strictEqual(engine.sampleRate, 44100);
assert.strictEqual(engine.symbolPeriod, Math.floor(44100 / 20));

// Test generateAudioBuffer
const mockCtx = {
    createBuffer: () => ({
        getChannelData: () => new Float32Array(100)
    })
};
const { bits } = engine.generateAudioBuffer("HI", "BPSK", mockCtx);
assert.ok(bits.length > 0);
console.log('ModemEngine tests passed!');


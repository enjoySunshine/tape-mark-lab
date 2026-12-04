import * as ebml from '../src/ebml/index.js';

var tape = '1549a966872ad7b1831e84801654ae6b97ae8ad7810223e38383f42400ae89d7810156aa83b71b001f43b6758ae78128a38582000780091f43b6758ae78164a38582fffa80091f43b6758ae78150a38581000580091f43b67593e7811ea38e8200008201040102030405060708';

var clips = [
  { name: 'reel', block: 0, frame: 0 },
  { name: 'slip', block: 1, frame: 0 },
  { name: 'hush', block: 2, frame: 0 },
  { name: 'twin', block: 3, frame: 1 }
];

function show(spec) {
  if (typeof ebml.cueMs !== 'function') {
    console.log(spec.name + ' cue missing');
    return;
  }
  console.log(spec.name + ' ' + ebml.cueMs(Buffer.from(tape, 'hex'), spec.block, spec.frame));
}

clips.forEach(show);

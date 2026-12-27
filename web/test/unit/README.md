# `web/test/unit/`

Intentionally empty for now.

Add meaningful, deterministic unit tests here as `*.test.mjs` using Node's built-in `node:test` and `node:assert/strict` modules (targeting pure modules under `web/src/` such as `framePacer.js`, `housesConfig.js`, `liftPylonsConfig.js`, `skierAvoidance.js`, `skierPropulsion.js`, or `binaryAssets.js` decoders).

`web/test/run.py --unit` automatically discovers and executes `*.test.mjs` files in this folder when present.

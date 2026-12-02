# Source limiter review checkpoint — 27/11/2026

Read-only inspection of `tools/figma-read.cjs` after Source Handler signaled limiter READY. This review made no Figma calls and did not execute the helper.

Verified locally: a queue over eight is rejected; the worker is sequential; dispatch spacing is at least 7,500ms within one process; any returned `isError` halts the worker; quota errors persist a latch; the one authorized probe must use a previously blocked design-context node, wait at least 60 seconds by source-file timestamps, and cannot repeat once its result file exists. Historical bulk generator throws immediately and the bulk resume manifest has an empty calls array.

Initial finding reported to Core and Source Handler: `${batchId}-started.json` was an exclusive marker for the same batch ID only, while `lastStarted` initialized to zero in each process. Different batch IDs could therefore overlap, and a new batch could dispatch sooner than 7.5 seconds after the previous batch. Core's explicit single-batch orchestration kept the two-call planning run serialized during this checkpoint.

Maker correction was independently reread: a global `source/figma-read.lock` is opened exclusively with `wx` before dispatch; a second process cannot acquire it; release checks the owning PID and executes in `finally`; stale locks are not silently removed. Before each dispatch, timing uses the maximum of process memory, persistent `source/last-read-dispatch.json`, and the final dispatch-log timestamp. The timestamp is persisted before the call. Existing cap/sequential/error-halt guards remain.

Status: **PASS — static limiter review**, one maker correction, no live-call test performed. This is a source-collection safety checkpoint, not Button native/UI source verification. Planning summary limitations explicitly exclude vector paths and mixed-text segments; aggregate representative-Type counts must not replace the exact variant inventory.

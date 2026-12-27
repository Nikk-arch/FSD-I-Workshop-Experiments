# Experiment 1: Node.js Event-Driven Programming and Event Loop

**Aim:** Create custom `greet` and `exit` events, simulate click listeners and observe event-loop callbacks.

## Run
```bash
npm start
```

The two click listeners and custom events run synchronously. `process.nextTick()` runs before the event loop continues. When scheduled from the main module, `setTimeout(0)` and `setImmediate()` may appear in either order; do not claim that their relative order is guaranteed.

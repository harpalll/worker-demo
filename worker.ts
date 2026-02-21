import { parentPort } from "node:worker_threads";

if (!parentPort) throw new Error("Worker must have a parentPort");

let counter = 0;

setInterval(() => {
  counter++;
  parentPort?.postMessage({ counter, timestamp: new Date().toISOString() });
}, 1000);

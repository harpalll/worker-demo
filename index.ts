import express from "express";
import path from "node:path";
import { Worker } from "node:worker_threads";

const app = express();

const workerPath = path.resolve("./worker.ts");
const worker = new Worker(workerPath);

let lastWorkerMessage: any = null;

worker.on("message", (msg) => {
  console.log("message from worker: ", msg);
  lastWorkerMessage = msg;
});

app.get("/worker-status", (req, res) => {
  if (lastWorkerMessage) {
    res.json(lastWorkerMessage);
  } else {
    res.json({ message: "No Data from worker yet" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

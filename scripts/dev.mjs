import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const api = spawn(process.execPath, ["server.js"], {
  env: { ...process.env, PORT: "3001" },
  stdio: "inherit",
});
const frontend = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "dev",
    "-p",
    "3000",
    "-H",
    "127.0.0.1",
  ],
  {
    stdio: "inherit",
  },
);
const children = [api, frontend];
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) if (!child.killed) child.kill();
  process.exitCode = code;
}
for (const child of children) {
  child.on("error", (error) => {
    console.error(error);
    stop(1);
  });
  child.on("exit", (code) => stop(code ?? 0));
}
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));

// Optional Windows preview for this computer. This server is never part of
// next start, next dev or a deployment. It only accepts the bundled greeting.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { createInterface } from "node:readline";
import { join } from "node:path";
import next from "next";

if (process.platform !== "win32") throw new Error("Use npm start outside Windows.");

const hostname = "127.0.0.1";
const port = 3157;
const host = hostname + ":" + port;
const origin = "http://" + host;
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();
await app.prepare();

// Keep a single WAV in memory to avoid launching a process during the wave.
// No request data is passed to the shell or used to select a file.
const audio = spawn(join(process.env.SystemRoot, "System32/WindowsPowerShell/v1.0/powershell.exe"),
  ["-NoProfile", "-NonInteractive", "-Command", `
    $ErrorActionPreference = 'Stop'
    $sound = [System.Media.SoundPlayer]::new((Resolve-Path -LiteralPath 'public/audio/pip-hi.wav').Path)
    $sound.Load()
    [Console]::WriteLine('ready')
    while ($null -ne ($line = [Console]::ReadLine())) {
      if ($line -eq 'hi') { $sound.Play() }
      if ($line -eq 'stop') { $sound.Stop() }
    }
    $sound.Dispose()
  `], { windowsHide: true, stdio: ["pipe", "pipe", "inherit"] });
let ready = false;
createInterface({ input: audio.stdout }).on("line", line => {
  if (line === "ready") ready = true;
});
audio.on("exit", () => { ready = false; });
audio.on("error", error => console.warn("Windows preview audio unavailable.", error.message));

let lastHi = 0;
createServer((request, response) => {
  const { headers, method, url } = request;
  function finish(status) {
    response.writeHead(status, { "Cache-Control": "no-store" });
    response.end();
  }
  if (![host, "localhost:" + port].includes(headers.host) || request.socket.remoteAddress !== hostname) return finish(403);
  if (url === "/__preview/pip") {
    const pageOrigin = "http://" + headers.host;
    if (method !== "POST" || headers.origin !== pageOrigin || headers["sec-fetch-site"] !== "same-origin"
        || headers["sec-fetch-dest"] !== "empty" || headers.referer !== pageOrigin + "/") return finish(403);
    if (!ready) return finish(503);
    const action = headers["x-pip-preview"];
    if (action === "stop") {
      audio.stdin.write("stop\n");
    } else if (action === "hi") {
      if (Date.now() - lastHi < 600) return finish(429);
      lastHi = Date.now();
      audio.stdin.write("hi\n");
      console.log("Playing Pip’s local greeting after the intro.");
    } else return finish(400);
    return finish(204);
  }
  if (ready && method === "HEAD" && url === "/audio/pip-hi.wav") {
    response.setHeader("X-Pip-Preview", "windows");
  }
  return handle(request, response);
}).listen(port, hostname, () => console.log("Windows portfolio preview running at " + origin));

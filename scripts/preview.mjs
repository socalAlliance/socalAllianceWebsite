// Serves the finished site in out/ the way GitHub Pages does, at http://localhost:3141
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const root = join(import.meta.dirname, "..", "out");
const port = Number(process.env.PORT) || 3141;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

if (!existsSync(join(root, "index.html"))) {
  console.error('Nothing to show yet. Run "npm run build" first.');
  process.exit(1);
}

createServer((request, response) => {
  const path = normalize(
    decodeURIComponent(new URL(request.url, "http://localhost").pathname),
  );
  let file = join(root, path);
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/"))
      return response.writeHead(301, { Location: `${path}/` }).end();
    file = join(file, "index.html");
  }
  const found = file.startsWith(root) && existsSync(file);
  if (!found) file = join(root, "404.html");
  response.writeHead(found ? 200 : 404, {
    "Content-Type": types[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () =>
  console.log(`Preview ready at http://localhost:${port}`),
);

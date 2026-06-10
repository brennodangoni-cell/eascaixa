const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 4174);

const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".webmanifest", "application/manifest+json; charset=utf-8"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".gif", "image/gif"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".txt", "text/plain; charset=utf-8"]
]);

function resolveStaticPath(urlPathname) {
  const decoded = decodeURIComponent(urlPathname);
  const requested = decoded === "/" ? "/index.html" : decoded;
  const normalized = path.normalize(requested).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path.join(root, normalized);
  return fullPath.startsWith(root) ? fullPath : null;
}

function sendFile(response, filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const type = mimeTypes.get(extension) || "application/octet-stream";
  response.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": "no-store"
  });
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  if (requestUrl.pathname === "/__l5e/trackevents" || requestUrl.pathname === "/__l5e/replay") {
    response.writeHead(204);
    response.end();
    return;
  }

  if (requestUrl.pathname === "/__l5e/rrweb-record") {
    sendFile(response, path.join(root, "__l5e", "rrweb-record.js"));
    return;
  }

  const staticPath = resolveStaticPath(requestUrl.pathname);
  if (!staticPath) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.stat(staticPath, (error, stats) => {
    if (!error && stats.isFile()) {
      sendFile(response, staticPath);
      return;
    }

    const hasExtension = Boolean(path.extname(requestUrl.pathname));
    const fallbackPath = path.join(root, "index.html");
    if (!hasExtension && fs.existsSync(fallbackPath)) {
      sendFile(response, fallbackPath);
      return;
    }

    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`HairBrush clone running at http://127.0.0.1:${port}`);
});

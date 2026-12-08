// app.js - cPanel Node.js App (LiteSpeed/Passenger) startup file for the
// non-standalone Next.js build. See docs/DEPLOYMENT.md.
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const path = require("path");
const fs = require("fs");

const app = next({
  dev: false,
  dir: __dirname,
  conf: require(path.join(__dirname, ".next/required-server-files.json")).config,
});

const handle = app.getRequestHandler();
const PORT = process.env.PORT || 3001;
const PUBLIC_DIR = path.join(__dirname, "public");

const mimeTypes = {
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".css": "text/css",
  ".js": "application/javascript",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);

    // Serve /public files directly. Resolve and confine to PUBLIC_DIR so a
    // crafted path (../, encoded) can never read files outside it.
    let publicPath = null;
    try {
      publicPath = path.join(PUBLIC_DIR, decodeURIComponent(parsedUrl.pathname || "/"));
    } catch {
      publicPath = null;
    }
    if (
      publicPath &&
      publicPath.startsWith(PUBLIC_DIR + path.sep) &&
      fs.existsSync(publicPath) &&
      fs.statSync(publicPath).isFile()
    ) {
      const ext = path.extname(publicPath);
      res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
      fs.createReadStream(publicPath).pipe(res);
      return;
    }

    handle(req, res, parsedUrl);
  }).listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

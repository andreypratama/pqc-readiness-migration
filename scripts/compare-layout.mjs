import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { access } from "node:fs/promises";
import { chromium } from "playwright";

const APP_PORT = 4173;
const DRAFT_PORT = 4174;
const APP_URL = `http://127.0.0.1:${APP_PORT}/#/`;
const DRAFT_URL = `http://127.0.0.1:${DRAFT_PORT}/PQC_Central_Assessment_Prototype.html`;

const DIST_DIR = path.join(process.cwd(), "dist");
const DRAFT_DIR = path.join(
  process.cwd(),
  "draft-desain-awal",
  "PQC_Central_Prototype_with_Panduan"
);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

const COMPARISONS = [
  { name: "sidebar", selector: ".sidebar", tolerance: { x: 2, y: 2, width: 2, height: 2 } },
  { name: "topbar", selector: ".topbar", tolerance: { x: 2, y: 2, width: 2, height: 2 } },
  { name: "pageHead", selector: ".page-head", tolerance: { x: 2, y: 2, width: 2, height: 8 } },
  { name: "layout", selector: ".layout", tolerance: { x: 2, y: 2, width: 2, height: 40 } },
  { name: "metric", selector: ".metric", tolerance: { x: 2, y: 2, width: 2, height: 8 } },
  {
    name: "progressCard",
    selector: ".rightcol .side-card:nth-child(1)",
    tolerance: { x: 2, y: 2, width: 2, height: 16 }
  },
  {
    name: "areaProgressCard",
    selector: ".rightcol .side-card:nth-child(2)",
    tolerance: { x: 2, y: 2, width: 2, height: 24 }
  },
  {
    name: "statusCard",
    selector: ".rightcol .side-card:nth-child(3)",
    tolerance: { x: 2, y: 2, width: 2, height: 28 }
  },
  {
    name: "helpCard",
    selector: ".rightcol .side-card:nth-child(4)",
    tolerance: { x: 2, y: 2, width: 2, height: 28 }
  }
];

async function ensureBuildExists() {
  await access(path.join(DIST_DIR, "index.html"));
}

function getMimeType(filePath) {
  return MIME_TYPES[path.extname(filePath)] || "application/octet-stream";
}

function createStaticServer(rootDir, fallbackFile = null) {
  return http.createServer(async (req, res) => {
    try {
      const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = path.join(rootDir, reqPath === "/" ? "/index.html" : reqPath);
      try {
        const content = await readFile(filePath);
        res.writeHead(200, { "Content-Type": getMimeType(filePath) });
        res.end(content);
      } catch {
        if (!fallbackFile) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        filePath = path.join(rootDir, fallbackFile);
        const content = await readFile(filePath);
        res.writeHead(200, { "Content-Type": getMimeType(filePath) });
        res.end(content);
      }
    } catch (error) {
      res.writeHead(500);
      res.end(String(error));
    }
  });
}

function listen(server, port) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve());
  });
}

function close(server) {
  return new Promise((resolve) => server.close(() => resolve()));
}

async function readRect(page, selector) {
  const locator = page.locator(selector).first();
  await locator.waitFor({ state: "visible" });
  const box = await locator.boundingBox();
  if (!box) {
    throw new Error(`Selector has no bounding box: ${selector}`);
  }

  return {
    x: Math.round(box.x),
    y: Math.round(box.y),
    width: Math.round(box.width),
    height: Math.round(box.height)
  };
}

function compareRect(name, actual, expected, tolerance) {
  const diffs = {
    x: Math.abs(actual.x - expected.x),
    y: Math.abs(actual.y - expected.y),
    width: Math.abs(actual.width - expected.width),
    height: Math.abs(actual.height - expected.height)
  };

  const failed = Object.entries(diffs).filter(
    ([key, diff]) => diff > tolerance[key]
  );

  return {
    name,
    actual,
    expected,
    diffs,
    passed: failed.length === 0
  };
}

async function run() {
  await ensureBuildExists();

  const appServer = createStaticServer(DIST_DIR, "index.html");
  const draftServer = createStaticServer(DRAFT_DIR);

  await listen(appServer, APP_PORT);
  await listen(draftServer, DRAFT_PORT);

  try {
    const browser = await chromium.launch({ headless: true, channel: "chrome" });
    const appPage = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
    const draftPage = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

    await appPage.goto(APP_URL);
    await draftPage.goto(DRAFT_URL);

    const results = [];
    for (const item of COMPARISONS) {
      const actual = await readRect(appPage, item.selector);
      const expected = await readRect(draftPage, item.selector);
      results.push(compareRect(item.name, actual, expected, item.tolerance));
    }

    await browser.close();

    const failed = results.filter((result) => !result.passed);
    for (const result of results) {
      console.log(
        `${result.passed ? "PASS" : "FAIL"} ${result.name} actual=${JSON.stringify(result.actual)} expected=${JSON.stringify(result.expected)} diff=${JSON.stringify(result.diffs)}`
      );
    }

    if (failed.length > 0) {
      throw new Error(
        `Layout comparison failed for: ${failed.map((item) => item.name).join(", ")}`
      );
    }
  } finally {
    await close(appServer);
    await close(draftServer);
  }
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

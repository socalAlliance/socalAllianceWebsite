import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(root, "out");
const routeExpectations = [
  ["", "FOUNDED BY COMPETITORS FOR COMPETITORS", "OUR PARTNERS"],
  ["about/", "OUR MISSION", "OUR BRANCHES", "A CLOSE-KNIT COMMUNITY"],
  ["ourteam/", "OUR TEAM", "WHAT WE PROVIDE"],
  [
    "projects/",
    "VOLUNTEER NEWSLETTER",
    "COMPETING TEAMS",
    "VOLUNTEER RECORD",
    "EDUCATIONAL RESOURCES",
    "CALENDAR",
  ],
  ["support/", "WHY SUPPORT US?", "HOW TO SUPPORT US", "SUPPORT TIERS"],
];

test("all five pages export with shared navigation, footer, content, and a stylesheet", async () => {
  for (const [route, ...terms] of routeExpectations) {
    const markup = await readFile(path.join(out, route, "index.html"), "utf8");
    for (const text of terms)
      assert.ok(
        markup
          .replace(/<[^>]*>/g, "")
          .toUpperCase()
          .includes(text),
        `${route}: ${text}`,
      );
    assert.ok(markup.includes("<nav"));
    assert.ok(markup.includes("<footer"));
    assert.ok(markup.includes('rel="stylesheet"'));
    assert.ok(markup.includes('href="/projects/"'));
    const urls = [...markup.matchAll(/(?:src|href)="(\/images\/[^"]+)"/g)].map(
      (match) => match[1],
    );
    for (const url of new Set(urls)) await access(path.join(out, url.slice(1)));
  }
});

test("project updates and actual newsletter URL are included", async () => {
  const markup = await readFile(path.join(out, "projects/index.html"), "utf8");
  assert.ok(markup.includes("https://14578ca5.sibforms.com/serve/"));
  assert.ok(!markup.includes("NEWSLETTER_URL"));
  assert.ok(markup.includes("/images/bracket-1276.webp"));
  assert.ok(markup.includes("/images/robot-rings-480.webp"));
});

let child;
let origin;
let logs = "";
before(async () => {
  const portListener = createServer();
  await new Promise((resolve, reject) => {
    portListener.once("error", reject);
    portListener.listen(0, "127.0.0.1", resolve);
  });
  const port = portListener.address().port;
  await new Promise((resolve) => portListener.close(resolve));
  origin = `http://127.0.0.1:${port}`;
  // Fake Discord credentials are only used by the isolated fixture; no live
  // credential or external network request is needed for automated testing.
  child = spawn(
    process.execPath,
    ["--import", "./tests/mock-discord.mjs", "server.js"],
    {
      cwd: root,
      env: {
        ...process.env,
        PORT: String(port),
        DISCORD_BOT_TOKEN: "test-only",
        DISCORD_CHANNEL_ID: "12345",
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  child.stdout.on("data", (chunk) => {
    logs += chunk;
  });
  child.stderr.on("data", (chunk) => {
    logs += chunk;
  });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(origin)).ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Server did not start: ${logs}`);
});
after(() => {
  child?.kill();
});

test("Express serves the export and existing HTML URLs", async () => {
  for (const [route] of routeExpectations) {
    for (const suffix of ["", "index.html"]) {
      const response = await fetch(`${origin}/${route}${suffix}`);
      assert.equal(response.status, 200, `${route}${suffix}`);
      assert.match(response.headers.get("content-type"), /text\/html/);
    }
  }
});

test("Discord channel, mapped announcements, attachment mirroring, and CORS work", async () => {
  const channel = await fetch(`${origin}/api/channel`);
  assert.equal(channel.status, 200);
  assert.equal((await channel.json()).name, "test-channel");
  const response = await fetch(`${origin}/api/announcements`, {
    headers: { Origin: "https://beta.socalalliance.org" },
  });
  assert.equal(response.status, 200);
  assert.equal(
    response.headers.get("access-control-allow-origin"),
    "https://beta.socalalliance.org",
  );
  const [announcement] = await response.json();
  assert.equal(announcement.content, "Test message @user");
  assert.equal(announcement.media[0].type, "file");
  assert.equal(
    announcement.media[0].url,
    "/downloads/sca-test-fixture-test.txt",
  );
  assert.equal(
    await (await fetch(origin + announcement.media[0].url)).text(),
    "test attachment",
  );
});

test("server does not expose repository files or secrets", async () => {
  for (const pathname of [
    "/.env",
    "/.env.example",
    "/server.js",
    "/package.json",
    "/app/layout.tsx",
    "/gha_deploy_key",
    "/not-a-real-route",
  ]) {
    const response = await fetch(origin + pathname);
    assert.equal(response.status, 404, pathname);
  }
});

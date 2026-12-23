// Turns the originals in reference/images into sized WebP files in public/images
// and records their dimensions in lib/images.json. Run with: npm run images
import { mkdir, writeFile, copyFile } from "node:fs/promises";
import sharp from "sharp";

const from = "reference/images/";
const to = "public/images/";

// name on the site: [original file, options]
const photos = {
  bridge: ["Landing.png"],
  "team-gym": ["Banner.png"],
  "state-championship": ["Scateam.png"],
  "worlds-team": ["whysupport.png"],
  "robot-close": ["whatisvex.png"],
  flag: ["Flag.png"],
  spectators: ["spectators.png", { flop: true }], // the original was mirrored, so the banners read backwards
  teaching: ["teaching.png"],
  "robot-3324b": ["slide1.png"],
  "robot-lift": ["slide2.png"],
  "robot-rings": ["slide3.png"],
  scrimmage: ["scrimming.png", { opaque: true }], // the original was saved half transparent
  bracket: ["competing-teams.png"],
  "video-worlds": ["video-worlds.jpg"],
  "video-override": ["video-override.jpg"],
};
const marks = {
  logo: ["logo.png", 512],
  polymaker: ["Polymaker-Logo.png", 600],
  mcbride: ["McBride-Logo.png", 400],
  "spartan-design": ["Spartan-Design-Robotics-Logo.png", 400],
};

await mkdir(to, { recursive: true });
const manifest = {};

await Promise.all(
  Object.entries(photos).map(async ([name, [file, options = {}]]) => {
    const { width, height } = await sharp(from + file).metadata();
    const widths = [480, 800, 1200, 1800].filter((w) => w < width);
    widths.push(Math.min(width, 2560));
    await Promise.all(
      widths.map((w) => {
        let image = sharp(from + file).resize({ width: w });
        if (options.flop) image = image.flop();
        if (options.opaque) image = image.removeAlpha();
        return image.webp({ quality: 80 }).toFile(`${to}${name}-${w}.webp`);
      }),
    );
    manifest[name] = { width, height, widths };
  }),
);

await Promise.all(
  Object.entries(marks).map(async ([name, [file, width]]) => {
    const info = await sharp(from + file)
      .trim()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 90 })
      .toFile(`${to}${name}.webp`);
    manifest[name] = { width: info.width, height: info.height };
  }),
);

// tab icon, home-screen icon and the picture shown when a link is shared
const ground = "#0c090a";
await copyFile(from + "logo.png", "app/icon.png");
const mark = await sharp(from + "logo.png")
  .trim()
  .resize({ width: 132, height: 132, fit: "inside" })
  .toBuffer();
await sharp({
  create: { width: 180, height: 180, channels: 3, background: ground },
})
  .composite([{ input: mark }])
  .png()
  .toFile("app/apple-icon.png");
await sharp(from + "Landing.png")
  .resize({ width: 1200, height: 630, fit: "cover" })
  .jpeg({ quality: 84 })
  .toFile("app/opengraph-image.jpg");

const sorted = Object.fromEntries(
  Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
);
await writeFile("lib/images.json", JSON.stringify(sorted, null, 2) + "\n");
console.log(`${Object.keys(sorted).length} images ready in ${to}`);

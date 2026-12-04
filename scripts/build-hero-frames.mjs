// Turns hero-source/hero-desktop.mp4 into the image sequence used by the scroll hero.
//
// Usage:
//   FFMPEG=/path/to/ffmpeg node scripts/build-hero-frames.mjs
//
// Settings below are tuned for take 3 ("paper entering laptop screen", 1920x1080, 24fps).
// Output:
//   public/hero/<version>/d/0001.webp ...   desktop frames, 1440px wide, every 2nd source frame
//   public/hero/<version>/m/0001.webp ...   mobile frames, cropped around the laptop, every 3rd source frame
//   public/hero/<version>/poster*.jpg       first and last frames, used as the poster/LCP image
//   public/hero/manifest.json     frame counts read by the hero component
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const ffmpeg = process.env.FFMPEG || "ffmpeg";

// Last usable source frame. After ~6.6s the phone on the desk morphs, so stop before that.
const lastFrame = 158;
// The generated video has a few black rows at the top and bottom; trim them (1920x1068 left).
const trim = "crop=iw:ih-12:0:6";
// Mobile: the laptop sits on the left, so crop a near-square area around it instead of the centre.
const mobileCrop = "crop=1000:ih:40:0";
const mobileWidth = 640;

// Bump this for every new video, so browsers and the image CDN never show cached frames of an old take.
const version = "3";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "hero-source", "hero-desktop.mp4");
const base = path.join(root, "public", "hero");
const out = path.join(base, version);

function run(args) {
  execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
}

function frames(dir, step, filter, quality) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  run([
    "-i", src,
    "-an",
    "-vf", `select='lte(n\\,${lastFrame})*not(mod(n\\,${step}))',${filter}`,
    "-fps_mode", "vfr",
    "-c:v", "libwebp", "-quality", String(quality), "-compression_level", "6",
    path.join(dir, "%04d.webp"),
  ]);
  return readdirSync(dir).filter((f) => f.endsWith(".webp")).length;
}

function still(frame, filter, file) {
  run(["-i", src, "-vf", `select='eq(n\\,${frame})',${filter}`, "-frames:v", "1", "-q:v", "3", path.join(out, file)]);
}

// Remove older takes, keep only the current version.
for (const entry of readdirSync(base, { withFileTypes: true })) {
  if (entry.name !== version && entry.name !== "manifest.json") rmSync(path.join(base, entry.name), { recursive: true, force: true });
}
mkdirSync(out, { recursive: true });
const desktop = frames(path.join(out, "d"), 2, `${trim},scale=1440:-2`, 62);
const mobile = frames(path.join(out, "m"), 3, `${trim},${mobileCrop},scale=${mobileWidth}:-2`, 60);
still(0, trim, "poster.jpg");
still(lastFrame, trim, "poster-end.jpg");
still(0, `${trim},${mobileCrop},scale=${mobileWidth}:-2`, "poster-mobile.jpg");
still(lastFrame, `${trim},${mobileCrop},scale=${mobileWidth}:-2`, "poster-end-mobile.jpg");

writeFileSync(path.join(base, "manifest.json"), JSON.stringify({ version, desktop: { count: desktop }, mobile: { count: mobile } }, null, 2) + "\n");
console.log({ desktop, mobile });

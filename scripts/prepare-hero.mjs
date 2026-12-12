import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFile, mkdir, mkdtemp, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "resources", "videos", "hero.mp4");
const work = join(root, ".phase2-work");
const ffmpeg = process.env.DATTACHHATRA_FFMPEG || "ffmpeg";
const ffprobe = process.env.DATTACHHATRA_FFPROBE || "ffprobe";
const { values } = parseArgs({
  options: {
    fps: { type: "string", default: "15" },
    quality: { type: "string", default: "82" },
    evaluate: { type: "boolean" },
    "publish-from": { type: "string" },
  },
});
const selectedFps = Number(values.fps);
const quality = Number(values.quality);
if (![12, 15, 24].includes(selectedFps) || !Number.isInteger(quality) || quality < 1 || quality > 100) {
  throw new Error("Use --fps 12, 15 or 24 and an integer --quality from 1 to 100.");
}
if (values.evaluate && values["publish-from"]) {
  throw new Error("Choose --evaluate or --publish-from.");
}

const desktop = { key: "desktop", width: 1280, height: 720, crop: false };
const mobile = { key: "mobile", width: 640, height: 640, crop: true };
const prefix = "frame-";
const digits = 4;
const fileName = (index) => `${prefix}${String(index).padStart(digits, "0")}.webp`;
const mobilePosterSize = 720;

function run(binary, args) {
  const result = spawnSync(binary, args, { encoding: "utf8", windowsHide: true });
  if (result.error) throw new Error(`Could not start ${binary}`, { cause: result.error });
  if (result.status !== 0) throw new Error(`${binary}: ${result.stderr}`);
  return result.stdout;
}

function probeSource() {
  const result = JSON.parse(run(ffprobe, [
    "-v", "error", "-select_streams", "v:0", "-count_frames",
    "-show_entries", "stream=width,height,avg_frame_rate,nb_read_frames,duration",
    "-of", "json", source,
  ]));
  console.log("FFprobe source", result.streams[0]);
  return Number(result.streams[0].duration);
}

function encodeVideo(output, profile, fps, poster = false) {
  const filters = poster ? [] : [`fps=${fps}`];
  if (profile.crop) filters.push("crop=min(iw\\,ih):min(iw\\,ih):(iw-ow)/2:(ih-oh)/2");
  filters.push(`scale=${profile.width}:${profile.height}:flags=lanczos`);

  run(ffmpeg, [
    "-hide_banner", "-loglevel", "error", "-nostdin", "-i", source, "-an",
    "-vf", filters.join(","), "-c:v", "libwebp", "-quality", String(quality),
    "-compression_level", "5", ...(poster ? ["-frames:v", "1"] : ["-start_number", "0"]),
    output,
  ]);
}

async function describeSequence(directory, profile, fps) {
  const files = (await readdir(directory)).filter((name) => name.startsWith(prefix) && name.endsWith(".webp")).sort();
  const sizes = [];
  const hash = createHash("sha256");
  for (const [index, name] of files.entries()) {
    if (name !== fileName(index)) throw new Error(`Unexpected frame filename ${name}`);
    const bytes = await readFile(join(directory, name));
    sizes.push(bytes.byteLength);
    hash.update(bytes);
  }
  const expectedFrames = Math.round(sourceDuration * fps);
  if (sizes.length !== expectedFrames) {
    throw new Error(`Expected ${expectedFrames} frames at ${fps} fps, found ${sizes.length} in ${directory}.`);
  }
  const dimensions = run(ffprobe, [
    "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
    "-of", "csv=p=0", join(directory, files[0]),
  ]).trim();
  if (dimensions !== `${profile.width},${profile.height}`) throw new Error(`Unexpected frame dimensions ${dimensions}`);
  const sortedSizes = [...sizes].sort((a, b) => a - b);
  return {
    width: profile.width,
    height: profile.height,
    fps,
    frameCount: sizes.length,
    framePrefix: prefix,
    frameDigits: digits,
    quality,
    firstFrameBytes: sizes[0],
    medianFrameBytes: sortedSizes[Math.floor(sizes.length / 2)],
    largestFrameBytes: sortedSizes.at(-1),
    bytes: sizes.reduce((total, size) => total + size, 0),
    digest: hash.digest("hex").slice(0, 12),
  };
}

await mkdir(work, { recursive: true });
const staging = await mkdtemp(join(work, "encode-"));
const sourceDuration = probeSource();
const profiles = values.evaluate
  ? [12, 15, 24].map((fps) => ({ profile: desktop, fps })).concat({ profile: mobile, fps: 8 })
  : [{ profile: desktop, fps: selectedFps }];

for (const { profile, fps } of profiles) {
  const variant = `${profile.key}-${fps}fps-q${quality}`;
  const output = values["publish-from"] ? resolve(values["publish-from"]) : join(staging, variant);
  if (!values["publish-from"]) {
    await mkdir(output);
    encodeVideo(join(output, `${prefix}%0${digits}d.webp`), profile, fps);
  }
  const description = await describeSequence(output, profile, fps);
  console.log(JSON.stringify({ variant, directory: output, ...description }));
  if (values.evaluate) continue;

  const frameDirectory = `/frames/hero/${variant}-${description.digest}`;
  const posterDirectory = "/images/hero";
  const frameOutput = join(root, "public", frameDirectory);
  const posterOutput = join(root, "public", posterDirectory);
  await mkdir(frameOutput, { recursive: true });
  await mkdir(posterOutput, { recursive: true });
  for (let index = 0; index < description.frameCount; index++) {
    const name = fileName(index);
    await copyFile(join(output, name), join(frameOutput, name));
  }

  const desktopPoster = `dattachhatra-dusk-${description.digest}.webp`;
  await copyFile(join(output, fileName(0)), join(posterOutput, desktopPoster));
  const squarePoster = "dattachhatra-dusk-mobile.webp";
  const squareOutput = join(staging, squarePoster);
  encodeVideo(squareOutput, { width: mobilePosterSize, height: mobilePosterSize, crop: true }, fps, true);
  const mobilePosterBytes = (await stat(squareOutput)).size;
  await copyFile(squareOutput, join(posterOutput, squarePoster));

  const manifest = {
    desktop: { ...description, basePath: frameDirectory },
    poster: {
      src: `${posterDirectory}/${desktopPoster}`,
      width: desktop.width,
      height: desktop.height,
      bytes: description.firstFrameBytes,
    },
    mobilePoster: {
      src: `${posterDirectory}/${squarePoster}`,
      width: mobilePosterSize,
      height: mobilePosterSize,
      bytes: mobilePosterBytes,
    },
    totalBytes: description.bytes + description.firstFrameBytes + mobilePosterBytes,
  };
  await writeFile(join(root, "public", "frames", "hero", "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`Published ${manifest.totalBytes} bytes of hero media.`);
}

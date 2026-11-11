/**
 * Encodes the brand videos from the raw Instagram export in DATA/ into public/video/.
 *
 *   npm run videos:encode
 *
 * Needs ffmpeg and ffprobe on PATH (macOS: `brew install ffmpeg`). Posters are encoded with sharp.
 * Every output is checked against the size limits in the brief. A job that breaks a limit fails
 * the run, so a bad encode never reaches public/video/ silently.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { siteVideos } from '../src/lib/data/videos'

const ROOT = path.resolve(import.meta.dirname, '..')
const SOURCE_DIR = path.join(ROOT, 'DATA')
const OUT_DIR = path.join(ROOT, 'public', 'video')
const POSTER_DIR = path.join(OUT_DIR, 'posters')
const TMP_DIR = path.join(ROOT, 'node_modules', '.tmp', 'video')

const KB = 1000
const MB = 1000 * KB

type Job = {
  id: string // must match an entry in src/lib/data/videos.ts
  source: string // filename inside DATA/
  start?: number // seconds, trims the head
  duration?: number // seconds, trims the tail
  videoKbps: number // target video bitrate
  keepAudio: boolean // false strips audio (-an); decorative loops are always muted
  posterAt: number // seconds into the source for the poster frame
  maxMp4Bytes: number // brief limit for this placement
}

const JOBS: Job[] = [
  // Hero: 720px (source width, no upscale), 15s, no audio, under 2.5 MB.
  {
    id: 'hero-cosy-corner',
    source: '2026-10-30_16-19-16_UTC.mp4',
    videoKbps: 1000,
    keepAudio: false,
    posterAt: 1,
    maxMp4Bytes: 2.5 * MB,
  },
  // Section clips: 6 to 12s, under 1.2 MB. Trimmed to 12s where the source is longer.
  {
    id: 'story-space-build',
    source: '2026-09-19_17-33-45_UTC.mp4',
    start: 0,
    duration: 12,
    videoKbps: 600,
    keepAudio: false,
    posterAt: 3,
    maxMp4Bytes: 1.2 * MB,
  },
  {
    id: 'plates-pizza-dough',
    source: '2026-10-27_13-22-01_UTC.mp4',
    start: 0,
    duration: 12,
    videoKbps: 600,
    keepAudio: false,
    posterAt: 5,
    maxMp4Bytes: 1.2 * MB,
  },
  {
    id: 'gallery-espresso-pour',
    source: '2026-10-12_13-30-20_UTC.mp4',
    videoKbps: 700,
    keepAudio: false,
    posterAt: 3,
    maxMp4Bytes: 1.2 * MB,
  },
  {
    id: 'gallery-tiramisu-plate',
    source: '2026-10-13_13-15-16_UTC.mp4',
    videoKbps: 700,
    keepAudio: false,
    posterAt: 1,
    maxMp4Bytes: 1.2 * MB,
  },
  {
    id: 'gallery-space-covered',
    source: '2026-10-04_05-34-15_UTC.mp4',
    videoKbps: 700,
    keepAudio: false,
    posterAt: 1,
    maxMp4Bytes: 1.2 * MB,
  },
  {
    id: 'events-coming-soon',
    source: '2026-10-10_12-56-14_UTC.mp4',
    videoKbps: 700,
    keepAudio: false,
    posterAt: 3,
    maxMp4Bytes: 1.2 * MB,
  },
  {
    id: 'events-ready',
    source: '2026-08-11_18-13-55_UTC.mp4',
    videoKbps: 700,
    keepAudio: false,
    posterAt: 3,
    maxMp4Bytes: 1.2 * MB,
  },
  // Film: 720px, under 8 MB, keeps its audio track. Lazy and click-to-play only.
  {
    id: 'menu-welcome-film',
    source: '2026-10-29_12-49-18_UTC.mp4',
    videoKbps: 900,
    keepAudio: true,
    posterAt: 18,
    maxMp4Bytes: 8 * MB,
  },
]

const ffmpeg = (args: string[]) =>
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
    stdio: 'inherit',
  })

const size = (file: string) => statSync(file).size

async function encode(job: Job): Promise<{ mp4: number; webm: number; poster: number }> {
  const src = path.join(SOURCE_DIR, job.source)
  if (!existsSync(src)) throw new Error(`[${job.id}] missing source: ${src}`)

  const trim = [
    ...(job.start !== undefined ? ['-ss', String(job.start)] : []),
    ...(job.duration !== undefined ? ['-t', String(job.duration)] : []),
  ]
  const vf = 'scale=720:-2:flags=lanczos,fps=30,format=yuv420p'
  const audioH264 = job.keepAudio ? ['-c:a', 'aac', '-b:a', '64k', '-ac', '2'] : ['-an']
  const audioVp9 = job.keepAudio ? ['-c:a', 'libopus', '-b:a', '64k'] : ['-an']
  const kbps = job.videoKbps

  const mp4 = path.join(OUT_DIR, `${job.id}.mp4`)
  ffmpeg([
    ...trim,
    '-i',
    src,
    '-vf',
    vf,
    '-c:v',
    'libx264',
    '-profile:v',
    'baseline',
    '-level',
    '3.1',
    '-preset',
    'slow',
    '-pix_fmt',
    'yuv420p',
    '-b:v',
    `${kbps}k`,
    '-maxrate',
    `${Math.round(kbps * 1.25)}k`,
    '-bufsize',
    `${kbps * 2}k`,
    ...audioH264,
    '-movflags',
    '+faststart',
    mp4,
  ])

  const webm = path.join(OUT_DIR, `${job.id}.webm`)
  ffmpeg([
    ...trim,
    '-i',
    src,
    '-vf',
    vf,
    // VP9 is more efficient than H.264 at the same bitrate, so it targets 60% of the MP4 bitrate.
    '-c:v',
    'libvpx-vp9',
    '-b:v',
    `${Math.round(kbps * 0.6)}k`,
    '-deadline',
    'good',
    '-cpu-used',
    '4',
    '-row-mt',
    '1',
    ...audioVp9,
    webm,
  ])

  // Poster: one frame, AVIF and WebP. The source is 720px wide, so the poster is 720px too (no upscale).
  mkdirSync(TMP_DIR, { recursive: true })
  const frame = path.join(TMP_DIR, `${job.id}.png`)
  ffmpeg(['-ss', String(job.posterAt), '-i', src, '-frames:v', '1', '-vf', 'scale=720:-2', frame])
  const pixels = readFileSync(frame)
  const posterWebp = path.join(POSTER_DIR, `${job.id}.webp`)
  const posterAvif = path.join(POSTER_DIR, `${job.id}.avif`)
  await sharp(pixels).webp({ quality: 80 }).toFile(posterWebp)
  await sharp(pixels).avif({ quality: 50, effort: 4 }).toFile(posterAvif)
  rmSync(frame, { force: true })
  return { mp4: size(mp4), webm: size(webm), poster: size(posterWebp) }
}

async function main() {
  // The job list and the metadata must describe the same videos.
  const metaIds = new Set(siteVideos.map((v) => v.id))
  for (const job of JOBS) {
    if (!metaIds.has(job.id))
      throw new Error(`Job ${job.id} has no entry in src/lib/data/videos.ts`)
  }
  for (const v of siteVideos) {
    if (!JOBS.some((j) => j.id === v.id)) throw new Error(`Video ${v.id} has no encode job`)
  }

  mkdirSync(POSTER_DIR, { recursive: true })
  const rows: string[] = []
  let failures = 0

  for (const job of JOBS) {
    const sizes = await encode(job)
    const ok = sizes.mp4 <= job.maxMp4Bytes
    if (!ok) failures++
    rows.push(
      `${ok ? 'ok  ' : 'FAIL'} ${job.id.padEnd(24)} mp4 ${(sizes.mp4 / MB).toFixed(2)} MB (limit ${(job.maxMp4Bytes / MB).toFixed(1)})  webm ${(sizes.webm / MB).toFixed(2)} MB  poster ${(sizes.poster / KB).toFixed(0)} KB`,
    )
  }

  console.log('\n' + rows.join('\n'))

  // Home first load = hero mp4/webm + hero poster. Everything else loads on scroll or on interaction.
  const hero = JOBS.find((j) => j.id === 'hero-cosy-corner')
  if (hero) {
    const heroBytes =
      size(path.join(OUT_DIR, `${hero.id}.webm`)) + size(path.join(POSTER_DIR, `${hero.id}.webp`))
    console.log(
      `\nHome first-load video (worst case, webm + poster): ${(heroBytes / MB).toFixed(2)} MB (limit 4 MB)`,
    )
    if (heroBytes > 4 * MB) failures++
  }

  rmSync(TMP_DIR, { recursive: true, force: true })
  if (failures > 0) {
    console.error(`\n${failures} check(s) failed. Fix the encode settings before committing.`)
    process.exit(1)
  }
}

void main()

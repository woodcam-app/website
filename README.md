# woodCAM website

The public site of woodCAM: the presentation page, the feature clips, and the user guide in
English and French. Built with [Hugo](https://gohugo.io) and published on GitHub Pages by
[.github/workflows/pages.yml](.github/workflows/pages.yml) on every push to `main`.

```bash
hugo server            # http://localhost:1313/woodCAM-website/
hugo --minify          # the site in public/
```

## Where things come from

| Part | Source | Refreshed by |
|---|---|---|
| Home page copy | `data/home/en.yaml`, `data/home/fr.yaml` | editing them |
| Interface words (nav, footer) | `i18n/en.toml`, `i18n/fr.toml` | editing them |
| User guide (`/docs`) | the app's `docs/user/` | `node tools/sync-docs.mjs` |
| Feature clips (`static/video/<lang>/`) | the app's interface, filmed | `node --experimental-websocket tools/record-videos.mjs` |
| Brand marks (`static/img/`) | the app's `assets/brand/` | copying them |

**The guide is not edited here.** It is written once in the application's repository, where
the app builds it in for F1, and copied over: edit it there and run the sync. Both tools
look for the app's repository at `../woodCAM` (or take its path: `sync-docs.mjs <path>`,
`WOODCAM_APP=<path> record-videos.mjs`).

### The clips

`record-videos.mjs` borrows the app's end-to-end rig (`ui/e2e`): its interface runs in a
headless Chrome against the core's recorded replies, a scripted session is filmed with the
DevTools screencast, and ffmpeg makes an MP4 and a poster per clip and language. It needs
`pnpm install` once in the app's `ui/`, the Chrome Playwright caches, and ffmpeg with
libx264. `--only=sketch,cnc` and `--lang=en` narrow a run.

The recorded replies limit what can be filmed convincingly: a groove is previewed with the
recording's values, nothing new is added to the tree, and the drilling guide has no
recording at all. A screen recording of the real app can replace any clip: drop
`<name>.mp4` and `<name>.jpg` (1280 × 800 or 16:10) into `static/video/<lang>/`.

## Checks before pushing

```bash
hugo --minify && python3 tools/check-links.py   # every internal link and anchor resolves
```

## Not here yet

Pricing, licensing and download links wait for the business plan.

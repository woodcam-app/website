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
| Feature clips (`static/video/en/`) | the app's interface, filmed | `node --experimental-websocket tools/record-videos.mjs` |
| Brand marks (`static/img/`) | the app's `assets/brand/` | copying them |

**The guide is not edited here.** It is written once in the application's repository, where
the app builds it in for F1, and copied over: edit it there and run the sync. Both tools
look for the app's repository at `../woodCAM` (or take its path: `sync-docs.mjs <path>`,
`WOODCAM_APP=<path> record-videos.mjs`).

### The clips

`record-videos.mjs` borrows the app's end-to-end rig (`ui/e2e`): its interface runs in a
headless Chrome against the core's recorded replies, a scripted session is filmed with the
DevTools screencast, and ffmpeg makes an MP4 and a poster per clip. The interface is filmed in English, and the
French pages play the same clips. It needs
`pnpm install` once in the app's `ui/`, the Chrome Playwright caches, and ffmpeg with
libx264. `--only=sketch,cnc` and `--lang=en` narrow a run; `WOODCAM_E2E_PORT=<port>` moves
its Vite server (and the browser's debugging port, 4100 above it) off a sweep running on
the default 5233.

A clip is played at about half its width on the page, so a feature filmed at window scale
is too small to see. The window is filmed at twice its pixels and each scene moves a
camera (`ctl.look(rect)`) onto what it shows, eased in and out; ffmpeg's zoompan renders
it. Scenes are paced for a reader: the pointer moves at a hand's speed, timed on the clock
rather than in steps, and each result is held for two to three seconds. Each clip should
stay under 3 MB; the run prints its length.

The recorded replies limit what can be filmed convincingly: a groove is previewed with the
recording's values (across the board's end), nothing new is added to the tree, the new
sketch's lines are given back in the order they were drawn, and the drilling guide has no
recording at all. A screen recording of the real app can replace any clip: drop
`<name>.mp4` and `<name>.jpg` (1280 × 800 or 16:10) into `static/video/en/`.

## Notify me

The header's **Notify me** button, the Coming soon section and the footer take a reader's
email address for woodCAM news. Pages keeps no data, so the form posts to a mailing-list
service named in `hugo.toml` (`[params.notify] endpoint`; Buttondown, Formspree or any
list with a plain form URL). Until it is set, `hugo server` shows the form (a sign-up there
sends nothing) and a build leaves it off with a warning.

## Checks before pushing

```bash
hugo --minify && python3 tools/check-links.py   # every internal link and anchor resolves
```

## Not here yet

Pricing, licensing and download links wait for the business plan.

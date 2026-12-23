# Moses Osuolale Abiola

Personal portfolio for Moses Osuolale Abiola — digital marketing specialist, live stream producer, and video editor. The site is plain static HTML, CSS, and JavaScript at the repository root so GitHub Pages can serve it with no build step.

Live URL, once GitHub Pages is enabled for this repository: [https://mosesosuolale.github.io](https://mosesosuolale.github.io)

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | All page content |
| `dreamer-fc-404.html` | 404 page linked from the Dreamer FC organisation card |
| `styles.css` | Editorial layout and type (Fraunces + Inter) |
| `script.js` | Theme toggle, mobile menu, About story expand, experience filters, proof lightbox, weekly series hydration, One-on-One booking modal |
| `scripts/google-apps-script/Code.gs` | Free Google Apps Script webhook that logs leads, creates a Meet invite, and emails Moses |
| `scripts/google-apps-script/SETUP.md` | Five-step setup for the Sheet, Calendar service, and Web App URL |
| `assets/Moses-Osuolale-Abiola-CV.pdf` | CV file the download button serves |
| `assets/favicon.svg` | Vector browser icon |
| `assets/favicon-32x32.png` | 32px PNG icon |
| `assets/favicon-16x16.png` | 16px PNG icon |
| `assets/apple-touch-icon.png` | Home-screen icon |
| `assets/images/` | Web-sized portraits and campaign screenshots |
| `assets/results/` | Blurred Meta Ads and Shopify performance screenshots |
| `assets/series/` | Latest Tip Tuesday and Follow-Up Friday thumbnails plus `latest-series.json` |
| `assets/logos/` | Local official tool logos used in the Tools section |
| `.nojekyll` | Tells GitHub Pages to skip Jekyll and publish the files as they are |

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Use a local server rather than opening the file directly, so the PDF link behaves the way it will on GitHub Pages.

## GitHub Pages

1. Push to the `main` branch of `mosesosuolale/mosesosuolale.github.io`.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to `main` and the folder to `/ (root)`, then save.

`.nojekyll` is already in the root. Pages will publish `index.html` as the homepage. There is no install step and no build command.

## Edit the copy

Change the text in `index.html`. The experience list is normal HTML, not a database. Each role is an `<article class="role">` with a `data-category`:

- `broadcast` — Broadcast & Media
- `marketing` — Marketing & Social
- `crm` — CRM & Ops

Keep dates, employers, and results aligned with the CV. Do not add metrics, testimonials, client logos, or tool names that are not already documented.

## Replace the CV

1. Export the new PDF.
2. Replace `assets/Moses-Osuolale-Abiola-CV.pdf` (keep this file name, or update every `href` if you change it).
3. Leave the download filename as `Moses Osuolale Abiola-CV.pdf`:

```html
<a href="assets/Moses-Osuolale-Abiola-CV.pdf" download="Moses Osuolale Abiola-CV.pdf">Download CV</a>
```

That button appears in the header, the hero, the contact section, and the footer.

## Portraits and proof screenshots

Web-sized files live in `assets/images/`. The hero uses a transparent cutout of the grey-suit portrait (`moses-suit-cutout.webp`, with a smaller sibling). The original studio file remains at `moses-suit.webp`. Contact is text and links only. The four dashboard files are the campaign proof gallery. Clicking a card opens `#lightbox`. Blurred Meta Ads and Shopify snapshots live in `assets/results/` and open in the same lightbox.

## Weekly LinkedIn series

`#series` shows the latest Tip Tuesday and Follow-Up Friday issues. The cards are written in `index.html` as a fallback, then `script.js` hydrates them from `assets/series/latest-series.json`. To publish a new issue, replace the matching thumbnail in `assets/series/` and update `latest-series.json` with the new title, summary, date, LinkedIn URL, and thumbnail path. The HTML can stay unchanged.

To replace a photo, export a WebP (portraits around 1400px wide, screenshots near their original width at quality 90) and keep the same file name, or update the `src` in `index.html`.

## YouTube videos

The Work section frames three campaigns as Goal → What I Did → Result, then shows the Smartlead.ai funnel as proportional bars. `#ministry-media` lists verified Facebook posts, reels, and live broadcasts for Ancient Floodgate Global Ministry, Household of Faith Global Outreach, and Christian Ladies Conference. `#videos` already embeds five real videos with `youtube-nocookie.com` and a “Watch on YouTube” link under each player:

- `OuOtC62bcLc` and `NTJk4e_bXwg` — part of the live streaming production team
- `Yt8L9ITHjL4` — edited select podcast episodes
- `K4MVndspKZo` and `Vo4pC07ivkA` — volunteered on production

To add another real video, duplicate an `<article class="video-card">` inside `.video-grid`. Replace the video ID in both the iframe `src` and the fallback link, and write a title that matches what Moses actually did on that video. Do not use a sample or someone else's video ID.

```html
<article class="video-card">
  <div class="video-embed">
    <iframe
      src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
      title="Describe the real video"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen></iframe>
  </div>
  <h3>Title</h3>
  <p>One honest sentence about the role on this video.</p>
  <a href="https://www.youtube.com/watch?v=VIDEO_ID">Watch on YouTube</a>
</article>
```

## One-on-One booking

The closing banner **Book a One-on-One** button, the Services **Discuss a Role or Project** button, and the once-per-visitor slide-up card all open the same booking dialog. Contact phone, WhatsApp, email, and LinkedIn links stay in the Contact section.

Until `ONE_ON_ONE_WEBHOOK_URL` in `script.js` contains a deployed Apps Script URL, a valid submission shows a handoff with **Send via Email** and **Message on WhatsApp**. After the URL is pasted, the form posts to Google, the Sheet stores the lead, and Calendar sends a Google Meet invite. Follow `scripts/google-apps-script/SETUP.md`.

## Theme

The first visit opens on cream. Display type is Fraunces; navigation and body copy are Inter. The header control switches to Dark Chocolate and stores the choice in `localStorage` under the key `theme` (`light` or `dark`). The portrait sits on the right of the hero, over muted sage arches.

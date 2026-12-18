# Moses Osuolale Abiola

Personal portfolio for Moses Osuolale Abiola — live stream producer, video editor, and digital marketing specialist. The site is plain static HTML, CSS, and JavaScript at the repository root so GitHub Pages can serve it with no build step.

Live URL, once GitHub Pages is enabled for this repository: [https://mosesosuolale.github.io](https://mosesosuolale.github.io)

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | All page content |
| `styles.css` | Layout, type, and light/dark theme |
| `script.js` | Theme toggle, mobile menu, experience filters |
| `assets/Moses-Osuolale-Abiola-CV.pdf` | CV file the download button serves |
| `assets/favicon.svg` | Vector browser icon |
| `assets/favicon-32x32.png` | PNG fallback icon |
| `assets/apple-touch-icon.png` | Home-screen icon |
| `assets/images/` | Web-sized portraits and campaign screenshots |
| `.nojekyll` | Tells GitHub Pages to skip Jekyll and publish the files as they are |

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Use a local server rather than opening the file directly, so the PDF link and theme storage behave the way they will on GitHub Pages.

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

That button appears in the header (desktop), the hero, the contact section, and the footer.

## Portraits and proof screenshots

Web-sized files live in `assets/images/`. The hero uses a transparent cutout of the grey-suit portrait (`moses-suit-cutout.webp`, with a 900px-wide sibling). The original studio file remains at `moses-suit.webp`. Contact uses `moses-dark-suit-blend.webp`, with the outer edges matched to the espresso background so the portrait does not sit in a hard frame. The original black-and-white file remains at `moses-dark-suit.webp`. The four dashboard files are the campaign proof gallery. Clicking a card opens `#lightbox`.

To replace a photo, export a WebP (portraits around 1400px wide, screenshots near their original width at quality 90) and keep the same file name, or update the `src` in `index.html`.

## YouTube videos

`#videos` already embeds three real videos with `youtube-nocookie.com` and a “Watch on YouTube” link under each player:

- `OuOtC62bcLc` and `NTJk4e_bXwg` — part of the live streaming production team
- `Yt8L9ITHjL4` — edited select podcast episodes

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

## Theme

The first visit uses dark mode. The header control switches between dark and light and stores the choice in `localStorage` under the key `theme` (`dark` or `light`). A stored `light` value is the only case that opens in light mode.

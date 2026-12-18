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
| `assets/favicon.svg` | Browser icon |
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
- `leadership` — shown only when the filter is All

Keep dates, employers, and results aligned with the CV. Do not add metrics, testimonials, client logos, or tool names that are not already documented.

## Replace the CV

1. Export the new PDF.
2. Replace `assets/Moses-Osuolale-Abiola-CV.pdf` (keep this file name, or update every `href` if you change it).
3. Leave the download filename as `Moses Osuolale Abiola-CV.pdf`:

```html
<a href="assets/Moses-Osuolale-Abiola-CV.pdf" download="Moses Osuolale Abiola-CV.pdf">Download CV</a>
```

That button appears in the header (desktop), the hero, the contact section, and the footer.

## Add a YouTube or showreel link later

The page does not ship with a video block, because there is no showreel URL yet. Add one only when the video is real. Do not use a sample, placeholder, or someone else's video ID.

### Embedded video

Paste this section in `index.html` just before the contact section. Replace `VIDEO_ID` and the title with the real video. The `.video-embed` styles are already in `styles.css`.

```html
<section id="showreel" class="section" aria-labelledby="showreel-title">
  <div class="wrap">
    <div class="section-head">
      <p class="section-index">06</p>
      <h2 id="showreel-title">Showreel</h2>
    </div>
    <p class="section-intro">One sentence on what this video actually shows.</p>
    <div class="video-embed">
      <iframe
        src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
        title="Describe the real video"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen></iframe>
    </div>
  </div>
</section>
```

Optional nav link, inside `#site-nav`:

```html
<a href="#showreel">Showreel</a>
```

To add another video, duplicate the `<div class="video-embed">` block with its own `title`.

### Link only, no embed

If you would rather send people to YouTube than embed the player:

```html
<p class="section-intro">
  <a href="https://www.youtube.com/watch?v=VIDEO_ID">Watch the showreel</a>
</p>
```

Use the real URL. A link is enough until you want the player on the page.

## Theme

The first visit uses the light theme. The header control switches to dark mode and stores the choice in `localStorage` under the key `theme`.

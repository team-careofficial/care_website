# Team C.A.R.E — Website

Official website of **Team C.A.R.E** (Controlled Assistive Responsive Equipment), a student research team from Dhaka, Bangladesh.

A static site in plain HTML, CSS and JavaScript. No build step, so Vercel serves it as it is.

## Update content

All text lives in **`js/data.js`**: stats, projects, awards, roadmap, news, team and contact details. Edit that file and push. Vercel redeploys on its own.

- **Team photos:** put the image in `assets/team/` and set `photo: "assets/team/name.jpg"` for that member.
- **Wheelchair video:** add the file as `videos/care-video.mp4`. Until it exists, the video card shows a "Watch on YouTube" button.
- **Awards:** add an object to `awards`. Set `featured: true` on the one that gets the large card.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page structure |
| `css/style.css` | All styling |
| `js/data.js` | Site content |
| `js/main.js` | Rendering, animations, map, form |
| `js/maps.js` | Map shapes (generated from Natural Earth) |
| `assets/` | Logo, wheelchair mark |
| `fonts/` | Self-hosted Montserrat, Source Serif 4, Chakra Petch (OFL) |

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

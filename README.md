# SoCal Alliance Robotics website

Five pages (Home, About us, Our team, Projects, Support us) built with Next.js and exported as plain files, so it can be hosted the same way as the current site.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm ci
npm run dev
```

Then open http://localhost:3000. Changes appear as you save.

## AWS production

Keep the server .env and downloads directory. Run npm ci, npm run build, then npm test. The existing service runs npm start from the repository root and serves out and the Discord API. Restart the service after server changes. Local development runs the API on port 3001.

## Static export

```bash
npm run build
```

The finished site is in `out/`. Upload the contents of that folder to the host (GitHub Pages, Cloudflare Pages, Netlify or any web server). To look at the finished version first, run `npm run preview` and open http://localhost:3141.

On GitHub Pages:

- Keep the `CNAME` file from the current site. It holds the domain.
- Include the hidden, empty `.nojekyll` file from `out/`. Without it the pages lose their styling. In Finder, press Cmd+Shift+. to see hidden files.

## Change things

| What                                            | Where                                                                                            |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Links, email, partners, menu                    | `lib/site.ts`                                                                                    |
| Words on a page                                 | `app/<page>/page.tsx` and the matching folder in `components/`                                   |
| Colors, spacing, the five text sizes, buttons   | `app/globals.css`                                                                                |
| Opening animation, page changes, scroll effects | `app/motion.css` (how it looks) and `components/Motion.tsx` (when it runs)                       |
| Photos                                          | put the original in `reference/images`, add a line to `scripts/images.mjs`, run `npm run images` |

## Motion

The opening animation plays once per browser tab. To see it again, open the site in a new tab. Visitors whose device asks for reduced motion get the site without it, and without the page changes and scroll effects.

To make something appear as it scrolls into view, give it `data-reveal="rise"` (text and titles), or use `components/Frame.tsx` (photos). `data-reveal="swipe"` is the gradient swipe, for page titles and the titles set into photos. To set text into the corner of a photo, copy a `<section className="overlap">` from `app/page.tsx`.

## Newsletter and calendar

Both load live in the visitor’s browser:

- **Newsletter** comes from `https://socalalliance.org/api/announcements`. Apart from `socalalliance.org` itself, that address only answers `beta.socalalliance.org`. To use the site on another domain, allow that domain in the API’s CORS settings.
- **Calendar** comes from the season schedule in Google Sheets. It expects the current layout: “Week 1” in row 14, then two rows for each week (dates, then events). If rows are added or removed there, the site keeps showing its saved copy. For a new season, update the sheet address and first row in `lib/schedule.ts` and `scripts/sync-content.mjs`, then run `npm run sync`.

The sheet’s colors aren’t in its data, so the calendar tells entries apart by wording (the word lists are in `lib/schedule.ts`). Lines without a number, such as “Christmas Day”, are holidays and season dates. Numbered lines, such as “1. CBU Competition”, are competitions, scrimmages, volunteer events or meetings. Any other numbered line counts as a team to-do, which visitors see only after ticking “Show team to-dos”.

If either one can’t be reached, the site shows the copy saved in `data/`. Refresh those copies before you publish:

```bash
npm run sync
```

## Fonts

Anybody and Instrument Sans, both free under the SIL Open Font License (`app/fonts/OFL.txt`).

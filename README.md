# Vetz

A React rebuild of the free Framer template [Vetz](https://www.framer.com/marketplace/templates/vetz/) by Reovan. It has a home page, a booking page, six service pages and a "page not found" page.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5214. `npm run build` puts the finished site in `dist`. The web host must send every address to `index.html`, or the inner pages will not open directly.

## Change the content

- `src/data/site.js`: contact details, menu, values, team, reviews, questions, video
- `src/data/services.json`: the six services
- `public/images`: the photos
- `src/styles.css`: colours, text sizes and layout

## Before it goes live

- **Booking form:** it sends nothing until `formEndpoint` in `src/data/site.js` is set to a form service address. Until then it tells visitors that nothing was sent.
- **Sample content:** the clinic, doctors, reviews, phone number and email are made up. The template gives an Austin address in the footer and a Brooklyn address on the booking page.
- **Video:** the template's sample video is about building sites with Framer, not about pets.
- **Social links:** they need the clinic's own pages.

## Licence

The template is listed as free. Framer's [community terms](https://www.framer.com/legal/community-terms) cover using it for your own or client projects, but not selling or sharing it as a template. They do not say whether it may be used outside Framer, so check with the creator before a commercial launch.

## Differences from the original

- The "Use This Template" and "Made in Framer" badges are left out.
- The footer "Book" link opens the booking page. In the original it goes nowhere.
- The email link uses the address shown on the page. In the original it goes to a test address.
- The introduction on the booking page wraps on phones and small tablets. In the original it is cut off.
- A missing space in "calm, comfortable" is fixed.
- Service pages have their own browser titles, and the browser icon is new.
# vetz

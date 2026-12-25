# Artist website

A static site: Work (a list of collections, each with its own page), About, Shop and Contact.

## Updating content
Edit **content.js**. You don't need to change any other file.
- `SITE`: name, `headerSketch` (small sketch beside the name in the header; leave `""` to hide), tagline, location (leave `""` to hide on Contact), email, Instagram handle, `shopNote`, bio, statement, `portrait` (About page) and `contactImage` (Contact page; leave `""` to hide).
- `COLLECTIONS`: one entry per collection: an `id` (short, no spaces), title, years, description and an optional cover image. They appear on the home page in this order. To add a collection, copy an entry and change it.
- `ARTWORKS`: one line per piece. Set `collection:` to the id of the collection it belongs to. Set `price: null` for "Price on request". `status` is `available`, `sold` or `commission`.
- Put images in `images/` (JPG or WebP, about 1600–2000px on the long side) and point `image:` at them.

## Adding new work
1. Save the image in `images/`, named after its collection (for example `collage-17.jpg`). Aim for about 2000px on the long side; very large camera files slow the site down.
2. In `content.js`, copy an existing line in `ARTWORKS` and change the title, `collection`, `image` and anything else you know.
3. The order in `ARTWORKS` is the order on the site. Put new work at the top of its collection to show it first.
4. For a new series, add an entry to `COLLECTIONS`. It gets its own page and a card on the home page automatically.

## Selling originals
Every piece is set to `status: "available"` with `price: null`, so it appears in the Shop as "Price on request" with an Inquire button that opens the contact form with that piece filled in. Change `status` to `"sold"` once a piece sells. To show a price, put a number in `price` (for example `price: 450`).

## Previewing
Open `index.html` in a browser.

## Publishing (free)
- **Netlify:** drag this folder onto app.netlify.com/drop.
- **GitHub Pages:** push the folder to a repo, then turn on Pages in the repo settings.

## Contact form
By default the form opens the visitor's email app with the message filled in. To get messages straight to your inbox instead, create a free form at formspree.io and add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` tag in contact.html.

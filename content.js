/* ============================================================
   EDIT THIS FILE to update the site. No other code changes needed.

   Anything in [square brackets] is a placeholder that still needs
   real information from the artist.

   COLLECTIONS
   - Each collection gets its own page and a card on the home page.
   - id: a short code with no spaces (used in links and to tag artworks).
   - cover: optional; if left out, the first artwork in the collection is used.
   - Collections appear in the order listed here.

   ARTWORKS
   - collection: the id of the collection the piece belongs to.
   - Images go in the /images folder (JPG or WebP, ~2000px on the long side).
   - year, size: optional; leave as null if unknown.
   - price: leave as null to show "Price on request".
   - status: "available" or "sold" puts the piece in the Shop.
             "commission" = shown, but marked not for sale.
             null = shown in the gallery only, no sale info.
   ============================================================ */

const SITE = {
  artistName: "S. Julian Studio",            // [confirm how he wants his name shown]
  tagline: "Collage, drawing & photography",
  location: "[City, State]",
  email: "hello@example.com",                // [his contact email]
  instagram: "sjulianstudio",                // without the @
  shopNote: "[Shipping, framing and print details go here.]",
  bio: [
    "[A short bio: a few sentences about who he is, where he's based, and how he works.]",
    "[Optional second paragraph: exhibitions, publications, collaborations.]",
  ],
  statement: "", // [optional: a one- or two-sentence artist statement, shown as a quote]
  portrait: "images/portrait.svg",          // [a photo of him, or his studio]
  // Home page slideshow. Leave empty to use each collection's cover.
  // position = which part of the image to show when it's cropped wide ("center", "top", "50% 30%"...)
  featured: [
    { image: "images/collage-04.webp", collection: "collage",     position: "50% 35%" },
    { image: "images/drawing-01.webp", collection: "drawings",    position: "50% 40%" },
    { image: "images/photo-02.webp",   collection: "photography", position: "50% 55%" },
  ],
};

const COLLECTIONS = [
  {
    id: "collage",
    title: "Collage",
    years: "",
    description: "Cut and torn paper collages built from vintage magazine and portrait photography.", // [draft: let him rewrite]
    cover: "images/collage-02.webp",
  },
  {
    id: "drawings",
    title: "Drawings",
    years: "",
    description: "Ink line drawings of faces and figures, many made in a single continuous line.", // [draft]
    cover: "images/drawing-03.webp",
  },
  {
    id: "photography",
    title: "Photography",
    years: "",
    description: "Black-and-white and grainy color photographs: performers, crowds and the sky overhead.", // [draft]
    cover: "images/photo-02.webp",
  },
];

// Titles, years and sizes are unknown for now; fill them in as he confirms them.
// Every piece is listed as an available original with "Price on request".
// Mark sold pieces status: "sold"; add a number to price to show it on the site.
// These images are Instagram exports: replace them with photos of the originals when possible.
//
// TO ADD A NEW PIECE: put the image in /images, copy any line below,
// and change the title, collection, image and other details.
const ARTWORKS = [
  // Collage
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null, image: "images/collage-04.webp", price: null, status: "available" },
  { title: "High Priestess", collection: "collage",     medium: "Collage on paper",  year: null, size: null, image: "images/collage-02.webp", price: null, status: "available" }, // [working title from the text in the piece: confirm]
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null, image: "images/collage-01.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null, image: "images/collage-03.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null, image: "images/collage-05.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null, image: "images/collage-06.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null, image: "images/collage-07.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null, image: "images/collage-08.webp", price: null, status: "available" },

  // Drawings
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-03.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-01.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-02.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: null, image: "images/drawing-04.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: null, image: "images/drawing-05.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-06.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-07.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: null, image: "images/drawing-08.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-09.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-10.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null, image: "images/drawing-11.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-12.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-13.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-14.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-15.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-16.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-17.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-18.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null, image: "images/drawing-19.webp", price: null, status: "available" },

  // Photography
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-02.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-01.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-03.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-04.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-05.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-06.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-07.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-08.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-09.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-10.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-11.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-12.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-13.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-14.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-15.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-16.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null, image: "images/photo-17.webp",   price: null, status: "available" },
];

const CURRENCY = "USD";

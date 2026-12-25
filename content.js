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
  artistName: "S.Julian",
  headerSketch: "images/header-sketch.png",  // ink self-portrait next to his name in the header ("" to hide)
  tagline: "Collage, drawing & photography",
  location: "Currently based in Washington, USA", // leave "" to hide on the Contact page
  email: "studio@sjulianstudio.com",
  instagram: "sjulianstudio",                // without the @
  shopNote: "Everything will arrive unframed unless shown otherwise.",
  bio: [
    "S.Julian is a visual artist working across drawing, collage, and photography. He holds a BFA in Fine Art Photography, which continues to shape his approach to composition, gesture, and image-making. His current practice explores draftsmanship through charcoal, graphite, and pen, embracing distortion, erasure, and the visible process of drawing.",
    "His collage work uses found imagery and fragmentation to reframe familiar images, while photography remains fundamental to how he sees across mediums. Together, these practices explore image, memory, observation, and human presence.",
    "Always more to come.",
  ],
  statement: "I look until I see something.",
  portrait: "images/portrait.webp",
  contactImage: "images/contact-gallery.webp", // gallery photo on the Contact page ("" to hide)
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
    description: "Charcoal, graphite and ink drawings of faces and figures.", // [draft]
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

// Titles, years and remaining sizes can be filled in as S confirms them.
// Every piece is listed as an available original with "Price on request".
// Mark sold pieces status: "sold"; add a number to price to show it on the site.
//
// TO ADD A NEW PIECE: put the image in /images, copy any line below,
// and change the title, collection, image and other details.
const ARTWORKS = [
  // Collage (16)
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-04.webp", price: null, status: "available" },
  { title: "High Priestess", collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-02.webp", price: null, status: "available" }, // [working title from the text in the piece: confirm]
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-01.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-09.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-05.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-06.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-10.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-11.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-12.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-13.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage on paper",  year: null, size: null,          image: "images/collage-03.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null,          image: "images/collage-08.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null,          image: "images/collage-07.webp", price: null, status: "available" },
  // Fight Club series
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null,          image: "images/collage-14.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null,          image: "images/collage-15.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "collage",     medium: "Collage",           year: null, size: null,          image: "images/collage-16.webp", price: null, status: "available" },

  // Drawings (26)
  // Charcoal on newsprint (14 x 17 in)
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: "14 × 17 in",  image: "images/drawing-04.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: "14 × 17 in",  image: "images/drawing-05.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: "14 × 17 in",  image: "images/drawing-20.webp", price: null, status: "available" },
  // Ink drawings
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-03.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-01.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-24.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-25.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-21.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-06.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-07.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-11.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-09.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-02.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Ink on paper",      year: null, size: null,          image: "images/drawing-10.webp", price: null, status: "available" },
  // Charcoal & graphite on white paper
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: null,          image: "images/drawing-08.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: null,          image: "images/drawing-22.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Charcoal on paper", year: null, size: null,          image: "images/drawing-23.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-26.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-12.webp", price: null, status: "available" },
  // Studio figure & portrait studies
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-13.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-14.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-15.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-16.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-17.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-18.webp", price: null, status: "available" },
  { title: "Untitled",       collection: "drawings",    medium: "Graphite on paper", year: null, size: null,          image: "images/drawing-19.webp", price: null, status: "available" },

  // Photography (27)
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-02.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-03.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-04.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-07.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-08.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-09.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-05.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-06.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-20.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-01.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-18.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-23.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-24.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-11.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-10.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-12.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-13.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-14.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-22.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-19.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: "8.5 × 11 in", image: "images/photo-21.webp",   price: null, status: "available" },
  // Dive bar bathroom series (grouped together)
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-15.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-26.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-16.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-25.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-17.webp",   price: null, status: "available" },
  { title: "Untitled",       collection: "photography", medium: "Photograph",        year: null, size: null,          image: "images/photo-27.webp",   price: null, status: "available" },
];

const CURRENCY = "USD";

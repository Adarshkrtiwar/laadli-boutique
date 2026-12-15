/* =====================================================================
   LAADLI BOUTIQUE — ALL EDITABLE CONTENT LIVES IN THIS ONE FILE
   =====================================================================
   - Text in [square brackets] is a placeholder. It shows highlighted on
     the site until it is replaced with the real detail.
   - Empty values ("") also show as a highlighted placeholder.
   - PHOTOS live in /public/images. Replace a file with the same name,
     or change the path here. WebP or JPG, about 1200px on the long side.
   ===================================================================== */

export type Design = { name: string; src: string };
export type Collection = { name: string; blurb: string; designs: Design[] };
export type Price = { service: string; note?: string; from: string };
export type Review = { name: string; stars: number; text: string; when?: string };
export type Faq = { q: string; a: string };

export const site = {
  name: "Laadli Boutique",
  area: "Andheri East, Mumbai",
  /** Live website address. Used for SEO and WhatsApp link previews. */
  url: "https://laadli-boutique.vercel.app",

  /**
   * true  = the photos are stock photos for the demo (a small "sample photos"
   *         note is shown on the customer gallery).
   * false = set this once the boutique's real photos are in.
   */
  demoPhotos: true,

  /* ---------- CONTACT ---------- */
  phoneDisplay: "+91 98192 55583",
  phoneDial: "+919819255583",
  whatsapp: "919819255583", // digits only, with country code
  address: "", // full shop address, exactly as on Google Maps
  hours: [
    // { days: "Monday – Saturday", time: "10:30 am – 9:00 pm" },
    // { days: "Sunday", time: "Closed" },
  ] as { days: string; time: string }[],
  openingHoursSchema: [] as string[], // for Google, e.g. ["Mo-Sa 10:30-21:00"]

  instagramUrl: "", // e.g. "https://www.instagram.com/yourhandle/"
  instagramHandle: "", // e.g. "@yourhandle"

  /* Best: paste the exact links from the shop's Google Business Profile. */
  mapsQuery: "Laadli Boutique, Andheri East, Mumbai",
  googleMapsUrl: "",
  googleReviewsUrl: "",

  /* ---------- GOOGLE RATING ---------- */
  rating: 4.7,
  reviewCount: 29,

  /* ---------- OWNER ---------- */
  owner: {
    name: "",
    years: "", // e.g. "15+"
    photo: "", // e.g. "/images/owner.webp" — real photo of the owner only
    story: [
      "[Owner's story, paragraph 1: how the boutique started and why.]",
      "[Paragraph 2: what she loves making, and what every customer can expect.]",
    ],
  },

  /* ---------- PRICE LIST ("from" = starting price in rupees, e.g. "650") ---------- */
  prices: [
    { service: "Designer blouse stitching", from: "" },
    { service: "Bridal lehenga", from: "" },
    { service: "Anarkali / suit stitching", from: "" },
    { service: "Kurti set", from: "" },
    { service: "Saree gown / gown", from: "" },
    { service: "Kids' ethnic wear", from: "" },
    { service: "Alterations", from: "" },
  ] as Price[],

  /* ---------- COLLECTIONS (design name is sent in the WhatsApp enquiry) ---------- */
  collections: [
    {
      name: "Bridal Lehengas",
      blurb: "Shaadi ka joda, made for you",
      designs: [1, 2, 3, 4].map((n) => ({ name: `Bridal Lehenga 0${n}`, src: `/images/collections/bridal-${n}.webp` })),
    },
    {
      name: "Designer Blouses",
      blurb: "Cut, fit and finish",
      designs: [1, 2, 3, 4].map((n) => ({ name: `Designer Blouse 0${n}`, src: `/images/collections/blouse-${n}.webp` })),
    },
    {
      name: "Anarkali & Suits",
      blurb: "Graceful, every day and festive",
      designs: [1, 2, 3, 4].map((n) => ({ name: `Anarkali / Suit 0${n}`, src: `/images/collections/anarkali-${n}.webp` })),
    },
    {
      name: "Kurti Sets",
      blurb: "Easy, elegant, well fitted",
      designs: [1, 2, 3, 4].map((n) => ({ name: `Kurti Set 0${n}`, src: `/images/collections/kurti-${n}.webp` })),
    },
    {
      name: "Sarees & Gowns",
      blurb: "For receptions and parties",
      designs: [1, 2, 3, 4].map((n) => ({ name: `Saree / Gown 0${n}`, src: `/images/collections/gown-${n}.webp` })),
    },
    {
      name: "Kids",
      blurb: "Chhoti laadli ke liye",
      designs: [1, 2, 3, 4].map((n) => ({ name: `Kids' Outfit 0${n}`, src: `/images/collections/kids-${n}.webp` })),
    },
  ] as Collection[],

  /* ---------- CUSTOMERS IN OUR OUTFITS (only with the customer's permission) ---------- */
  customers: [1, 2, 3, 4, 5, 6].map((n) => ({
    name: `Customer look 0${n}`,
    src: `/images/customers/customer-${n}.webp`,
  })) as Design[],

  /* ---------- INSTAGRAM STRIP (6 latest posts, saved as images) ---------- */
  instagram: [1, 2, 3, 4, 5, 6].map((n) => `/images/instagram/insta-${n}.webp`),

  /* ---------- GOOGLE REVIEWS ----------
     REAL reviews only, word for word, with the name shown on Google:
     { name: "Customer Name", stars: 5, text: "Review text…", when: "March 2026" } */
  reviews: [] as Review[],

  /* ---------- FAQ (replace every [bracket] with the real detail) ---------- */
  faqs: [
    {
      q: "How long does stitching take?",
      a: "Most orders are ready in [X–Y days]. Bridal work takes about [X weeks]. We give you a clear date when you place the order.",
    },
    {
      q: "Do you take urgent orders?",
      a: "[Yes / No — add urgent order policy, shortest possible time and any extra charge.] Message us on WhatsApp and we will tell you honestly.",
    },
    {
      q: "Do you do alterations?",
      a: "[Add alteration policy: which outfits you alter, and whether outfits stitched elsewhere are accepted.]",
    },
    {
      q: "Can I bring my own fabric?",
      a: "[Add fabric policy: own fabric accepted or not, and whether fabric is available at the shop.]",
    },
    {
      q: "Is advance payment needed?",
      a: "[Add payment policy: advance amount, when the balance is due, and accepted payment modes such as cash / UPI.]",
    },
  ] as Faq[],
};

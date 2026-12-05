/* ==========================================================================
   content.js  —  EDIT THIS FILE FIRST
   --------------------------------------------------------------------------
   Everything on the page (your name, links, shop items) comes from the SITE
   object below. You should not need to touch index.html or script.js to change
   text, add links, or add shop products.

   HOW TO USE THIS TEMPLATE
   1. Replace every line marked  TODO  (use your IDE's search: Ctrl/Cmd+Shift+F, "TODO").
   2. Save, then refresh the browser to see the change.
   3. Replace every  example.com  address with your real links.

   Rules
   - Keep the commas between items and the quotes around text.
   - Use straight quotes: "like this", not “like this”.
   - If the page goes blank, you probably deleted a comma or quote.
   ========================================================================== */

const SITE = {

  /* ---- Header ---------------------------------------------------------- */
  name: "YOUR NAME",                          // TODO: your name or brand
  tagline: "Your Role + Your Specialty",      // TODO: one short line, e.g. "Photographer + Editor"

  /* Browser tab title and the text shown when the link is shared. */
  pageTitle: "Your Name — Your Role",         // TODO: also update <title> in index.html
  pageDescription: "One sentence about what you do and where to find it.",  // TODO

  /* Optional image behind the header (the empty space at the top on mobile).
     Use a path like "images/banner.jpg", or leave "" for a flat colour.
     Tip: a portrait image about 1200 x 1600 px works well. */
  heroImage: "",                              // TODO (optional)

  /* ---- Link buttons (the "Links" view) -------------------------------- */
  /* label : text on the button
     url   : where it goes. Use "mailto:you@example.com" for e-mail.
     newTab: true opens in a new tab. Leave it out for same-tab.
     Add, remove or re-order lines freely: each line is one button.
     Ideas: Website, Portfolio, Booking, Newsletter, Instagram, YouTube, E-mail. */
  links: [
    { label: "Link title 1", url: "https://example.com/link-1", newTab: true },  // TODO
    { label: "Link title 2", url: "https://example.com/link-2", newTab: true },  // TODO
    { label: "E-mail",       url: "mailto:you@example.com" },                    // TODO
    { label: "Link title 4", url: "https://example.com/link-4", newTab: true }   // TODO
  ],

  /* ---- Shop cards (the "Shop" view) ------------------------------------ */
  /* title: text shown at the bottom of the card
     url  : link to the product page
     image: (optional) path like "images/product-1.jpg". Leave "" for a plain
            coloured card. Square images look best.
     Add, remove or re-order lines freely: each line is one card.
     Don't need a shop? Set  shop: []  and the switch hides itself. */
  shop: [
    { title: "Product name 1", url: "https://example.com/shop/1", image: "" },  // TODO
    { title: "Product name 2", url: "https://example.com/shop/2", image: "" },  // TODO
    { title: "Product name 3", url: "https://example.com/shop/3", image: "" },  // TODO
    { title: "Product name 4", url: "https://example.com/shop/4", image: "" },  // TODO
    { title: "Product name 5", url: "https://example.com/shop/5", image: "" },  // TODO
    { title: "Product name 6", url: "https://example.com/shop/6", image: "" }   // TODO
  ],

  /* Text read aloud by screen readers for the toggle switch. */
  switchLabel: "Show shop"
};

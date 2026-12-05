/* ==========================================================================
   script.js
   --------------------------------------------------------------------------
   Does three small jobs:
     1. Reads content.js (the SITE object) and builds the page from it.
     2. Handles the Links <-> Shop switch.
     3. Remembers the view in the address (#shop) so you can link straight to
        the shop, e.g.  https://your-site.com/#shop

   You normally do NOT need to edit this file. Change text and links in
   content.js, and look in styles.css for colours and sizes.
   ========================================================================== */

(function () {
  "use strict";

  // Stop early with a clear message if content.js didn't load.
  if (typeof SITE === "undefined") {
    console.error("content.js is missing or has an error. Check the script order in index.html.");
    return;
  }

  /* ---- Grab the elements we need (ids come from index.html) ------------ */
  var body       = document.body;
  var nameEl     = document.getElementById("site-name");
  var taglineEl  = document.getElementById("site-tagline");
  var switchEl   = document.getElementById("view-switch");
  var linksPanel = document.getElementById("links-panel");
  var linksList  = document.getElementById("links-list");
  var shopPanel  = document.getElementById("shop-panel");
  var shopGrid   = document.getElementById("shop-grid");


  /* ======================================================================
     1. BUILD THE PAGE FROM content.js
     ====================================================================== */

  // Header text + browser tab title
  nameEl.textContent    = SITE.name;
  taglineEl.textContent = SITE.tagline;
  if (SITE.pageTitle) document.title = SITE.pageTitle;

  var desc = document.querySelector('meta[name="description"]');
  if (desc && SITE.pageDescription) desc.setAttribute("content", SITE.pageDescription);

  switchEl.setAttribute("aria-label", SITE.switchLabel || "Show shop");

  // No shop items in content.js? Hide the switch and stay on the Links view.
  var hasShop = Array.isArray(SITE.shop) && SITE.shop.length > 0;
  switchEl.hidden = !hasShop;

  // Optional header image (see heroImage in content.js).
  // JSON.stringify safely wraps the path in quotes for CSS.
  if (SITE.heroImage) {
    document.documentElement.style.setProperty("--hero-image", "url(" + JSON.stringify(SITE.heroImage) + ")");
  }

  // Tell the stylesheet how many link buttons there are. It uses this to keep
  // the header and the first shop card on the same line (see --hero-top).
  document.documentElement.style.setProperty("--link-count", Math.max((SITE.links || []).length, 1));

  // Link buttons. One <li><a class="pill"> per entry in SITE.links.
  // --i is the item's position; styles.css uses it to stagger the entrance.
  (SITE.links || []).forEach(function (item, i) {
    var li = document.createElement("li");
    li.style.setProperty("--i", i);
    var a  = document.createElement("a");
    a.className   = "pill";
    a.href        = item.url;
    a.textContent = item.label;
    if (item.newTab) {
      a.target = "_blank";
      a.rel    = "noopener noreferrer";   // security best practice for new tabs
    }
    li.appendChild(a);
    linksList.appendChild(li);
  });

  // Shop cards. One <li><a class="card"> per entry in SITE.shop.
  (SITE.shop || []).forEach(function (item, i) {
    var li = document.createElement("li");
    li.style.setProperty("--i", i);
    var a  = document.createElement("a");
    a.className = "card";
    a.href      = item.url;
    a.target    = "_blank";
    a.rel       = "noopener noreferrer";

    if (item.image) {
      a.classList.add("card--has-image");
      var img = document.createElement("img");
      img.className = "card__image";
      img.src       = item.image;
      img.alt       = "";            // the title below already describes the card
      img.loading   = "lazy";
      a.appendChild(img);
    }

    var title = document.createElement("span");
    title.className   = "card__title";
    title.textContent = item.title;
    a.appendChild(title);

    li.appendChild(a);
    shopGrid.appendChild(li);
  });


  /* ======================================================================
     2. THE SWITCH  (Links <-> Shop)
     ====================================================================== */

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var swapTimer = null;

  // How long the old panel takes to leave. Read from --leave-time in
  // styles.css (in ms) so there is only one place to change it.
  function leaveMs() {
    var v = getComputedStyle(document.documentElement).getPropertyValue("--leave-time");
    return parseFloat(v) || 160;
  }

  // Keeps the address bar in sync (#shop) without adding browser history.
  // Wrapped in try/catch because some browsers block this on local files.
  function updateHash(isShop) {
    try {
      var base = window.location.pathname + window.location.search;
      history.replaceState(null, "", isShop ? base + "#shop" : base);
    } catch (e) { /* safe to ignore */ }
  }

  // view is either "links" or "shop".
  // animate = false on first load so the page doesn't animate on arrival.
  //
  // Sequence (when animating):
  //   1. The knob moves right away (instant feedback).
  //   2. The old panel fades out quickly.
  //   3. Panels swap. The header does not move, so nothing jumps.
  //   4. The new items rise in one after another.
  // Tapping again mid-way cancels the wait and goes the other direction.
  function setView(view, animate) {
    var isShop   = view === "shop";
    var outgoing = isShop ? linksPanel : shopPanel;
    var incoming = isShop ? shopPanel  : linksPanel;
    var motion   = animate && !reduceMotion.matches;

    switchEl.setAttribute("aria-checked", String(isShop));   // moves the knob
    updateHash(isShop);
    clearTimeout(swapTimer);

    function swap() {
      outgoing.classList.remove("is-leaving", "is-entering");
      incoming.classList.remove("is-leaving");

      body.setAttribute("data-view", view);                  // styles.css reads this
      outgoing.hidden = true;
      incoming.hidden = false;
      window.scrollTo(0, 0);

      if (motion) {
        incoming.classList.remove("is-entering");
        void incoming.offsetWidth;                           // restarts the animation
        incoming.classList.add("is-entering");
      }
    }

    if (motion && !outgoing.hidden) {
      outgoing.classList.add("is-leaving");
      swapTimer = setTimeout(swap, leaveMs());
    } else {
      swap();
    }
  }

  // Click / tap / keyboard (Space or Enter work automatically on a <button>).
  switchEl.addEventListener("click", function () {
    var goingToShop = switchEl.getAttribute("aria-checked") !== "true";
    setView(goingToShop ? "shop" : "links", true);
  });


  /* ======================================================================
     3. START-UP: open the right view
     ====================================================================== */

  // Opens the shop directly when the address ends in #shop.
  function viewFromHash() {
    return hasShop && window.location.hash === "#shop" ? "shop" : "links";
  }
  setView(viewFromHash(), false);

  // Handles the browser's back/forward if someone edits the #hash manually.
  window.addEventListener("hashchange", function () {
    setView(viewFromHash(), true);
  });

})();

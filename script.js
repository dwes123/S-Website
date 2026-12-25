// Shared header/footer + page rendering. Content lives in content.js.
(function () {
  const page = document.body.dataset.page;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(n);
  const igUrl = "https://instagram.com/" + SITE.instagram;
  const statusLabel = { available: "Available", sold: "Sold", commission: "Not for sale" };
  const join = (...xs) => xs.filter((x) => x !== null && x !== undefined && x !== "").map(esc).join(", ");
  const saleInfo = (a) => a.status === "available" ? (a.price ? money(a.price) : "Price on request") : statusLabel[a.status] || "";
  const reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fade items in as they scroll into view (show immediately inside embedded preview iframes)
  let inFrame = false; try { inFrame = window.self !== window.top; } catch (_) { inFrame = true; }
  const io = !inFrame && "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" })
    : null;
  const reveal = (sel) => document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add("reveal"); el.style.transitionDelay = (i % 3) * 100 + "ms";
    io ? io.observe(el) : el.classList.add("in");
  });

  // Header
  const links = [["index.html", "Work", "work"], ["about.html", "About", "about"], ["shop.html", "Shop", "shop"], ["contact.html", "Contact", "contact"]];
  const sketch = SITE.headerSketch ? `<img class="brand-sketch" src="${esc(SITE.headerSketch)}" alt="">` : "";
  document.getElementById("header").innerHTML = `
    <header class="site-header"><div class="wrap">
      <a class="brand" href="index.html"><span>${esc(SITE.artistName)}</span>${sketch}</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span></button>
      <ul class="nav" id="nav">${links.map(([h, t, p]) => `<li><a href="${h}"${p === page || (p === "work" && page === "collection") ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
    </div></header>`;
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  // Footer
  document.getElementById("footer").innerHTML = `
    <footer class="site-footer"><div class="wrap">
      <span>&copy; ${new Date().getFullYear()} ${esc(SITE.artistName)}. All artwork copyright the artist.</span>
      <span><a href="${igUrl}" target="_blank" rel="noopener">Instagram @${esc(SITE.instagram)}</a> &nbsp;·&nbsp; <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></span>
    </div></footer>`;

  document.querySelectorAll("[data-site]").forEach((el) => { el.textContent = SITE[el.dataset.site]; });
  document.title = document.title.replace("Artist Name", SITE.artistName);

  // Collections helpers
  const collections = typeof COLLECTIONS !== "undefined" ? COLLECTIONS : [];
  const inCollection = (id) => ARTWORKS.filter((a) => a.collection === id);
  const collectionOf = (a) => collections.find((c) => c.id === a.collection);
  const coverOf = (c) => c.cover || (inCollection(c.id)[0] || {}).image || "";
  const chips = (el, current, onPick) => {
    el.innerHTML = [["all", "All work"], ...collections.map((c) => [c.id, c.title])]
      .map(([id, t]) => `<button data-c="${esc(id)}" aria-pressed="${id === current}">${esc(t)}</button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      el.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      onPick(b.dataset.c);
    });
  };
  const inquiryRef = (a) => { const col = collectionOf(a); return `${a.title} (${col ? col.title + ", " : ""}${a.image.split("/").pop()})`; };

  // One artwork card: the piece hung on a light gray wall, then title / details / price
  const card = (a, i, { showCollection = false, shop = false } = {}) => {
    const col = collectionOf(a), sold = a.status === "sold", sale = saleInfo(a);
    const meta = join(showCollection && col ? col.title : null, a.medium, a.size, a.year);
    const action = !shop ? "" : sold
      ? `<a class="btn" href="contact.html?subject=${encodeURIComponent("Commission similar to " + inquiryRef(a))}">Ask about similar</a>`
      : `<a class="btn" href="contact.html?subject=${encodeURIComponent("Purchase: " + inquiryRef(a))}">Inquire</a>`;
    return `<article class="work">
      ${sold ? '<span class="badge">Sold</span>' : ""}
      <button class="wall" data-i="${i}" aria-label="View ${esc(a.title)} larger">
        <img src="${esc(a.image)}" alt="${join(a.title, a.medium, a.year)}" loading="lazy">
      </button>
      <h3>${esc(a.title)}</h3>
      ${meta ? `<div class="meta">${meta}</div>` : ""}
      ${shop ? `<div class="row"><span class="price">${esc(sale)}</span>${action}</div>` : sale && !sold ? `<div class="price">${esc(sale)}</div>` : ""}
    </article>`;
  };

  // Lightbox shared by gallery and shop
  const lightbox = (getList, container) => {
    const lb = document.getElementById("lightbox"); if (!lb) return;
    const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
    let cur = 0, lastFocus;
    const show = (i) => {
      const list = getList(); cur = (i + list.length) % list.length; const a = list[cur];
      lbImg.src = a.image; lbImg.alt = a.title;
      const col = collectionOf(a), sale = saleInfo(a);
      lbCap.innerHTML = `<strong>${esc(a.title)}</strong>${col ? esc(col.title) + " · " : ""}${join(a.medium, a.size, a.year)}${sale ? " · " + esc(sale) : ""}`;
    };
    const open = (i) => { lastFocus = document.activeElement; show(i); lb.classList.add("open"); lb.querySelector(".lb-close").focus(); };
    const close = () => { lb.classList.remove("open"); lastFocus && lastFocus.focus(); };
    container.addEventListener("click", (e) => { const w = e.target.closest(".wall"); if (w) open(+w.dataset.i); });
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
    lb.querySelector(".lb-next").onclick = () => show(cur + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  };

  // Home: featured slideshow + collections
  if (page === "work") {
    if (!collections.length) { location.replace("collection.html"); return; }

    // Slideshow: SITE.featured if set, otherwise each collection's cover
    const slides = (SITE.featured && SITE.featured.length ? SITE.featured : collections.map((c) => ({ image: coverOf(c), collection: c.id })))
      .map((s) => ({ ...s, col: collections.find((c) => c.id === s.collection) }));
    const hero = document.getElementById("hero"), dots = document.getElementById("dots");
    hero.innerHTML = slides.map((s, i) => `<a href="${s.col ? "collection.html?c=" + encodeURIComponent(s.col.id) : "collection.html"}" class="${i ? "" : "on"}" tabindex="${i ? -1 : 0}">
        <img src="${esc(s.image)}" alt="${esc(s.col ? s.col.title : "Featured work")}"${i ? ' loading="lazy"' : ""} style="object-position:${esc(s.position || "center")}">
        ${s.col ? `<span class="label">${esc(s.col.title)}</span>` : ""}</a>`).join("");
    let cur = 0, timer;
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      hero.querySelectorAll("a").forEach((a, j) => { a.classList.toggle("on", j === cur); a.tabIndex = j === cur ? 0 : -1; });
      dots.querySelectorAll("button").forEach((d, j) => d.setAttribute("aria-current", j === cur));
    };
    const start = () => { if (!reduceMotion && slides.length > 1) timer = setInterval(() => go(cur + 1), 6000); };
    if (slides.length > 1) {
      dots.innerHTML = slides.map((_, i) => `<button aria-label="Show slide ${i + 1}" aria-current="${i === 0}"></button>`).join("");
      dots.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; clearInterval(timer); go([...dots.children].indexOf(b)); start(); });
    }
    start();

    document.getElementById("collections").innerHTML = collections.map((c) => {
      const n = inCollection(c.id).length;
      return `<a class="collection-card" href="collection.html?c=${encodeURIComponent(c.id)}">
        <div class="cover"><img src="${esc(coverOf(c))}" alt="" loading="lazy"></div>
        <h2>${esc(c.title)}</h2>
        <p>${n} work${n === 1 ? "" : "s"}${c.years ? " · " + esc(c.years) : ""}</p>
      </a>`;
    }).join("");
    reveal(".collection-card");
  }

  // Collection page (collection.html?c=id, or no id for all work)
  if (page === "collection") {
    const grid = document.getElementById("gallery");
    let shown = [];
    const render = (showCollection) => {
      grid.innerHTML = shown.length ? shown.map((a, i) => card(a, i, { showCollection })).join("") : '<p class="empty">New work coming soon.</p>';
      reveal(".work");
    };
    const setView = (id, push) => {
      const c = collections.find((x) => x.id === id);
      shown = c ? inCollection(c.id) : ARTWORKS;
      document.getElementById("c-eyebrow").textContent = c ? `Collection${c.years ? " · " + c.years : ""}` : `${collections.length} collections`;
      document.getElementById("c-title").textContent = c ? c.title : "All work";
      document.getElementById("c-desc").textContent = c ? c.description || "" : SITE.tagline;
      document.title = `${c ? c.title : "All work"} | ${SITE.artistName}`;
      if (push) history.replaceState(null, "", c ? `?c=${encodeURIComponent(c.id)}` : location.pathname);
      const idx = collections.indexOf(c), next = c ? collections[(idx + 1) % collections.length] : null;
      document.getElementById("c-next").innerHTML = next && next !== c
        ? `<a href="collection.html?c=${encodeURIComponent(next.id)}"><span class="eyebrow">Next collection</span><span class="next-title">${esc(next.title)} &rarr;</span></a>`
        : `<a href="index.html"><span class="eyebrow">Back to</span><span class="next-title">All collections &rarr;</span></a>`;
      render(!c);
    };
    const startId = new URLSearchParams(location.search).get("c") || "all";
    const filters = document.getElementById("filters");
    if (collections.length) chips(filters, collections.some((c) => c.id === startId) ? startId : "all", (id) => setView(id, true));
    else filters.remove();
    setView(startId, false);
    lightbox(() => shown, grid);
  }

  // About
  if (page === "about") {
    document.getElementById("portrait").src = SITE.portrait;
    document.getElementById("portrait").alt = "Portrait of " + SITE.artistName;
    document.getElementById("bio").innerHTML = SITE.bio.map((p) => `<p>${esc(p)}</p>`).join("");
    const st = document.getElementById("statement");
    if (SITE.statement) st.textContent = SITE.statement; else st.remove();
  }

  // Shop
  if (page === "shop") {
    const forSale = ARTWORKS.filter((a) => a.status === "available" || a.status === "sold");
    let list = forSale;
    const grid = document.getElementById("shop");
    const renderShop = (id) => {
      list = id === "all" ? forSale : forSale.filter((a) => a.collection === id);
      grid.innerHTML = list.length ? list.map((a, i) => card(a, i, { showCollection: id === "all", shop: true })).join("")
        : `<p class="empty">${forSale.length ? "Nothing from this collection is for sale right now." : "Works will be listed here soon."} <a href="contact.html?subject=${encodeURIComponent("Purchase inquiry")}">Ask about a piece &rarr;</a></p>`;
      reveal(".work");
    };
    const filters = document.getElementById("filters");
    if (collections.length) chips(filters, "all", renderShop); else filters.remove();
    renderShop("all");
    lightbox(() => list, grid);
    document.getElementById("shop-note").textContent = SITE.shopNote;
  }

  // Contact
  if (page === "contact") {
    const em = document.getElementById("email-link"); em.href = "mailto:" + SITE.email; em.textContent = SITE.email;
    const ig = document.getElementById("ig-link"); ig.href = igUrl; ig.textContent = "@" + SITE.instagram;
    const locDd = document.querySelector('[data-site="location"]');
    if (locDd && !SITE.location) { if (locDd.previousElementSibling) locDd.previousElementSibling.remove(); locDd.remove(); }
    const cp = document.getElementById("contact-photo");
    if (cp) { if (SITE.contactImage) { cp.src = SITE.contactImage; cp.alt = SITE.artistName + " looking at his work in a gallery"; } else cp.remove(); }
    const subj = new URLSearchParams(location.search).get("subject");
    const form = document.getElementById("contact-form");
    if (subj) {
      form.message.value = `Hi, I'm writing about: ${subj}.\n\n`;
      form.topic.value = subj.startsWith("Purchase") ? "Purchase an artwork" : "Commission";
    }
    // Without a form backend, this opens the visitor's email app with the message filled in.
    form.addEventListener("submit", (e) => {
      if (form.getAttribute("action")) return; // a form service (e.g. Formspree) is configured
      e.preventDefault();
      const body = `${form.message.value}\n\n— ${form.name.value} (${form.email.value})`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(form.topic.value + " — " + form.name.value)}&body=${encodeURIComponent(body)}`;
    });
  }
})();

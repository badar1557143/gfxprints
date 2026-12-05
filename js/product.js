/* =========================================================
   GfxPrints - Product detail page
   The live Design Studio now lives on its own page
   (customize.html / js/customize.js). This page shows the
   product and links across to it with the product pre-selected.
   ========================================================= */

let currentProduct = null;
let selectedColor = null;
let selectedSize = null;
let selectedPackaging = null;
let selectedOrientation = null;
let selectedPrint = "front";   // fixed-design products only: "front", "back" or "both"

/* Fixed-design products (ready-made, cannot be changed): which sides are printed, and what printing costs.
   Prices come from the product's own sides list, nothing is typed here. */
function fixedPrintSides(p){
  const all = p.sides || [];
  const byId = (id) => all.find(s => s.id === id);
  const ids = selectedPrint === "both" ? ["front", "back"] : [selectedPrint];
  return ids.map(byId).filter(Boolean);
}
function printChargeFor(p){
  if (p.fixedDesign) return fixedPrintSides(p).reduce((n, s) => n + s.price, 0);
  return getOneSidePrintPrice(p);
}
function printLabelFor(p){
  return fixedPrintSides(p).map(s => s.label).join(" + ");
}

function initProductPage(){
  const root = document.getElementById("pd-title");
  if (!root) return;

  const pageIdMeta = document.querySelector('meta[name="gfx-product-id"]');
  const id = getURLParam("id") || (pageIdMeta && pageIdMeta.getAttribute("content"));
  currentProduct = getProductById(id) || PRODUCTS[0];
  const p = currentProduct;
  selectedColor = p.colors[0];
  selectedSize = p.sizes[0];
  selectedOrientation = p.orientations ? p.orientations[0] : null;
  const firstPackagings = getPackagingsFor(p, selectedSize);
  selectedPackaging = firstPackagings ? firstPackagings[0] : null;
  // Start on a size that can actually be ordered in the first colour
  selectedSize = firstOrderableSize(p, selectedColor) || selectedSize;

  document.title = p.seoTitle || `${p.name} | GfxPrints`;

  // Meta description, Open Graph, and JSON-LD - use per-product overrides where set,
  // fall back to generic values built from the product data for every other product.
  const seo = p.seo || {};
  const metaDesc = seo.metaDescription || p.description;
  setMetaContent("meta-description", metaDesc);
  setMetaContent("og-title", p.seoTitle || `${p.name} | GfxPrints`);
  setMetaContent("og-description", metaDesc);
  setMetaContent("og-image", absoluteAssetURL(seo.ogImage || p.image));
  setMetaTag("og:url", canonicalURL(p));
  setMetaContent("og-image-alt", seo.imageAlt || (seo.imageAltBase ? `${seo.imageAltBase} in White` : p.name));
  setMetaContent("tw-title", p.seoTitle || `${p.name} | GfxPrints`);
  setMetaContent("tw-description", metaDesc);
  setMetaContent("tw-image", absoluteAssetURL(seo.ogImage || p.image));
  const canonical = document.getElementById("canonical-link");
  if (canonical) canonical.setAttribute("href", canonicalURL(p));
  injectProductSchema(p, seo, metaDesc);

  // Breadcrumb - links to this product's category instead of the generic Shop page
  const breadcrumbCat = document.getElementById("breadcrumb-cat");
  breadcrumbCat.textContent = p.category;
  breadcrumbCat.href = `shop.html?type=${p.productType}&category=${encodeURIComponent(p.category)}`;
  document.getElementById("breadcrumb-name").textContent = seo.breadcrumbName || p.name;

  // Gallery - for products with per-color photos the gallery and the color swatches stay in sync
  const mainImg = document.getElementById("gallery-main-img");
  const galleryList = p.heroImage ? [p.heroImage, ...p.gallery] : p.gallery;
  mainImg.src = p.heroImage || getColorImage(p, selectedColor);
  mainImg.alt = seo.imageAlt || (seo.imageAltBase ? `${seo.imageAltBase} in ${selectedColor}` : p.name);
  if (p.colorImages) mainImg.parentElement.classList.add("gallery-tall");
  if (p.galleryFit === "contain") mainImg.parentElement.classList.add("gallery-contain"); // show whole photo, no crop
  const thumbsWrap = document.getElementById("gallery-thumbs");
  thumbsWrap.classList.toggle("many", galleryList.length > 6); // 7 color views fit on one row
  thumbsWrap.innerHTML = galleryList.map((src, i) => `
    <button class="${src === mainImg.getAttribute("src") ? "active" : ""}" data-src="${src}" aria-label="View image ${i+1}">
      <img src="${src}" alt="" loading="lazy">
    </button>`).join("");
  document.querySelectorAll("#gallery-thumbs button").forEach(btn => {
    btn.addEventListener("click", () => {
      const colorForThumb = p.colorImages && p.colors.find(c => p.colorImages[c] === btn.dataset.src);
      if (colorForThumb){
        selectColor(colorForThumb);
      } else {
        mainImg.src = btn.dataset.src;
        document.querySelectorAll("#gallery-thumbs button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      }
    });
  });

  // Ready-made design mugs: photos of the design on the chosen colour, with the handle showing
  if (p.designMockups) setDesignGallery(selectedColor);

  // Text fields
  document.getElementById("pd-cat").innerHTML = "";
  document.getElementById("pd-cat").append(p.category + " ");
  { const t = document.createElement("span"); t.className = "pc-type pc-type-" + p.productType + " pc-type-inline"; t.textContent = PRODUCT_TYPES[p.productType].label; document.getElementById("pd-cat").appendChild(t); }
  /* New / Winter / Sale... labels (from PRODUCT_BADGES in products.js) are shown here on the product page, not on the cards */
  if (Array.isArray(p.badges) && p.badges.length){
    const wrap = document.createElement("span"); wrap.className = "pd-badges";
    p.badges.forEach(b => { const s = document.createElement("span"); s.className = "pc2-badge pc2-badge-" + String(b).toLowerCase().replace(/[^a-z0-9]+/g, "-"); s.textContent = b; wrap.appendChild(s); });
    document.getElementById("pd-cat").appendChild(wrap);
  }
  document.getElementById("pd-title").textContent = seo.h1 || p.name;
  { const t = document.getElementById("pd-title"); let c = document.getElementById("pd-code");
    if (!c){ c = document.createElement("p"); c.id = "pd-code"; c.className = "pd-code"; t.insertAdjacentElement("afterend", c); }
    c.textContent = "Product code: " + productCode(p.id); }
  if (seo.hideRatings || p.rating == null){
    // No ratings or reviews are shown (or sent to search engines) for this product
    const ratingRow = document.getElementById("pd-rating-stars").parentElement;
    if (ratingRow) ratingRow.style.display = "none";
  } else {
    document.getElementById("pd-rating-stars").textContent = starString(p.rating);
    document.getElementById("pd-rating-text").textContent = `${p.rating} (${p.reviews} reviews)`;
  }
  if (seo.hideSizeGuide){
    const sizeItem = document.getElementById("size-guide-item");
    if (sizeItem) sizeItem.style.display = "none";
  }
  if (seo.hideShippingReturns){
    const shipItem = document.getElementById("shipping-returns-item");
    if (shipItem) shipItem.style.display = "none";
  }
  document.getElementById("pd-desc").textContent = p.description;
  updatePrice();


  // Size Guide - show the t-shirt size chart for T-Shirts, keep the generic note for everything else
  const sizeGuideBody = document.getElementById("size-guide-body");
  if (sizeGuideBody){
    if (p.category === "T-Shirts"){
      sizeGuideBody.innerHTML = `
        All measurements are in inches. Not sure which size to pick? Compare your favorite tee against the chart below.
        <img class="size-guide-img" src="assets/images/size-chart-mens-tshirt.webp" alt="T-shirt size chart in inches, chest, length, shoulder and sleeve measurements for sizes S, M, L, XL and XXL" width="720" height="720" loading="lazy">
      `;
    } else {
      sizeGuideBody.textContent = "Refer to the size options above. Contact us if you'd like help choosing the right fit.";
    }
  }

  // Description & Features, Materials, FAQ - use per-product overrides where set,
  // otherwise leave the generic copy that's already in the HTML.
  if (seo.featuresHTML){
    document.getElementById("desc-features-body").innerHTML = seo.featuresHTML;
  }
  if (seo.materials){
    document.getElementById("materials-body").textContent = seo.materials;
  }
  if (seo.faq && seo.faq.length){
    document.getElementById("faq-body").innerHTML = seo.faq.map(item => `
      <p style="margin:0 0 10px;"><strong>${item.q}</strong><br>${item.a}</p>
    `).join("");
  }

  // "Customize This Product" -> customization page with this product pre-selected
  const customizeBtn = document.getElementById("customize-btn");
  if (customizeBtn){
    if (p.customizable === false){
      customizeBtn.style.display = "none";
    } else {
      customizeBtn.href = customizeURL(p.id);
      customizeBtn.textContent = p.productType === "design" ? "Customize This Design" : "Upload & Customize Your Design";
      if (p.productType === "design") initDesignChoices(customizeBtn);
    }
  }

  // Ready-made design that cannot be changed: choose print sides, then add to cart (no Design Studio)
  if (p.fixedDesign) initFixedDesign();

  // Route B: "Design It for Me" opens WhatsApp with the chosen options filled in. The customer presses send themselves.
  const helpBtn = document.getElementById("design-help-btn");
  if (helpBtn){
    helpBtn.addEventListener("click", (e) => {
      if (!window.GfxOrder) return;   // falls back to the plain WhatsApp link
      e.preventDefault();
      const qty = Number(document.getElementById("pd-qty").value) || 1;
      window.open(GfxOrder.designHelpLink(p, { color: selectedColor, size: selectedSize, orientation: selectedOrientation, packaging: selectedPackaging, qty: qty }), "_blank", "noopener");
      if (window.GfxTrack) GfxTrack.event("design_help", { product_id: p.id });
    });
  }
  if (customizeBtn) customizeBtn.addEventListener("click", () => { if (window.GfxTrack) GfxTrack.event("customise_product", { product_id: p.id }); });
  if (window.GfxTrack) GfxTrack.event("product_view", { product_id: p.id });

  // Colors
  const colorLabel = document.getElementById("pd-color-label");
  if (colorLabel) colorLabel.textContent = p.colorLabel || "Color";
  const colorWrap = document.getElementById("pd-colors");
  colorWrap.innerHTML = p.colors.map((c, i) => colorSwatchHTML(p, c, i === 0)).join("");
  colorWrap.querySelectorAll(".swatch").forEach(sw => {
    sw.addEventListener("click", () => selectColor(sw.dataset.color));
  });

  // Sizes (sizes that are not available in the chosen colour are shown disabled)
  renderSizes();

  // Orientation (only products with orientations, e.g. the framed poster)
  const orientBlock = document.getElementById("pd-orientation-block");
  if (orientBlock && p.orientations){
    orientBlock.style.display = "";
    const orientWrap = document.getElementById("pd-orientation");
    orientWrap.innerHTML = p.orientations.map((o, i) => `
      <button class="pill ${i === 0 ? "selected" : ""}" data-orientation="${o}">${o}</button>`).join("");
    orientWrap.querySelectorAll(".pill").forEach(pill => {
      pill.addEventListener("click", () => {
        orientWrap.querySelectorAll(".pill").forEach(pl => pl.classList.remove("selected"));
        pill.classList.add("selected");
        selectedOrientation = pill.dataset.orientation;
      });
    });
  }

  // Packaging (only products with packagings, e.g. mugs)
  renderPackaging();

  // Quantity
  const qtyInput = document.getElementById("pd-qty");
  document.getElementById("qty-minus").addEventListener("click", () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
    updateBreakdown();
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    qtyInput.value = Number(qtyInput.value) + 1;
    updateBreakdown();
  });

  // Accordions
  document.querySelectorAll(".accordion-item").forEach(item => {
    const head = item.querySelector(".accordion-head");
    const body = item.querySelector(".accordion-body");
    head.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".accordion-item").forEach(i => {
        i.classList.remove("open");
        i.querySelector(".accordion-body").style.maxHeight = null;
      });
      if (!isOpen){
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // Add to cart / buy now (plain product - designs are added from customize.html)
  const addBtn = document.getElementById("add-to-cart-btn"), buyBtn = document.getElementById("buy-now-btn");
  if (addBtn) addBtn.addEventListener("click", () => handleAddToCart(false));
  if (buyBtn) buyBtn.addEventListener("click", () => handleAddToCart(true));

  renderRelated(p);
}

function renderSizes(){
  const p = currentProduct;
  const sizeWrap = document.getElementById("pd-sizes");
  sizeWrap.innerHTML = p.sizes.map(s => sizePillHTML(p, s, s === selectedSize, selectedColor)).join("");
  sizeWrap.querySelectorAll(".pill:not(.unavailable)").forEach(pill => {
    pill.addEventListener("click", () => {
      selectedSize = pill.dataset.size;
      sizeWrap.querySelectorAll(".pill").forEach(pl => {
        const on = pl.dataset.size === selectedSize;
        pl.classList.toggle("selected", on);
        if (!pl.classList.contains("unavailable")) pl.setAttribute("aria-pressed", String(on));
      });
      renderPackaging(); // packaging choices can depend on the size
      updatePrice();
    });
  });
}

function renderPackaging(){
  const p = currentProduct;
  const pkgBlock = document.getElementById("pd-packaging-block");
  const list = getPackagingsFor(p, selectedSize);
  if (!pkgBlock || !list) return;
  pkgBlock.style.display = "";
  if (!list.includes(selectedPackaging)) selectedPackaging = list[0];
  const pkgWrap = document.getElementById("pd-packaging");
  pkgWrap.innerHTML = list.map(k => `
    <button class="pill ${k === selectedPackaging ? "selected" : ""}" data-packaging="${k}">${k}</button>`).join("");
  pkgWrap.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      pkgWrap.querySelectorAll(".pill").forEach(pl => pl.classList.remove("selected"));
      pill.classList.add("selected");
      selectedPackaging = pill.dataset.packaging;
      updatePrice();
    });
  });
}

function updatePrice(){
  const p = currentProduct;
  const orderable = isVariantOrderable(p, selectedColor, selectedPackaging, selectedSize);
  const priceEl = document.getElementById("pd-price");
  const noteEl = document.getElementById("pd-price-note");
  const chipEl = document.getElementById("pd-price-chip");
  const oldEl = document.getElementById("pd-old-price");
  if (hasValidVariantPrice(p, selectedColor, selectedPackaging, selectedSize)){
    const base = getVariantPrice(p, selectedColor, selectedPackaging, selectedSize);
    const one = printChargeFor(p);
    priceEl.textContent = formatPrice(base + one);
    chipEl.textContent = p.fixedDesign ? (printLabelFor(p) + " printed") : (one > 0 ? "1 printed side included" : "Printing included");
    chipEl.style.display = "";
    noteEl.textContent = one > 0 ? `Product ${formatPrice(base)} + printing ${formatPrice(one)}. Delivery is extra.` : "Delivery is extra.";
    if (oldEl && p.oldPrice){ oldEl.textContent = formatPrice(p.oldPrice + one); oldEl.style.display = "inline"; }
  } else {
    priceEl.textContent = "Price coming soon";
    chipEl.style.display = "none";
    noteEl.textContent = "";
    if (oldEl) oldEl.style.display = "none";
  }
  updateBreakdown();
  const status = document.getElementById("pd-status");
  if (status){
    status.textContent = orderable ? "" : (isVariantAvailable(p, selectedColor, selectedSize)
      ? "This option can't be ordered yet."
      : `Size ${selectedSize} is not available in ${selectedColor}.`);
    status.style.display = orderable ? "none" : "";
  }
  // No checkout for a colour/size that is unavailable or has no valid retail price
  ["add-to-cart-btn", "buy-now-btn"].forEach(id => {
    const b = document.getElementById(id);
    if (b){ b.disabled = !orderable; b.setAttribute("aria-disabled", String(!orderable)); }
  });
}

/* Price breakdown shown above the order buttons. Every figure comes from the same data the cart uses:
   the variant price table, the per-side print prices on the product, and the shipping constants. */
function updateBreakdown(){
  const p = currentProduct;
  const box = document.getElementById("pd-breakdown");
  if (!p || !box) return;
  const qty = Math.max(1, Number((document.getElementById("pd-qty") || {}).value) || 1);
  const valid = hasValidVariantPrice(p, selectedColor, selectedPackaging, selectedSize);
  if (!valid){
    box.innerHTML = '<h3>Your price</h3><p class="pdb-sub">Price coming soon for this option.</p>';
    return;
  }
  const base = getVariantPrice(p, selectedColor, selectedPackaging, selectedSize);
  const sides = (p.sides || []).filter(s => s.price > 0);
  const one = printChargeFor(p);
  const firstSide = sides.length ? (sides.find(s => s.id === "front") || sides[0]) : null;
  const item = base + one;
  const desc = [selectedColor, selectedSize, selectedPackaging].filter(Boolean).join(", ");
  const rows = [
    `<div class="pdb-line"><div><b>Product</b>${desc ? `<small>${desc}</small>` : ""}</div><span>${formatPrice(base)}</span></div>`,
    one > 0
      ? `<div class="pdb-line"><div><b>Printing</b><small>${p.fixedDesign ? printLabelFor(p) : "1 side (" + firstSide.label + ")"}</small></div><span>+ ${formatPrice(one)}</span></div>`
      : `<div class="pdb-line"><div><b>Printing</b><small>Included in the price</small></div><span class="pdb-free">Included</span></div>`
  ].join("");
  const extras = (sides.length > 1 && !p.fixedDesign)
    ? `<p class="pdb-extra"><b>Printing more sides?</b> Each extra side adds: ${sides.filter(s => s !== firstSide).map(s => `${s.label} ${formatPrice(s.price)}`).join(", ")}. You choose the sides in the design editor.</p>`
    : "";
  const itemsTotal = item * qty;
  const qtyRow = qty > 1
    ? `<div class="pdb-line pdb-qty"><div><b>${qty} items</b><small>${formatPrice(item)} each</small></div><span>${formatPrice(itemsTotal)}</span></div>`
    : "";
  box.innerHTML = `
    <h3>Your price</h3>
    <p class="pdb-sub">Updates as you choose your options above.</p>
    <div class="pdb-lines">${rows}</div>
    <div class="pdb-sum"><span>${qty > 1 ? "Price per item" : "Item price"}</span><strong>${formatPrice(item)}</strong></div>
    ${qtyRow}
    ${extras}
    <div class="pdb-ship">
      <div class="pdb-ship-head">Plus delivery (once per order)</div>
      <div class="pdb-ship-opts single">
        <div><b>Delivery</b><span>${formatPrice(SHIPPING_FEE)}</span></div>
      </div>
    </div>
    <div class="pdb-final"><span>You pay (online payment)</span><strong>${formatPrice(itemsTotal + SHIPPING_FEE)}</strong></div>
    <p class="pdb-note">Cash on Delivery adds ${formatPrice(COD_FEE)} per order. Your final total is confirmed at checkout.</p>`;
}

function selectColor(color){
  selectedColor = color;
  // Keep the selected size if it exists in this colour, otherwise move to the first size that does
  if (!isSizeOrderable(currentProduct, color, selectedSize)){
    selectedSize = firstOrderableSize(currentProduct, color) || selectedSize;
  }
  renderPackaging();
  renderSizes();
  updatePrice();
  document.querySelectorAll("#pd-colors .swatch").forEach(sw => {
    const on = sw.dataset.color === color;
    sw.classList.toggle("selected", on);
    sw.setAttribute("aria-pressed", String(on));
  });
  if (currentProduct.designMockups) setDesignGallery(color);
  // Show that color's photo (products without per-color photos keep their current image)
  if (currentProduct.colorImages && currentProduct.colorImages[color]){
    const src = currentProduct.colorImages[color];
    document.getElementById("gallery-main-img").src = src;
    document.querySelectorAll("#gallery-thumbs button").forEach(b => {
      b.classList.toggle("active", b.dataset.src === src);
    });
  }
}

function handleAddToCart(buyNow){
  const p = currentProduct;
  if (p.fixedDesign){ handleFixedDesignAdd(buyNow); return; }
  // Required selections + availability + valid retail price before anything reaches the cart
  if (!selectedColor || !selectedSize || !isVariantOrderable(p, selectedColor, selectedPackaging, selectedSize)){
    showToast(selectedColor && selectedSize ? `Size ${selectedSize} is not available in ${selectedColor}` : "Please choose a colour and size");
    return;
  }
  const qty = Number(document.getElementById("pd-qty").value) || 1;
  addToCart({
    id: p.id,
    name: p.name,
    image: getColorImage(p, selectedColor),
    price: getVariantPrice(p, selectedColor, selectedPackaging, selectedSize),
    color: selectedColor,
    size: selectedSize,
    packaging: selectedPackaging,
    orientation: selectedOrientation,
    customText: "",
    customDesign: null,
    designHelp: true,   // explicit "Design It for Me" request: the design is agreed with the customer on WhatsApp
    designPreview: null,
    qty: qty
  });
  showToast(`${p.name} added to cart with a design help request`);
  if (buyNow){
    window.location.href = "checkout.html";
  }
}

function renderRelated(p){
  const wrap = document.getElementById("related-grid");
  if (!wrap) return;
  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  const fallback = related.length ? related : PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
  if (!fallback.length){
    const sec = wrap.closest("section");
    if (sec) sec.style.display = "none";
    return;
  }
  wrap.innerHTML = fallback.map(productCardHTML).join("");
  bindWishlistButtons(wrap);
  // These cards are added after the page's first reveal pass, so without this they stay at opacity 0.
  observeReveal(wrap);
}

/* ---------- SEO helpers ---------- */

// Set the content of a <meta id="..."> tag already present in the page head.
function setMetaContent(id, content){
  const tag = document.getElementById(id);
  if (tag) tag.setAttribute("content", content);
}

// Set (or create) a <meta property="..."> tag that has no fixed id in the HTML - used for
// og:url, which is different on every load and so isn't hardcoded into product.html.
function setMetaTag(property, content){
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag){
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

// Resolve a project-relative asset path (e.g. "assets/products/tee-plain-white.webp")
// to an absolute URL, since Open Graph and JSON-LD image URLs must be absolute.
function absoluteAssetURL(relativePath){
  return new URL(relativePath, window.location.href).href;
}

// Canonical URL: every product has its own page, e.g. /custom-printed-classic-cotton-t-shirt.html (product.html?id=<id> still works and points here).
function canonicalURL(p){
  return window.location.origin + "/" + gfxProductURL(p);
}

// Build and inject (or update) the Product JSON-LD schema for the currently loaded product.
function injectProductSchema(p, seo, metaDesc){
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": seo.h1 || p.name,
    "description": metaDesc,
    "image": [absoluteAssetURL(seo.ogImage || p.image)],
    "brand": { "@type": "Brand", "name": "GfxPrints" },
    "category": p.category
  };
  // Ratings only for products that really have them
  if (!seo.hideRatings && p.rating != null){
    schema.aggregateRating = { "@type": "AggregateRating", "ratingValue": String(p.rating), "reviewCount": String(p.reviews) };
  }
  // Offer data only from real, valid retail prices and orderable variants
  const orderable = [];
  p.colors.forEach(c => p.sizes.forEach(s => {
    if (!isVariantAvailable(p, c, s)) return;
    (getPackagingsFor(p, s) || [null]).forEach(pk => {
      if (hasValidVariantPrice(p, c, pk, s)) orderable.push(getVariantPrice(p, c, pk, s));
    });
  }));
  if (orderable.length){
    let lo = Math.min(...orderable), hi = Math.max(...orderable);
    // A ready-made design is sold printed: lowest price = one side, highest = front and back
    if (p.fixedDesign){
      const sd = (p.sides || []).map(x => x.price);
      if (sd.length){ lo += Math.min(...sd); hi += sd.reduce((a, b) => a + b, 0); }
    }
    schema.offers = lo === hi
      ? { "@type": "Offer", "url": canonicalURL(p), "priceCurrency": "PKR", "price": String(lo), "itemCondition": "https://schema.org/NewCondition" }
      : { "@type": "AggregateOffer", "url": canonicalURL(p), "priceCurrency": "PKR", "lowPrice": String(lo), "highPrice": String(hi), "offerCount": String(orderable.length), "itemCondition": "https://schema.org/NewCondition" };
  }
  let script = document.getElementById("product-schema");
  if (!script){
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "product-schema";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

document.addEventListener("DOMContentLoaded", initProductPage);


/* Ready-made design products: the colour / size / orientation / packaging chosen on this page open
   pre-selected in the Design Studio (customize.html?...&color=...&size=...). */
function initDesignChoices(btn){
  const p = currentProduct;
  const routes = document.getElementById("pd-routes");
  if (routes && !document.getElementById("pd-design-choices-note")){
    const note = document.createElement("p");
    note.id = "pd-design-choices-note";
    note.className = "pd-routes-note";
    note.textContent = "Choose your colour, size and options above. They open ready in the Design Studio, where you can still change the design and name.";
    routes.insertBefore(note, routes.firstChild);
  }
  const sync = () => {
    const q = new URLSearchParams();
    if (selectedColor) q.set("color", selectedColor);
    if (selectedSize) q.set("size", selectedSize);
    if (selectedOrientation) q.set("orientation", selectedOrientation);
    if (selectedPackaging) q.set("packaging", selectedPackaging);
    btn.href = customizeURL(currentProduct.id) + "&" + q.toString();
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("#pd-colors, #pd-sizes, #pd-orientation, #pd-packaging")) setTimeout(sync, 0);
  });
  sync();
}


/* Ready-made design mugs: the main photo and the 3 thumbnails follow the chosen colour.
   The view the customer was looking at (handle left / handle right / front) stays selected when the colour changes. */
let designViewIndex = 0;
function setDesignGallery(color){
  const p = currentProduct;
  const m = p.designMockups && p.designMockups[color];
  if (!m) return;
  const views = [
    { src: m.left, label: "Handle on the left" },
    { src: m.right, label: "Handle on the right" },
    { src: m.front, label: "Front view" },
    { src: m.back, label: "Back view" }
  ].filter(v => v.src);   // hoodies have one view (front, or back for a back-print design)
  const kindWord = p.designKind || "mug";
  const mainImg = document.getElementById("gallery-main-img");
  const thumbsWrap = document.getElementById("gallery-thumbs");
  mainImg.parentElement.classList.add("gallery-tall");
  thumbsWrap.classList.remove("many");
  const show = (i) => {
    designViewIndex = i;
    mainImg.src = views[i].src;
    mainImg.alt = p.name + " on a " + color + " " + kindWord + ", " + views[i].label.toLowerCase();
    thumbsWrap.querySelectorAll("button").forEach((b, k) => b.classList.toggle("active", k === i));
  };
  thumbsWrap.innerHTML = views.length < 2 ? "" : views.map((v, i) => `
    <button type="button" data-src="${v.src}" aria-label="${v.label}">
      <img src="${v.src}" alt="" loading="lazy">
    </button>`).join("");
  thumbsWrap.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => show(i)));
  show(designViewIndex);
}


/* ---------- Fixed-design products (ready-made, the design cannot be changed) ----------
   The customer chooses where it is printed (front, back or both), then orders it as it is.
   The cart item carries the artwork as its print file, one file per printed side. */
function initFixedDesign(){
  const p = currentProduct;
  const sideBy = (id) => (p.sides || []).find(s => s.id === id);
  const f = sideBy("front"), b = sideBy("back");
  const only = (p.sides || []).length === 1 ? p.sides[0] : null;   // printed on one side only: nothing to choose
  if (only) selectedPrint = only.id;
  else if (!f || !b) return;
  const opts = only ? [] : [
    { id: "front", label: "Front", price: f.price },
    { id: "back", label: "Back", price: b.price },
    { id: "both", label: "Front + Back", price: f.price + b.price }
  ];
  // Print side choice, placed after Quantity and before the price breakdown
  const breakdown = document.getElementById("pd-breakdown");
  if (breakdown && !only && !document.getElementById("pd-print-block")){
    const block = document.createElement("div");
    block.className = "option-block";
    block.id = "pd-print-block";
    block.innerHTML = `<h4>Print side</h4>
      <div class="size-pills" id="pd-print" role="radiogroup" aria-label="Print side">${opts.map((o, i) => `
        <button type="button" class="pill${i === 0 ? " selected" : ""}" role="radio" aria-checked="${i === 0}" data-print="${o.id}">${o.label} <small>(+${formatPrice(o.price)})</small></button>`).join("")}
      </div>
      <p class="pd-routes-note" style="margin-top:8px;">The same design is printed on the side you choose. The design cannot be changed.</p>`;
    breakdown.parentNode.insertBefore(block, breakdown);
    block.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
      selectedPrint = btn.dataset.print;
      block.querySelectorAll("button").forEach(x => {
        const on = x === btn;
        x.classList.toggle("selected", on);
        x.setAttribute("aria-checked", String(on));
      });
      updatePrice();
    }));
  }
  // Order buttons instead of Customize / Design It for Me
  const routes = document.getElementById("pd-routes");
  if (routes){
    const bulk = routes.querySelector(".pd-routes-bulk");
    routes.innerHTML = `
      <div class="pd-actions pd-two">
        <button type="button" id="add-to-cart-btn" class="btn btn-primary">Add to Cart</button>
        <button type="button" id="buy-now-btn" class="btn btn-outline">Buy Now</button>
      </div>`;
    if (bulk) routes.appendChild(bulk);
  }
  updatePrice();
  if (p.fixedDesign.lazy){
    // Big print file: do not download it just for opening the page. Start as soon as the customer
    // picks an option (colour, size, quantity, print side) or presses Add to Cart / Buy Now.
    const startOnIntent = (e) => {
      if (e.target.closest && e.target.closest(".option-block, #add-to-cart-btn, #buy-now-btn")){
        document.removeEventListener("click", startOnIntent, true);
        preloadFixedArt(selectedColor);
      }
    };
    document.addEventListener("click", startOnIntent, true);
  } else {
    // Start loading the artwork a moment after the page is shown, so it does not slow down the photos
    setTimeout(() => preloadFixedArt(selectedColor), 400);
  }
}

// The artwork file is large, so it is fetched in the background as soon as the page opens and saved once.
// Add to Cart then only has to wait for something that is already done.
// Some designs use a second ink for light colours (fixedDesign.artLight), so the art depends on the chosen colour.
function fixedArtFor(p, color){
  const f = p.fixedDesign;
  return (f.artLight && f.lightColors.indexOf(color) !== -1) ? { url: f.artLight, key: "fixed-" + p.id + "-light" } : { url: f.art, key: "fixed-" + p.id };
}
const fixedArtPromises = {};
function preloadFixedArt(color){
  const p = currentProduct;
  const a = fixedArtFor(p, color || selectedColor);
  if (!fixedArtPromises[a.key]){
    fixedArtPromises[a.key] = fetch(a.url)
      .then(res => res.ok ? res.blob() : null)
      .then(async blob => {
        if (!blob) return null;
        const saved = await GfxFiles.put(a.key, blob);
        return { blob: blob, key: a.key, saved: saved };
      })
      .catch(() => null);   // e.g. site opened as plain files: the order still works without the file
  }
  return fixedArtPromises[a.key];
}

// Puts the item in the cart. Each printed side gets a print file entry (the same artwork).
let fixedAddBusy = false;
async function handleFixedDesignAdd(buyNow){
  const p = currentProduct;
  if (fixedAddBusy) return;
  if (!selectedColor || !selectedSize || !isVariantOrderable(p, selectedColor, selectedPackaging, selectedSize)){
    showToast(selectedColor && selectedSize ? `Size ${selectedSize} is not available in ${selectedColor}` : "Please choose a colour and size");
    return;
  }
  fixedAddBusy = true;
  const btns = [document.getElementById("add-to-cart-btn"), document.getElementById("buy-now-btn")].filter(Boolean);
  const oldText = btns.map(x => x.textContent);
  btns.forEach(x => { x.disabled = true; });
  (buyNow ? btns[1] : btns[0]).textContent = buyNow ? "Please wait…" : "Adding…";
  try {
    // The artwork becomes the print file. If the browser cannot read it, the order still goes in:
    // the design is named in the order and the print file is not attached.
    const art = await preloadFixedArt(selectedColor);
    const sides = fixedPrintSides(p);
    const files = [];
    for (const sd of sides){
      const rec = { id: sd.id, label: sd.label, mime: "image/png" };
      if (art){
        rec.key = art.key;
        if (!art.saved && art.blob.size < 1.2e6) rec.dataUrl = await blobToDataUrl(art.blob);
      }
      files.push(rec);
    }
    const base = getVariantPrice(p, selectedColor, selectedPackaging, selectedSize);
    const mock = p.designMockups && p.designMockups[selectedColor];
    const qty = Number(document.getElementById("pd-qty").value) || 1;
    addToCart({
      id: p.id,
      name: p.name,
      templateId: "fixed-" + p.id,
      templateName: p.name,
      image: mock ? (mock.front || mock.back) : getColorImage(p, selectedColor),
      price: base + printChargeFor(p),
      basePrice: base,
      color: selectedColor,
      size: selectedSize,
      packaging: selectedPackaging,
      orientation: selectedOrientation,
      customText: "Print: " + printLabelFor(p),
      customDesign: { id: "fixed-" + p.id + "-" + selectedPrint },   // same order merges into one cart line
      designPreview: mock ? (mock.front || mock.back) : null,
      designFiles: files,
      qty: qty
    });
    showToast(`${p.name} added to cart`);
    if (buyNow) window.location.href = "checkout.html";
  } catch (err){
    console.error("Add to cart failed", err);
    showToast("Something went wrong. Please try again");
  } finally {
    fixedAddBusy = false;
    btns.forEach((x, i) => { x.disabled = false; x.textContent = oldText[i]; });
  }
}

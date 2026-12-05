/* =========================================================
   GfxPrints - Product data
   Edit this array to add, remove, or update products. Every
   page (shop, home, product detail, search) reads from here.
   ========================================================= */

/* Small (480px) copy of a product photo for cards and thumbnails.
   Full-size files stay in assets/products/ for the product page; the small
   ones live in assets/products/sm/ with the same file name. */
function gfxThumb(src){
  return typeof src === "string"
    ? src.replace(/^(assets\/products\/)([^\/?#]+\.webp)/, "$1sm/$2")
    : src;
}

const PRODUCTS = [
  {
    id: 1,
    name: "Custom Printed Classic Cotton T-Shirt",
    seoTitle: "Custom Printed Cotton T-Shirt Pakistan | GfxPrints",
    seo: {
      h1: "Custom Printed Classic Cotton T-Shirt",
      metaTitle: "Custom Printed Cotton T-Shirt Pakistan | GfxPrints",
      metaDescription: "Design your own cotton T-shirt in Pakistan. Add text, artwork or a logo to a soft, breathable 100% cotton tee in your favourite colour. Printed to order.",
      breadcrumbName: "Custom Printed Classic Cotton T-Shirt",
      targetKeyword: "Custom printed cotton T-shirt",
      keywords: "custom printed cotton T-shirt, personalised cotton T-shirt, custom logo T-shirt, T-shirt printing Pakistan",
      suggestedURL: "/custom-printed-classic-cotton-t-shirt/",
      ogImage: "assets/products/tee-plain-white.webp",
      imageAltBase: "Custom printed classic cotton T-shirt",
      // Customer page shows no ratings/reviews and no site-wide delivery/returns copy for this product.
      hideRatings: true,
      hideShippingReturns: true,
      featuresHTML:
        "<p style=\"margin:0 0 10px;\">Turn your ideas into a T-shirt you’ll love wearing. Personalise your classic cotton T-shirt with your favourite artwork, a meaningful message, or your business logo.</p>" +
        "<p style=\"margin:0 0 10px;\">Made from 100% cotton, this lightweight T-shirt feels soft and breathable. Its comfortable everyday fit makes it a versatile choice for casual outfits, personalised gifts, events, and business merchandise.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4>" +
        "<ul style=\"margin:0 0 10px;padding-left:18px;\">" +
        "<li>Material: 100% cotton</li>" +
        "<li>Fabric weight: 150–160 GSM</li>" +
        "<li>Fit: Comfortable everyday fit</li>" +
        "<li>Pre-shrunk fabric to help reduce shrinkage</li>" +
        "<li>Side-seamed construction to help maintain its shape</li>" +
        "<li>Shoulder-to-shoulder taping for added support</li>" +
        "<li>Blank T-shirt sourced from Pakistan</li>" +
        "</ul>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Printing</h4>" +
        "<p style=\"margin:0 0 10px;\">Rs. 200 per side.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Made to Order</h4>" +
        "<p style=\"margin:0 0 10px;\">Your custom T-shirt is made after you place your order. Please allow time for production before dispatch. Making each product on demand helps reduce overproduction.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Material Notice</h4>" +
        "<p style=\"margin:0 0 10px;\">These T-shirts are manufactured using leftover fabric materials. Slight variations in appearance and quality may occur between items.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Additional Information</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0;font-size:0.9rem;\">" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Weight</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">0.3 kg</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;font-weight:600;\">Dimensions</td><td style=\"padding:5px 0;\">47 × 31 × 2 cm</td></tr>" +
        "</table>",
      materials: "100% cotton, 150–160 GSM, pre-shrunk fabric. Blank T-shirt sourced from Pakistan.",
      faq: [
        { q: "What material is this T-shirt made from?", a: "It is made from 100% cotton with a fabric weight of 150–160 GSM." },
        { q: "Can I add my own design or logo?", a: "Yes. You can personalise your T-shirt with artwork, text, or a logo using the available customization options." },
        { q: "Which colours are available?", a: "Black, Navy, White, Mustard, Beige, Brown, and Sky Blue. Availability depends on your selected size." },
        { q: "Is this T-shirt made to order?", a: "Yes. Your T-shirt is prepared after you place your order, so please allow time for production before dispatch." }
      ]
    },
    category: "T-Shirts",
    // variantCosts = POD price per size; profitPercent (now 0) and baseAdd are added on top (computed into variantPrices),
    // same rule as the hoodie, mug, tote and frame. S/M/L = 650, XL/XXL = 700, plus Rs. 300 = 950 / 1,000.
    priceBy: "size",
    profitPercent: 0,
    baseAdd: 300,   // Rs. 300 added to every base price (no percentage markup)
    variantCosts: { "S|": 650, "M|": 650, "L|": 650, "XL|": 700, "XXL|": 700 },
    price: 950,
    oldPrice: null,
    // Per-colour sizes that cannot be ordered. Black M and L stay unavailable until the supplier confirms them.
    unavailable: { "Black": ["M", "L"] },
    namedSwatches: true,
    rating: null,
    reviews: 0,
    image: "assets/products/tee-main-light-blue.webp",
    // First photo on the product page (before a color is picked); also the first gallery thumbnail
    heroImage: "assets/products/tee-main-light-blue.webp",
    // One photo per color: the customize + product pages swap the preview when a color is picked.
    colorImages: {
      "White":    "assets/products/tee-plain-white.webp",
      "Black":    "assets/products/tee-plain-black.webp",
      "Navy":     "assets/products/tee-plain-navy.webp",
      "Sky Blue": "assets/products/tee-plain-sky-blue.webp",
      "Mustard":  "assets/products/tee-plain-mustard.webp",
      "Beige":    "assets/products/tee-plain-beige.webp",
      "Brown":    "assets/products/tee-plain-brown.webp"
    },
    // Dedicated Design Studio mockups (customize.html) - front/back per color.
    frontColorImages: {
      "White":    "assets/products/tee-front-white.webp",
      "Black":    "assets/products/tee-front-black.webp",
      "Navy":     "assets/products/tee-front-navy.webp",
      "Sky Blue": "assets/products/tee-front-skyblue.webp",
      "Mustard":  "assets/products/tee-front-mustard.webp",
      "Beige":    "assets/products/tee-front-beige.webp",
      "Brown":    "assets/products/tee-front-brown.webp"
    },
    backColorImages: {
      "White":    "assets/products/tee-back-white.webp",
      "Black":    "assets/products/tee-back-black.webp",
      "Navy":     "assets/products/tee-back-navy.webp",
      "Sky Blue": "assets/products/tee-back-skyblue.webp",
      "Mustard":  "assets/products/tee-back-mustard.webp",
      "Beige":    "assets/products/tee-back-beige.webp",
      "Brown":    "assets/products/tee-back-brown.webp"
    },
    // Dashed print guide in the Design Studio, as % insets of the preview (top right bottom left)
    printArea: "30% 27% 26% 27%",
    gallery: [
      "assets/products/tee-plain-white.webp",
      "assets/products/tee-plain-black.webp",
      "assets/products/tee-plain-navy.webp",
      "assets/products/tee-plain-sky-blue.webp",
      "assets/products/tee-plain-mustard.webp",
      "assets/products/tee-plain-beige.webp",
      "assets/products/tee-plain-brown.webp"
    ],
    description: "Create a T-shirt that reflects your style. Add your own design, text, or logo to a soft, breathable 100% cotton T-shirt with a comfortable everyday fit.",
    tags: ["shirt", "t-shirt", "tee", "apparel", "custom", "cotton", "classic", "personalised"],
    colors: ["White", "Black", "Navy", "Sky Blue", "Mustard", "Beige", "Brown"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    // Print Sides - customer prices = supplier cost, no markup (front/back Rs. 200). A side is charged only once the
    // customer adds a design to it. Do not charge for printing that turns out to be included in the base price.
    // No right sleeve is offered. Left sleeve stays in unofferedOptions below
    // until the included print placement is confirmed (the Design Studio also has no mockup for them yet).
    sides: [
      { id: "front", label: "Front", sublabel: "Front side design", price: 200, dims: '175" × 280"', view: "garment", printArea: "30% 27% 26% 27%" },
      { id: "back", label: "Back", sublabel: "Back design", price: 200, dims: '185" × 282"', view: "garment", printArea: "25% 25% 21% 25%" }
    ],
    // Customer prices (supplier cost, no markup) for options that are NOT offered yet. Not read by any page.
    unofferedOptions: { leftSleeve: 75 },
    customizable: true
  },
  {
    id: 2,
    name: "Personalized Ceramic Mug",
    seoTitle: "Custom Printed Ceramic Mug Pakistan | GfxPrints",
    seo: {
      breadcrumbName: "Custom Ceramic Mug",
      ogImage: "assets/products/mug-white.webp",
      imageAltBase: "Custom white ceramic mug with colored inside and handle",
      metaDescription: "Design your own custom ceramic mug in Pakistan. 11 oz mug with a coloured rim, inside and handle and a white print area all around. Made on demand.",
      featuresHTML:
        "<p style=\"margin:0 0 10px;\">This sturdy white ceramic mug has a colorful inside and a white print area all around the mug. Choose from vibrant color options and create your own unique design.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4>" +
        "<ul style=\"margin:0 0 10px;padding-left:18px;\">" +
        "<li>Ceramic</li>" +
        "<li>11 oz mug</li>" +
        "<li>White print area all around the mug</li>" +
        "<li>Colored rim, inside, and handle</li>" +
        "<li>Blank product sourced from Pakistan</li>" +
        "</ul>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Colors</h4>" +
        "<p style=\"margin:0 0 10px;\">White, Red, Orange, Light Blue, Royal Blue, Pink, Purple, Light Green, and Black.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Packaging</h4>" +
        "<p style=\"margin:0 0 10px;\">Choose Bubble Wrap or Premium Packaging when you order.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Print Sides</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 6px;font-size:0.9rem;\">" +
        "<tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Option</th><th style=\"text-align:left;padding:5px 0;border-bottom:1px solid var(--line);\">Price</th></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Front</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 200</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Left</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 200</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;\">Right</td><td style=\"padding:5px 0;\">Rs. 200</td></tr>" +
        "</table>" +
        "<p style=\"margin:0 0 10px;\">A side is only charged when you add a design to it.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Mug Price</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\">" +
        "<tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Color</th><th style=\"text-align:left;padding:5px 8px;border-bottom:1px solid var(--line);\">Bubble Wrap</th><th style=\"text-align:left;padding:5px 0;border-bottom:1px solid var(--line);\">Premium Packaging</th></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">White</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 850</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,050</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Red</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Orange</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Light Blue</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Royal Blue</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Pink</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Purple</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Light Green</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Black</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 900</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,100</td></tr>" +
        "</table>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Made on Demand</h4>" +
        "<p style=\"margin:0 0 10px;\">This product is made on demand. No minimums.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Details</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\">" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Material</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Ceramic</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Size</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">11 oz</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Height</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">4\u2033</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Diameter</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">4\u2033</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Weight</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">0.5 kg</td></tr>" +
        "" +
        "<tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;\">Packaging</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Bubble Wrap, Premium Packaging</td></tr>" +
        "<tr><td style=\"padding:5px 8px 5px 0;font-weight:600;\">Print Area</td><td style=\"padding:5px 0;\">White, all around the mug</td></tr>" +
        "</table>",
      materials: "Ceramic, 11 oz. Height 4\u2033, diameter 4\u2033. White print area with a colored rim, inside, and handle. Blank product sourced from Pakistan.",
      faq: [
        { q: "What size is the mug?", a: "It is an 11 oz ceramic mug, 4\u2033 in height and 4\u2033 in diameter." },
        { q: "Where can my design be printed?", a: "The mug has a white print area all around, so your design can wrap around the mug." },
        { q: "What color options are there?", a: "The rim, inside, and handle come in vibrant colors: Red, Orange, Light Blue, Royal Blue, Pink, Purple, Light Green, and Black. You can also choose the all-white mug." },
        { q: "Can I print on more than one side?", a: "Yes. You can add a design to the Front, Left, or Right of the mug (Rs. 200 each). You only pay for the sides you use." },
        { q: "What packaging options are available?", a: "You can choose Bubble Wrap or Premium Packaging. Premium Packaging adds Rs. 200 to the price." },
        { q: "Is there a minimum order?", a: "No. This product is made on demand, with no minimums." }
      ]
    },
    category: "Mugs",
    // variantCosts = product price per color + packaging. The selling price adds profitPercent
    // on top (computed into variantPrices right after this array). Change profitPercent to
    // change the margin. price = starting price (White · Bubble Wrap) shown as "From".
    profitPercent: 0,
    baseAdd: 300,   // Rs. 300 added to every base price (no percentage markup)
    price: 850,
    oldPrice: null,
    packagings: ["Bubble Wrap", "Premium Packaging"],
    variantCosts: {
      "White|Bubble Wrap": 550,
      "White|Premium Packaging": 750,
      "Red|Bubble Wrap": 600,
      "Red|Premium Packaging": 800,
      "Orange|Bubble Wrap": 600,
      "Orange|Premium Packaging": 800,
      "Light Blue|Bubble Wrap": 600,
      "Light Blue|Premium Packaging": 800,
      "Royal Blue|Bubble Wrap": 600,
      "Royal Blue|Premium Packaging": 800,
      "Pink|Bubble Wrap": 600,
      "Pink|Premium Packaging": 800,
      "Purple|Bubble Wrap": 600,
      "Purple|Premium Packaging": 800,
      "Light Green|Bubble Wrap": 600,
      "Light Green|Premium Packaging": 800,
      "Black|Bubble Wrap": 600,
      "Black|Premium Packaging": 800
    },
    rating: null,
    reviews: 0,
    image: "assets/products/mug-valentine-mockup.webp",
    // One photo per color: the customize + product pages swap the preview when a color is picked.
    // "White" is the all-white mug; every other color is the handle + inside of the mug.
    colorImages: {
      "White":       "assets/products/mug-white.webp",
      "Red":         "assets/products/mug-red.webp",
      "Orange":      "assets/products/mug-orange.webp",
      "Light Blue":  "assets/products/mug-light-blue.webp",
      "Royal Blue":  "assets/products/mug-royal-blue.webp",
      "Pink":        "assets/products/mug-pink.webp",
      "Purple":      "assets/products/mug-purple.webp",
      "Light Green": "assets/products/mug-light-green.webp",
      "Black":       "assets/products/mug-black.webp"
    },
    // The printable body of every mug is white, so the Design Studio should never
    // treat these colors as a dark surface (default text color, print-guide line).
    lightBody: true,
    // Design Studio photos per Print Side and color (Left = handle on the left, Right = handle
    // on the right, Front = handle out of view).
    sideColorImages: {
      front: {
        "White": "assets/products/mug-front-white.webp",
        "Red": "assets/products/mug-front-red.webp",
        "Orange": "assets/products/mug-front-orange.webp",
        "Light Blue": "assets/products/mug-front-light-blue.webp",
        "Royal Blue": "assets/products/mug-front-royal-blue.webp",
        "Pink": "assets/products/mug-front-pink.webp",
        "Purple": "assets/products/mug-front-purple.webp",
        "Light Green": "assets/products/mug-front-light-green.webp",
        "Black": "assets/products/mug-front-black.webp"
      },
      left: {
        "White": "assets/products/mug-white.webp",
        "Red": "assets/products/mug-red.webp",
        "Orange": "assets/products/mug-orange.webp",
        "Light Blue": "assets/products/mug-light-blue.webp",
        "Royal Blue": "assets/products/mug-royal-blue.webp",
        "Pink": "assets/products/mug-pink.webp",
        "Purple": "assets/products/mug-purple.webp",
        "Light Green": "assets/products/mug-light-green.webp",
        "Black": "assets/products/mug-black.webp"
      },
      right: {
        "White": "assets/products/mug-right-white.webp",
        "Red": "assets/products/mug-right-red.webp",
        "Orange": "assets/products/mug-right-orange.webp",
        "Light Blue": "assets/products/mug-right-light-blue.webp",
        "Royal Blue": "assets/products/mug-right-royal-blue.webp",
        "Pink": "assets/products/mug-right-pink.webp",
        "Purple": "assets/products/mug-right-purple.webp",
        "Light Green": "assets/products/mug-right-light-green.webp",
        "Black": "assets/products/mug-right-black.webp"
      }
    },
    // Print Sides - the Design Studio shows one card per side. The price is added only once a
    // design is placed on that side.
    // Print sides: customer price = supplier cost = 200 per side (no markup).
    sides: [
      { id: "front", label: "Front", sublabel: "Front side design", price: 200, view: "garment", printArea: "28.8% 25.8% 27.8% 25.6%" },
      { id: "left", label: "Left", price: 200, view: "garment", printArea: "28.8% 11.9% 27.8% 47.5%" },
      { id: "right", label: "Right", price: 200, view: "garment", printArea: "28.8% 47.7% 27.8% 11.9%" }
    ],
    gallery: [
      "assets/products/mug-white.webp",
      "assets/products/mug-red.webp",
      "assets/products/mug-orange.webp",
      "assets/products/mug-light-blue.webp",
      "assets/products/mug-royal-blue.webp",
      "assets/products/mug-pink.webp",
      "assets/products/mug-purple.webp",
      "assets/products/mug-light-green.webp",
      "assets/products/mug-black.webp"
    ],
    description: "A sturdy white ceramic mug with a colorful inside and a white print area all around. Choose your color, add your own design, and we make it on demand.",
    tags: ["mug", "ceramic", "coffee", "gift"],
    colors: ["White", "Red", "Orange", "Light Blue", "Royal Blue", "Pink", "Purple", "Light Green", "Black"],
    sizes: ["11oz"],
    customizable: true
  },
  {
    id: 4,
    name: "Custom Wooden Framed Poster",
    seoTitle: "Custom Wooden Framed Poster Pakistan | GfxPrints",
    seo: {
      h1: "Custom Wooden Framed Poster - Personalized Photo & Art Print | GfxPrints",
      metaDescription: "Create a custom wooden framed poster with your favorite photo, artwork, or design. Choose your size and orientation for personalized wall art by GfxPrints.",
      breadcrumbName: "Custom Wooden Framed Poster",
      targetKeyword: "Custom Wooden Framed Poster",
      keywords: "Personalized Wooden Frame, Custom Photo Frame, Personalized Framed Poster, Custom Wall Art, Photo Frame Printing, Custom Poster Printing",
      suggestedURL: "/custom-wooden-framed-poster/",
      ogImage: "assets/products/photo-frame-mockup.jpg",
      imageAlt: "Custom wooden framed poster with personalized photo print - GfxPrints",
      featuresHTML:
        "<p style=\"margin:0 0 10px;\">Turn your favorite photo, artwork, quote, or design into beautiful wall decor with our Custom Wooden Framed Poster. Printed on premium semi gloss paper and finished with a stylish wooden frame, it’s a simple way to create personalized decor or a meaningful gift.</p>" +
        "<p style=\"margin:0 0 10px;\">Upload your design, choose your size and orientation, and we’ll print and frame it for you.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4>" +
        "<ul style=\"margin:0 0 10px;padding-left:18px;\"><li><strong>Custom Printing</strong> Upload your photo, artwork, quote, or design.</li><li><strong>Premium Semi-Gloss Print</strong> Smooth finish with clear details and vibrant colors.</li><li><strong>170 GSM Paper</strong> Quality paper designed for beautiful indoor prints.</li><li><strong>Wooden Frame</strong> Gives your print a clean and premium appearance.</li><li><strong>Glass-Free Design</strong> Lightweight and easy to handle.</li><li><strong>Ready to Hang</strong> Hanging hardware is included for easy wall display.</li><li><strong>Portrait or Landscape</strong> Choose the orientation that best fits your design.</li><li><strong>Desk Display</strong> Selected sizes can also be placed on a desk or shelf.</li><li><strong>Protective Packaging</strong> Carefully packed to help protect your frame during delivery.</li><li><strong>Made to Order</strong> Each framed poster is created especially for your order.</li></ul>" +
        "<p style=\"margin:0 0 10px;\"><strong>For indoor use only.</strong></p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\"><tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Size</th><th style=\"text-align:left;padding:5px 0;border-bottom:1px solid var(--line);\">Dimensions</th></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">A6</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">9.5 × 15 cm</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">A5</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">12 × 17.5 cm</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">A4</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">21 × 30 cm</td></tr><tr><td style=\"padding:5px 8px 5px 0;\">A3</td><td style=\"padding:5px 0;\">29.7 × 42 cm</td></tr></table>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Choose Your Options</h4>" +
        "<p style=\"margin:0 0 10px;\"><strong>Orientation:</strong> Portrait or Landscape<br><strong>Packaging:</strong> Bubble Wrap Sheet or Premium Box<br><strong>Frame Color:</strong> Dark Brown Wood</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Pricing</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\"><tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Size</th><th style=\"text-align:left;padding:5px 8px;border-bottom:1px solid var(--line);\">Bubble Wrap</th><th style=\"text-align:left;padding:5px 0;border-bottom:1px solid var(--line);\">Premium Box</th></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">A6 - 9.5 × 15 cm</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 800</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,000</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">A5 - 12 × 17.5 cm</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 850</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">Rs. 1,050</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">A4 - 21 × 30 cm</td><td style=\"padding:5px 8px;border-bottom:1px solid var(--line);\">Rs. 1,050</td><td style=\"padding:5px 0;border-bottom:1px solid var(--line);\">N/A</td></tr><tr><td style=\"padding:5px 8px 5px 0;\">A3 - 29.7 × 42 cm</td><td style=\"padding:5px 8px;\">Rs. 1,600</td><td style=\"padding:5px 0;\">N/A</td></tr></table>" +
        "<p style=\"margin:0 0 10px;\">Premium Box packaging is available for A6 and A5 only.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">How to Customize</h4>" +
        "<ol style=\"margin:0 0 10px;padding-left:18px;\"><li>Choose your <strong>frame size</strong>.</li><li>Select <strong>Portrait or Landscape</strong>.</li><li>Choose your preferred <strong>packaging</strong>.</li><li>Upload your photo or design.</li><li>Place your order.</li></ol>" +
        "<p style=\"margin:0 0 10px;\">Your custom design will then be printed, framed, carefully packed, and prepared for delivery.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Perfect for Any Space</h4>" +
        "<p style=\"margin:0 0 10px;\">Create personalized wall art for your <strong>bedroom, living room, office, workspace, or studio</strong>. Custom framed posters also make thoughtful gifts for birthdays, weddings, anniversaries, family memories, and other special occasions.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Please Note</h4>" +
        "<p style=\"margin:0 0 10px;\">Actual printed colors may vary slightly from the colors displayed on your screen. Natural variations may also appear in the wooden frame.</p>" +
        "<p style=\"margin:0 0 10px;\">Because every custom framed poster is <strong>made to order</strong>, production time is required before shipping.</p>",
      materials: "Premium semi-gloss print on 170 GSM paper, in a Dark Brown Wood frame. Glass-free, ready to hang with hanging hardware included. For indoor use only.",
      faq: [
        { q: "What sizes are available?", a: "A6 (9.5 × 15 cm), A5 (12 × 17.5 cm), A4 (21 × 30 cm), and A3 (29.7 × 42 cm)." },
        { q: "Can I choose portrait or landscape?", a: "Yes. Choose Portrait or Landscape, whichever fits your photo or design best." },
        { q: "What is the frame made of?", a: "The poster comes in a Dark Brown Wood frame. Natural variations may appear in the wood." },
        { q: "Does the frame have glass?", a: "No. It is a glass-free design, so it is lightweight and easy to handle." },
        { q: "What paper is used?", a: "Your design is printed on premium semi-gloss 170 GSM paper." },
        { q: "Can I hang it or put it on a desk?", a: "It is ready to hang, and hanging hardware is included. Selected sizes can also be placed on a desk or shelf." },
        { q: "What packaging options are available?", a: "Bubble Wrap Sheet is available for every size. Premium Box is available for A6 and A5." },
        { q: "Is it suitable for outdoor use?", a: "No. The framed poster is for indoor use only." },
        { q: "Is there a minimum order?", a: "No. Every framed poster is made to order, with no minimums." }
      ]
    },
    category: "Photo Frames",
    // variantCosts = price per size + packaging. The selling price adds profitPercent on top
    // (computed into variantPrices right after this array). These are the listed prices, so the
    // no percentage markup. price = starting price (A6 · Bubble Wrap).
    // priceBy: "size" makes the price depend on size + packaging (instead of color + packaging).
    priceBy: "size",
    profitPercent: 0,
    baseAdd: 300,   // Rs. 300 added to every base price (no percentage markup)
    price: 800,
    oldPrice: null,
    // Premium Box is offered for A6 and A5 only; A4 and A3 ship in Bubble Wrap.
    packagings: ["Bubble Wrap", "Premium Box"],
    packagingsBySize: {
      "A6 - 9.5 × 15 cm": ["Bubble Wrap", "Premium Box"],
      "A5 - 12 × 17.5 cm": ["Bubble Wrap", "Premium Box"],
      "A4 - 21 × 30 cm": ["Bubble Wrap"],
      "A3 - 29.7 × 42 cm": ["Bubble Wrap"]
    },
    variantCosts: {
      "A6 - 9.5 × 15 cm|Bubble Wrap": 500,
      "A6 - 9.5 × 15 cm|Premium Box": 700,
      "A5 - 12 × 17.5 cm|Bubble Wrap": 550,
      "A5 - 12 × 17.5 cm|Premium Box": 750,
      "A4 - 21 × 30 cm|Bubble Wrap": 750,
      "A3 - 29.7 × 42 cm|Bubble Wrap": 1300
    },
    orientations: ["Portrait", "Landscape"],
    colorLabel: "Frame Color",
    rating: null,
    reviews: 0,
    image: "assets/products/photo-frame-mockup.webp",
    gallery: [
      "assets/products/photo-frame-mockup.webp"
    ],
    description: "Turn your favorite photo, artwork, quote, or design into wall decor. Premium semi-gloss print in a Dark Brown Wood frame, ready to hang. Choose your size and orientation.",
    tags: ["frame", "poster", "photo", "wall art", "wood", "gift"],
    colors: ["Dark Brown Wood"],
    sizes: ["A6 - 9.5 × 15 cm", "A5 - 12 × 17.5 cm", "A4 - 21 × 30 cm", "A3 - 29.7 × 42 cm"],
    frameStage: true,   // Design Studio shows the wooden frame around the print (see FRAME_LAYOUTS)
    customizable: true
  },
  {
    id: 5,
    name: "Custom Printed Unisex Hoodie",
    seoTitle: "Custom Printed Hoodie Pakistan | Design Your Own | GfxPrints",
    seo: {
      h1: "Custom Printed Unisex Hoodie – Design Your Own Hoodie",
      metaTitle: "Custom Printed Hoodie Pakistan | Personalized Hoodies – GfxPrints",
      metaDescription: "Create your own custom printed unisex hoodie in Pakistan. Personalize it with your logo, artwork, text or design. Soft 240 GSM fabric with multiple colors and sizes available.",
      breadcrumbName: "Custom Printed Unisex Hoodie",
      targetKeyword: "Custom Printed Hoodie Pakistan",
      keywords: "Custom Hoodie Pakistan, Personalized Hoodie Pakistan, Design Your Own Hoodie, Custom Hoodie Printing, Printed Hoodies Pakistan, Custom Logo Hoodie, Unisex Hoodie Pakistan",
      suggestedURL: "/custom-printed-unisex-hoodie/",
      ogImage: "assets/products/hoodie-front-black.webp",
      imageAlt: "Custom printed unisex hoodie in Pakistan – GfxPrints",
      featuresHTML: '<p style="margin:0 0 10px;">Create a hoodie that’s uniquely yours. Our Custom Printed Unisex Hoodie combines everyday comfort, warmth, and personalized style. Add your own logo, artwork, text, photo, or creative design and turn a classic hoodie into something made just for you.</p><p style="margin:0 0 10px;">Perfect for personal wear, custom gifts, brands, teams, events, businesses, and merchandise.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Product Features</h4><ul style="margin:0 0 10px;padding-left:18px;"><li>40% cotton, 60% polyester</li><li>240 GSM fabric weight</li><li>Soft and comfortable fabric</li><li>Classic unisex fit</li><li>Spacious front pouch pocket</li><li>Warm 3-panel hood</li><li>Matching flat drawstrings</li><li>Self-fabric patch on the back</li><li>Suitable for custom printing</li><li>Blank hoodie sourced from Pakistan</li><li>Available in multiple colors and sizes</li></ul><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Available Sizes</h4><p style="margin:0 0 10px;">S, M, L, XL and XXL. Availability may vary depending on the selected color.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Available Colors</h4><p style="margin:0 0 10px;">Black, White, Beige, Maroon, Navy, Purple, Royal Blue, Heather Grey, Light Pink, Red, and Charcoal Grey.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Hoodie Base Price</h4><table style="width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;"><tr><th style="text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">Size</th><th style="text-align:left;padding:5px 0;border-bottom:1px solid var(--line);">Price</th></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">S</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 1,550</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">M</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 1,550</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">L</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 1,550</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">XL</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 1,600*</td></tr><tr><td style="padding:5px 8px 5px 0;">XXL</td><td style="padding:5px 0;">Rs. 1,700</td></tr></table><p style="margin:0 0 10px;">*Some colors may have a different XL price. The final price is shown after you select a color and size.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Custom Printing Prices</h4><table style="width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;"><tr><th style="text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">Printing Option</th><th style="text-align:left;padding:5px 0;border-bottom:1px solid var(--line);">Price</th></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">Front Print</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 200</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">Back Print</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 200</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);">Left Sleeve</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Rs. 75</td></tr><tr><td style="padding:5px 8px 5px 0;">Right Sleeve</td><td style="padding:5px 0;">Rs. 75</td></tr></table><p style="margin:0 0 10px;">Printing charges are added according to the customization options you select.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Made to Order</h4><p style="margin:0 0 10px;">Every custom hoodie is prepared after you place your order. Made-to-order production allows us to create your selected design specifically for you and helps reduce unnecessary inventory and overproduction. Because your hoodie is customized individually, production may require additional time before shipping.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Please Note</h4><p style="margin:0 0 10px;">These hoodies may be manufactured using available or leftover fabric materials. Because of this, slight variations in color, texture, appearance, or finishing may occur between batches.</p><h4 style="margin:14px 0 6px;font-size:0.95rem;color:var(--ink);">Product Information</h4><table style="width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;"><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Product</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Custom Printed Unisex Hoodie</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Material</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">40% Cotton / 60% Polyester</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Fabric Weight</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">240 GSM</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Fit</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Unisex</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Pocket</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Front Pouch Pocket</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Hood</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">3-Panel Hood</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Product Weight</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Approx. 0.53 kg</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Sizes</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">S–XXL</td></tr><tr><td style="padding:5px 8px 5px 0;border-bottom:1px solid var(--line);font-weight:600;">Customization</td><td style="padding:5px 0;border-bottom:1px solid var(--line);">Front, Back &amp; Sleeves</td></tr><tr><td style="padding:5px 8px 5px 0;font-weight:600;">Origin</td><td style="padding:5px 0;">Blank product sourced from Pakistan</td></tr></table>',
      materials: "40% cotton, 60% polyester, 240 GSM. Classic unisex fit with front pouch pocket and 3-panel hood. Approx. 0.53 kg. Blank product sourced from Pakistan.",
      faq: [
        { q: "What is the hoodie made of?", a: "40% cotton and 60% polyester at 240 GSM, with a front pouch pocket, 3-panel hood and matching flat drawstrings." },
        { q: "What sizes and colors are available?", a: "Sizes S to XXL in Black, White, Beige, Maroon, Navy, Purple, Royal Blue, Heather Grey, Light Pink, Red and Charcoal Grey. Availability may vary by color." },
        { q: "How much does printing cost?", a: "Front and back print are Rs. 200 each and each sleeve is Rs. 75. You only pay for the options you choose." },
        { q: "How long does production take?", a: "Every hoodie is made to order, so production takes a little extra time before it ships." },
        { q: "Will the color match the photos exactly?", a: "Hoodies may be made from available or leftover fabric, so slight variations in color, texture or finishing can occur between batches." }
      ]
    },
    category: "Hoodies",
    // variantCosts = POD price per size; profitPercent (now 0) and baseAdd are added on top (computed into variantPrices).
    priceBy: "size",
    profitPercent: 0,
    baseAdd: 300,   // Rs. 300 added to every base price (no percentage markup)
    price: 1550,
    oldPrice: null,
    variantCosts: { "S|": 1250, "M|": 1250, "L|": 1250, "XL|": 1300, "XXL|": 1400 },
    rating: null,
    reviews: 0,
    image: "assets/products/hoodie-main-beige.webp",
    // First photo on the product page (before a color is picked)
    heroImage: "assets/products/hoodie-main-beige.webp",
    colorImages: { "Black": "assets/products/hoodie-front-black.webp", "White": "assets/products/hoodie-front-white.webp", "Beige": "assets/products/hoodie-front-beige.webp", "Maroon": "assets/products/hoodie-front-maroon.webp", "Navy": "assets/products/hoodie-front-navy.webp", "Purple": "assets/products/hoodie-front-purple.webp", "Royal Blue": "assets/products/hoodie-front-royal-blue.webp", "Heather Grey": "assets/products/hoodie-front-heather-grey.webp", "Light Pink": "assets/products/hoodie-front-light-pink.webp", "Red": "assets/products/hoodie-front-red.webp", "Charcoal Grey": "assets/products/hoodie-front-charcoal-grey.webp" },
    sideColorImages: {
      front: { "Black": "assets/products/hoodie-front-black.webp", "White": "assets/products/hoodie-front-white.webp", "Beige": "assets/products/hoodie-front-beige.webp", "Maroon": "assets/products/hoodie-front-maroon.webp", "Navy": "assets/products/hoodie-front-navy.webp", "Purple": "assets/products/hoodie-front-purple.webp", "Royal Blue": "assets/products/hoodie-front-royal-blue.webp", "Heather Grey": "assets/products/hoodie-front-heather-grey.webp", "Light Pink": "assets/products/hoodie-front-light-pink.webp", "Red": "assets/products/hoodie-front-red.webp", "Charcoal Grey": "assets/products/hoodie-front-charcoal-grey.webp" },
      back: { "Black": "assets/products/hoodie-back-black.webp", "White": "assets/products/hoodie-back-white.webp", "Beige": "assets/products/hoodie-back-beige.webp", "Maroon": "assets/products/hoodie-back-maroon.webp", "Navy": "assets/products/hoodie-back-navy.webp", "Purple": "assets/products/hoodie-back-purple.webp", "Royal Blue": "assets/products/hoodie-back-royal-blue.webp", "Heather Grey": "assets/products/hoodie-back-heather-grey.webp", "Light Pink": "assets/products/hoodie-back-light-pink.webp", "Red": "assets/products/hoodie-back-red.webp", "Charcoal Grey": "assets/products/hoodie-back-charcoal-grey.webp" },
      left: { "Black": "assets/products/hoodie-left-black.webp", "White": "assets/products/hoodie-left-white.webp", "Beige": "assets/products/hoodie-left-beige.webp", "Maroon": "assets/products/hoodie-left-maroon.webp", "Navy": "assets/products/hoodie-left-navy.webp", "Purple": "assets/products/hoodie-left-purple.webp", "Royal Blue": "assets/products/hoodie-left-royal-blue.webp", "Heather Grey": "assets/products/hoodie-left-heather-grey.webp", "Light Pink": "assets/products/hoodie-left-light-pink.webp", "Red": "assets/products/hoodie-left-red.webp", "Charcoal Grey": "assets/products/hoodie-left-charcoal-grey.webp" },
      right: { "Black": "assets/products/hoodie-right-black.webp", "White": "assets/products/hoodie-right-white.webp", "Beige": "assets/products/hoodie-right-beige.webp", "Maroon": "assets/products/hoodie-right-maroon.webp", "Navy": "assets/products/hoodie-right-navy.webp", "Purple": "assets/products/hoodie-right-purple.webp", "Royal Blue": "assets/products/hoodie-right-royal-blue.webp", "Heather Grey": "assets/products/hoodie-right-heather-grey.webp", "Light Pink": "assets/products/hoodie-right-light-pink.webp", "Red": "assets/products/hoodie-right-red.webp", "Charcoal Grey": "assets/products/hoodie-right-charcoal-grey.webp" }
    },
    gallery: ["assets/products/hoodie-front-black.webp", "assets/products/hoodie-front-white.webp", "assets/products/hoodie-front-beige.webp", "assets/products/hoodie-front-maroon.webp", "assets/products/hoodie-front-navy.webp", "assets/products/hoodie-front-purple.webp", "assets/products/hoodie-front-royal-blue.webp", "assets/products/hoodie-front-heather-grey.webp", "assets/products/hoodie-front-light-pink.webp", "assets/products/hoodie-front-red.webp", "assets/products/hoodie-front-charcoal-grey.webp"],
    description: "Create a hoodie that’s uniquely yours. 40% cotton / 60% polyester, 240 GSM, unisex fit with front pouch pocket and 3-panel hood. Add your logo, artwork, text or photo.",
    tags: ["hoodie", "apparel", "custom", "unisex", "pullover"],
    colors: ["Black", "White", "Beige", "Maroon", "Navy", "Purple", "Royal Blue", "Heather Grey", "Light Pink", "Red", "Charcoal Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    // Print sides: customer prices = supplier cost, no markup (Front/Back 200, sleeves 75).
    sides: [
      { id: "front", label: "Front", sublabel: "Front side design", price: 200, view: "garment", printArea: "32.2% 28.8% 42.5% 26.6%" },
      { id: "back", label: "Back", sublabel: "Back design", price: 200, view: "garment", printArea: "36.6% 25.7% 26.7% 24.4%" },
      { id: "left", label: "Left Sleeve", sublabel: "Left sleeve design", price: 75, view: "garment", printArea: "38.9% 43.8% 22.7% 42.0%" },
      { id: "right", label: "Right Sleeve", sublabel: "Right sleeve design", price: 75, view: "garment", printArea: "38.4% 44.0% 23.6% 40.9%" }
    ],
    customizable: true
  },
  {
    id: 6,
    name: "Custom Printed Canvas Tote Bag - Design Your Own",
    seoTitle: "Custom Printed Canvas Tote Bag Pakistan | GfxPrints",
    seo: {
      h1: "Custom Printed Canvas Tote Bag - Design Your Own",
      metaDescription: "Create your own custom printed canvas tote bag with GfxPrints. Upload your logo, artwork, photo or text and personalize a durable cotton tote bag for everyday use.",
      breadcrumbName: "Custom Canvas Tote Bag",
      targetKeyword: "custom printed canvas tote bag",
      keywords: "custom tote bag Pakistan, personalized tote bag, custom cotton tote bag, printed tote bag, design your own tote bag",
      suggestedURL: "/custom-printed-canvas-tote-bag/",
      ogImage: "assets/products/tote-front-og.jpg",
      imageAlt: "Custom printed off-white canvas tote bag with your own design - GfxPrints",
      featuresHTML:
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Carry Your Style Everywhere</h4>" +
        "<p style=\"margin:0 0 10px;\">Turn your favorite design into a tote bag you can use every day. Our custom canvas tote bag gives you a large printable area, making it ideal for artwork, logos, illustrations, quotes, photos, and personalized designs.</p>" +
        "<p style=\"margin:0 0 10px;\">The natural off-white cotton canvas gives printed designs a clean look while keeping the bag simple and versatile.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4>" +
        "<ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Durable cotton canvas fabric</li><li>Fabric weight: 8 oz/yd² (220 g/m²)</li><li>Natural off-white color</li><li>Strong dual carrying handles</li><li>Spacious main compartment</li><li>Large area for custom printing</li><li>Front and back printing available</li><li>Reusable and suitable for everyday use</li><li>Great for shopping, books, work, events and gifts</li><li>Multiple sizes available</li></ul>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\"><tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Size</th><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Color</th></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">14 × 14 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Off-White</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">15 × 15 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Off-White</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">15 × 17 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Off-White</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">18 × 18 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Off-White</td></tr></table>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Special Features: 18 × 18 in</h4>" +
        "<p style=\"margin:0 0 10px;\">The 18 × 18 inch version includes additional features for convenient everyday storage:</p>" +
        "<ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Inner zip pocket</li><li>Button closure</li></ul>" +
        "<p style=\"margin:0 0 10px;\">Other sizes feature a simple open-top design.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Customize Your Tote Bag</h4>" +
        "<p style=\"margin:0 0 10px;\">Add your own:</p>" +
        "<ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Logo</li><li>Artwork</li><li>Photo</li><li>Illustration</li><li>Quote or text</li><li>Business branding</li><li>Personalized design</li></ul>" +
        "<p style=\"margin:0 0 10px;\">Simply upload your design and we’ll print it on your selected tote bag.</p>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Information</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\"><tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Specification</th><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Details</th></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Product</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Custom Canvas Tote Bag</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Material</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Cotton Canvas</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Fabric Weight</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">8 oz/yd² / 220 g/m²</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Color</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Off-White</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Available Sizes</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">14×14, 15×15, 15×17, 18×18 in</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Printing</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Custom Front / Back Printing</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Approx. Weight</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">0.35 kg</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Closure</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Open Top; Button Closure on 18×18</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Inner Pocket</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">18×18 Size Only</td></tr></table>" +
        "<h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Pricing</h4>" +
        "<table style=\"width:100%;border-collapse:collapse;margin:0 0 10px;font-size:0.9rem;\"><tr><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Size</th><th style=\"text-align:left;padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Price</th></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">14 × 14 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Rs. 650</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">15 × 15 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Rs. 650</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">15 × 17 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Price coming soon</td></tr><tr><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">18 × 18 in</td><td style=\"padding:5px 8px 5px 0;border-bottom:1px solid var(--line);\">Price coming soon</td></tr></table>",
      materials: "Durable cotton canvas, 8 oz/yd² (220 g/m²), natural off-white. Strong dual carrying handles. Approx. weight 0.35 kg. The 18 × 18 in size adds an inner zip pocket and button closure; other sizes are open-top.",
      faq: [
        { q: "What sizes are available?", a: "14 × 14 in, 15 × 15 in, 15 × 17 in and 18 × 18 in, all in natural off-white cotton canvas." },
        { q: "Can I print on both the front and back?", a: "Yes. Front and back printing are both available." },
        { q: "What can I print on my tote bag?", a: "Your logo, artwork, photo, illustration, quote, text, business branding or any personalized design." },
        { q: "Which size has a pocket and closure?", a: "The 18 × 18 in size includes an inner zip pocket and a button closure. The other sizes are open-top with no pocket." },
        { q: "What is the tote bag made of?", a: "Durable cotton canvas with a fabric weight of 8 oz/yd² (220 g/m²) and strong dual carrying handles." }
      ]
    },
    category: "Tote Bags",
    // Price depends on size (no packaging choice). variantCosts = POD price; profitPercent (now 0) and baseAdd are added on top.
    // To open a size for ordering, add its price below and add the size to "sizes".
    // Still to price: "15 × 17 in" and "18 × 18 in".
    priceBy: "size",
    profitPercent: 0,
    baseAdd: 300,   // Rs. 300 added to every base price (no percentage markup)
    variantCosts: {
      "14 × 14 in|": 350,
      "15 × 15 in|": 350
    },
    price: 650,
    oldPrice: null,
    rating: null,
    reviews: 0,
    image: "assets/products/tote-front.webp",
    galleryFit: "contain",   // photos have different shapes: show each one whole
    // Design Studio: the blank tote is the canvas (frontColorImages only changes the studio, not the product page).
    frontColorImages: { "Off-White": "assets/products/tote-blank.webp" },
    // Print Sides: the Design Studio shows a Front and a Back card. printArea = dashed print guide as %
    // insets of the preview (top right bottom left), covering the panel below the handles.
    // price is added only once the customer adds a design to that side.
    // Print sides: customer price = supplier cost = 200 per side (no markup).
    sides: [
      { id: "front", label: "Front", sublabel: "Front side design", price: 200, dims: '15" × 15"', view: "garment", printArea: "47% 9% 4% 9%" },
      { id: "back", label: "Back", sublabel: "Back Design", price: 200, dims: '15" × 15"', view: "garment", printArea: "47% 9% 4% 9%" }
    ],
    gallery: [
      "assets/products/tote-front.webp",
      "assets/products/tote-lifestyle.webp",
      "assets/products/tote-blank.webp",
      "assets/products/tote-interior.webp",
      "assets/products/tote-handles.webp",
      "assets/products/tote-details.webp"
    ],
    description: "Create a tote bag that’s uniquely yours. Upload your artwork, logo, photo, or text and turn it into a practical custom printed canvas tote bag for shopping, work, books, gifts, and everyday use. Made from durable cotton canvas with comfortable carry handles and plenty of room for your essentials.",
    tags: ["tote", "bag", "canvas", "custom", "cotton", "personalized"],
    colors: ["Off-White"],
    sizes: ["14 × 14 in", "15 × 15 in"],
    customizable: true
  }
];

/* Selling price = product price (variantCosts) + profitPercent + baseAdd, rounded to whole rupees. */
PRODUCTS.forEach(p => {
  if (!p.variantCosts) return;
  const k = 1 + (p.profitPercent || 0) / 100;
  p.variantPrices = {};
  Object.keys(p.variantCosts).forEach(key => { p.variantPrices[key] = Math.round(p.variantCosts[key] * k) + (p.baseAdd || 0); });
  p.price = Math.min(...Object.values(p.variantPrices));
});

/* Ready-made design products
   A design product is a finished listing (its own photo, name and page) that sits on top of a blank
   product. "Customize" opens the Design Studio on the blank product (baseId) with the design already
   placed (templateId, see js/templates.js), so the customer can still change the name, colour or size.
   To add another one: make a mockup photo, add a row below. Price, sizes and print sides come from the
   blank product, so they stay in sync when you change that product's prices. */
// Themed shop categories. A product keeps its product category (Mugs, Photo Frames...) and can also belong to one or more of these.
// To put a product in one, add  collections: [COL.birthday]  to its row below.
const COL = { birthday: "🎁 Birthday Gifts", islamic: "🕋 Islamic & Hajj Gifts" };

const DESIGN_PRODUCTS = [
  { id: 101, collections: [COL.islamic], baseId: 2, templateId: "umrah-mubarak-watercolor", key: "umrah", kind: "Mug",        name: "Umrah Mubarak Watercolor Mug",        image: "assets/products/design-umrah-mug.webp" },
  { id: 102, collections: [COL.islamic], baseId: 6, templateId: "umrah-mubarak-watercolor", key: "umrah", kind: "Tote Bag",   name: "Umrah Mubarak Watercolor Tote Bag",   image: "assets/products/design-umrah-tote.webp" },
  { id: 103, collections: [COL.islamic], baseId: 4, templateId: "umrah-mubarak-watercolor", key: "umrah", kind: "Photo Frame", name: "Umrah Mubarak Watercolor Photo Frame", image: "assets/products/design-umrah-frame.webp" },
  { id: 104, collections: [COL.islamic], baseId: 2, templateId: "hajj-mubarak-kaaba-name",  key: "hajj",  kind: "Mug",        name: "Hajj Mubarak Mug with Name",          image: "assets/products/design-hajj-mug.webp", named: true },
  { id: 105, collections: [COL.islamic], baseId: 6, templateId: "hajj-mubarak-kaaba-name",  key: "hajj",  kind: "Tote Bag",   name: "Hajj Mubarak Tote Bag with Name",     image: "assets/products/design-hajj-tote.webp", named: true },
  { id: 106, collections: [COL.islamic], baseId: 4, templateId: "hajj-mubarak-kaaba-name",  key: "hajj",  kind: "Photo Frame", name: "Hajj Mubarak Photo Frame with Name",  image: "assets/products/design-hajj-frame.webp", named: true },
  // Texts for a design that is not Hajj or Umrah (the Hajj and Umrah wording is built in below)
  { id: 107, collections: [COL.birthday], baseId: 2, templateId: "pastel-birthday-photo-mug", key: "birthday", kind: "Mug", name: "Pastel Birthday Photo Mug", image: "assets/products/design-birthday-mug-white-left.webp",
    info: {
      label: "Birthday",
      lead: "Handwritten birthday wishes with a pink crown and hearts, a spot for your own photo and a short message.",
      description: "Handwritten birthday wishes with a pink crown and hearts, a spot for your own photo and a short message. A ready-made birthday gift mug. Add your own photo and change the wishes and the message in the Design Studio. Made on demand.",
      tags: ["birthday", "photo mug", "friend", "wishes", "gift", "mug"],
      metaDescription: "Handwritten birthday wishes with a spot for your own photo. Customize this birthday photo mug at GfxPrints, made on demand.",
      targetKeyword: "Birthday photo mug",
      keywords: "birthday photo mug, birthday gift mug, personalised birthday mug, photo mug Pakistan, birthday gift for friend"
    } },
  { id: 108, collections: [COL.birthday], baseId: 2, templateId: "pastel-birthday-polaroid-collage", key: "polaroid", kind: "Mug", name: "Pastel Birthday Polaroid Collage Mug", image: "assets/products/design-polaroid-mug-white-left.webp",
    info: {
      label: "Birthday",
      lead: "Six polaroid photo spots with pink flowers and a handwritten Happy Birthday title.",
      description: "Six polaroid photo spots with pink flowers and a handwritten Happy Birthday title. A ready-made birthday gift mug. Add your own photos and change the title in the Design Studio. Made on demand.",
      tags: ["birthday", "polaroid", "photo collage", "photo mug", "flowers", "gift", "mug"],
      metaDescription: "Six polaroid photo spots with pink flowers and a Happy Birthday title. Customize this birthday collage mug at GfxPrints, made on demand.",
      targetKeyword: "Birthday photo collage mug",
      keywords: "birthday photo collage mug, polaroid photo mug, personalised birthday mug, photo mug Pakistan, birthday gift mug"
    } },
  { id: 109, collections: [], baseId: 5, key: "nature-life", lazyArt: true, fixedArt: "assets/templates/art/nature-life-partridge-sunrise.png", fixedSides: ["front", "back"], kind: "Hoodie", name: "Nature Life Partridge Hoodie", image: "assets/products/design-nature-life-hoodie-black-front.webp",
    seoTitle: "Nature Life Partridge Hoodie Pakistan | GfxPrints",
    seoExtra: {
      h1: "Nature Life Partridge Hoodie – Mountain Design Printed Hoodie",
      metaTitle: "Nature Life Partridge Hoodie Pakistan | GfxPrints",
      breadcrumbName: "Nature Life Partridge Hoodie",
      imageAlt: "Nature Life partridge hoodie with a mountain and sun print, front view",
      featuresHTML: "<p style=\"margin:0 0 10px;\">A ready-made hoodie with a chukar partridge standing on rocks, snowy mountains, pine trees and a golden sun, with “Nature Life” in white and red brush lettering. The design is printed as shown and cannot be changed. Want your own design instead? See the <a href=\"product.html?id=5\">custom printed hoodie</a>.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4><ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Ready-made Nature Life partridge and mountain design</li><li>40% cotton, 60% polyester</li><li>240 GSM fabric weight</li><li>Classic unisex fit</li><li>Front pouch pocket and 3-panel hood</li><li>Matching flat drawstrings</li><li>Print on the front, the back, or both</li></ul><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4><p style=\"margin:0 0 10px;\">S, M, L, XL and XXL. Availability may vary depending on the selected color.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Colors</h4><p style=\"margin:0 0 10px;\">Black, White, Beige, Maroon, Navy, Purple, Royal Blue, Heather Grey, Light Pink, Red, and Charcoal Grey.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Printing</h4><p style=\"margin:0 0 10px;\">Choose Front, Back, or Front + Back on this page. The price shown updates with your choice. Made on demand.</p>",
      faq: [
        { q: "Can I change the Nature Life design?", a: "No. This is a ready-made design and it is printed as shown. If you want your own design, use our custom printed hoodie." },
        { q: "Where is the design printed?", a: "You choose Front, Back, or Front + Back on this page. The same design is printed on the side or sides you choose." },
        { q: "What is the hoodie made of?", a: "40% cotton and 60% polyester at 240 GSM, with a front pouch pocket, 3-panel hood and matching flat drawstrings." },
        { q: "Which sizes and colors can I order?", a: "Sizes S to XXL in Black, White, Beige, Maroon, Navy, Purple, Royal Blue, Heather Grey, Light Pink, Red and Charcoal Grey. Availability may vary by color." },
        { q: "How long does it take?", a: "Every hoodie is made to order, so production takes a little extra time before it ships." },
        { q: "Will the color match the photos exactly?", a: "Hoodies may be made from available or leftover fabric, so slight variations in color, texture or finishing can occur between batches." }
      ]
    },
    info: {
      label: "Nature Life",
      lead: "A chukar partridge on a rock with snowy mountains, a golden sun and Nature Life brush lettering, on a black hoodie.",
      description: "A chukar partridge on a rock with snowy mountains, a golden sun and Nature Life brush lettering. A ready-made hoodie design that is printed as it is. Choose your colour, size and print side (front, back or both). Made on demand.",
      tags: ["nature", "partridge", "chukar", "chakor", "mountain", "outdoor", "wildlife", "hoodie"],
      metaDescription: "Printed Nature Life hoodie with a chukar partridge, snowy mountains and a golden sun. Choose colour, size and front or back print. Made on demand by GfxPrints.",
      targetKeyword: "Nature Life partridge hoodie",
      keywords: "Nature Life hoodie, partridge hoodie Pakistan, chukar hoodie, chakor hoodie, mountain design hoodie, nature printed hoodie Pakistan, ready-made printed hoodie, unisex hoodie Pakistan"
    } },
  { id: 110, collections: [], baseId: 5, key: "markhor", lazyArt: true, imgV: 2, fixedArt: "assets/templates/art/markhor-snowy-peaks.png", fixedSides: ["back"], colors: ["Navy", "Black", "Heather Grey", "Charcoal Grey"], kind: "Hoodie", name: "Majestic Markhor Mountain Hoodie", image: "assets/products/design-markhor-hoodie-navy-back.webp",
    seoTitle: "Majestic Markhor Mountain Hoodie Pakistan | GfxPrints",
    seoExtra: {
      h1: "Majestic Markhor Mountain Hoodie – Large Back Print Hoodie",
      metaTitle: "Majestic Markhor Mountain Hoodie Pakistan | GfxPrints",
      breadcrumbName: "Majestic Markhor Mountain Hoodie",
      imageAlt: "Hoodie with a large markhor and snowy mountains print on the back, back view",
      featuresHTML: "<p style=\"margin:0 0 10px;\">A ready-made hoodie with a large back print of a spiral-horned mountain goat (markhor) standing on a rock, with snowy peaks, mist, pine trees and a blue brush-stroke sky. The design is printed on the back exactly as shown and cannot be changed. Want your own design instead? See the <a href=\"product.html?id=5\">custom printed hoodie</a>.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4><ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Ready-made markhor and mountain design, large back print</li><li>40% cotton, 60% polyester</li><li>240 GSM fabric weight</li><li>Classic unisex fit</li><li>Front pouch pocket and 3-panel hood</li><li>Matching flat drawstrings</li></ul><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4><p style=\"margin:0 0 10px;\">S, M, L, XL and XXL. Availability may vary depending on the selected color.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Colors</h4><p style=\"margin:0 0 10px;\">Navy, Black, Heather Grey and Charcoal Grey.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Printing</h4><p style=\"margin:0 0 10px;\">The design is printed on the back. The price shown includes the back print. Made on demand.</p>",
      faq: [
        { q: "Can I change the markhor design?", a: "No. This is a ready-made design and it is printed as shown. If you want your own design, use our custom printed hoodie." },
        { q: "Where is the design printed?", a: "On the back of the hoodie, as a large print." },
        { q: "What is the hoodie made of?", a: "40% cotton and 60% polyester at 240 GSM, with a front pouch pocket, 3-panel hood and matching flat drawstrings." },
        { q: "Which sizes and colors can I order?", a: "Sizes S to XXL in Black, Navy, Heather Grey and Charcoal Grey. Availability may vary by color." },
        { q: "How long does it take?", a: "Every hoodie is made to order, so production takes a little extra time before it ships." },
        { q: "Will the color match the photos exactly?", a: "Hoodies may be made from available or leftover fabric, so slight variations in color, texture or finishing can occur between batches." }
      ]
    },
    info: {
      label: "Markhor",
      lead: "A spiral-horned mountain goat on a rock with snowy peaks, mist and pine trees, as a large back print.",
      description: "A spiral-horned mountain goat (markhor) standing on a rock with snowy peaks, mist, pine trees and a blue brush-stroke sky. A ready-made hoodie design printed large on the back as it is. Choose your colour and size. Made on demand.",
      tags: ["markhor", "mountain goat", "ibex", "mountain", "wildlife", "outdoor", "back print", "hoodie"],
      metaDescription: "Printed markhor mountain hoodie with a large back print of a spiral-horned goat and snowy peaks. Navy, Black and Grey. Made on demand by GfxPrints.",
      targetKeyword: "Markhor hoodie Pakistan",
      keywords: "markhor hoodie, markhor hoodie Pakistan, mountain goat hoodie, ibex hoodie, mountain design hoodie, back print hoodie Pakistan, ready-made printed hoodie, unisex hoodie Pakistan"
    } },
  { id: 111, collections: [], baseId: 5, key: "antarctica", mockupViews: ["front", "back"], lazyArt: true, colors: ["Black", "Navy", "Charcoal Grey", "White"], fixedArt: "assets/templates/art/antarctica-better-together.png", fixedSides: ["front", "back"], kind: "Hoodie", name: "Antarctica Better Together Penguin Hoodie", image: "assets/products/design-antarctica-hoodie-black-front.webp",
    seoTitle: "Antarctica Penguin Hoodie Pakistan | GfxPrints",
    seoExtra: {
      h1: "Antarctica Better Together Penguin Hoodie",
      metaTitle: "Antarctica Penguin Hoodie Pakistan | GfxPrints",
      breadcrumbName: "Antarctica Better Together Penguin Hoodie",
      imageAlt: "Antarctica Expedition Better Together hoodie with two penguins, icebergs and a sunset print, front view",
      featuresHTML: "<p style=\"margin:0 0 10px;\">A ready-made hoodie with an Antarctica Expedition design: two penguins on an ice floe, with icebergs, snowy mountains, seabirds and an orange sunset, and \u201cBetter Together\u201d lettering. The design is printed as shown and cannot be changed. Want your own design instead? See the <a href=\"product.html?id=5\">custom printed hoodie</a>.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4><ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Ready-made Antarctica Expedition penguin design</li><li>40% cotton, 60% polyester</li><li>240 GSM fabric weight</li><li>Classic unisex fit</li><li>Front pouch pocket and 3-panel hood</li><li>Matching flat drawstrings</li><li>Print on the front, the back, or both</li></ul><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4><p style=\"margin:0 0 10px;\">S, M, L, XL and XXL. Availability may vary depending on the selected color.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Colors</h4><p style=\"margin:0 0 10px;\">Black, Navy, Charcoal Grey and White.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Printing</h4><p style=\"margin:0 0 10px;\">Choose Front, Back, or Front + Back on this page. The price shown updates with your choice. Made on demand.</p>",
      faq: [
        { q: "Can I change the Antarctica design?", a: "No. This is a ready-made design and it is printed as shown. If you want your own design, use our custom printed hoodie." },
        { q: "Where is the design printed?", a: "You choose Front, Back, or Front + Back on this page. The same design is printed on the side or sides you choose." },
        { q: "What is the hoodie made of?", a: "40% cotton and 60% polyester at 240 GSM, with a front pouch pocket, 3-panel hood and matching flat drawstrings." },
        { q: "Which sizes and colors can I order?", a: "Sizes S to XXL in Black, Navy, Charcoal Grey and White. Availability may vary by color." },
        { q: "How long does it take?", a: "Every hoodie is made to order, so production takes a little extra time before it ships." },
        { q: "Will the color match the photos exactly?", a: "Hoodies may be made from available or leftover fabric, so slight variations in color, texture or finishing can occur between batches." }
      ]
    },
    info: {
      label: "Antarctica",
      lead: "Two penguins on an ice floe with icebergs, snowy mountains and an orange sunset, with Better Together lettering.",
      description: "Two penguins on an ice floe with icebergs, snowy mountains, seabirds and an orange sunset, with Antarctica Expedition and Better Together lettering. A ready-made hoodie design that is printed as it is. Choose your colour, size and print side (front, back or both). Made on demand.",
      tags: ["antarctica", "penguin", "iceberg", "better together", "winter", "outdoor", "wildlife", "hoodie"],
      metaDescription: "Antarctica Expedition hoodie with two penguins, icebergs and a sunset. Choose colour, size and front, back or both prints. Made on demand by GfxPrints.",
      targetKeyword: "Antarctica penguin hoodie Pakistan",
      keywords: "Antarctica hoodie, penguin hoodie Pakistan, Antarctica Expedition hoodie, better together hoodie, iceberg design hoodie, winter printed hoodie Pakistan, ready-made printed hoodie, unisex hoodie Pakistan"
    } },
  { id: 112, collections: [COL.islamic], baseId: 5, key: "men-of-fajr", mockupViews: ["front", "back"], lazyArt: true, colors: ["Beige", "Black", "Navy", "Charcoal Grey", "Maroon", "White", "Heather Grey", "Light Pink"], fixedArt: "assets/templates/art/men-of-fajr-white-ink.png", fixedArtLight: "assets/templates/art/men-of-fajr-black-ink.png", lightColors: ["White", "Beige", "Heather Grey", "Light Pink"], fixedSides: ["front", "back"], kind: "Hoodie", name: "Men of Fajr Hoodie", image: "assets/products/design-men-of-fajr-hoodie-beige-front.webp",
    seoTitle: "Men of Fajr Hoodie Pakistan | Arabic Calligraphy Hoodie | GfxPrints",
    seoExtra: {
      h1: "Men of Fajr Hoodie – Arabic Calligraphy Printed Hoodie",
      metaTitle: "Men of Fajr Hoodie Pakistan | Arabic Calligraphy Hoodie | GfxPrints",
      breadcrumbName: "Men of Fajr Hoodie",
      imageAlt: "Beige Men of Fajr hoodie with Arabic calligraphy, a rising sun and mountains print, front view",
      featuresHTML: "<p style=\"margin:0 0 10px;\">A ready-made hoodie with Arabic calligraphy reading Rijal al-Fajr, with a rising sun, mountains and birds above it and \u201cMEN OF FAJR\u201d lettering below. The design is printed as shown and cannot be changed. White ink is used on dark hoodies and black ink on light hoodies. Want more detail, with a mosque and a golden sunrise? See the <a href=\"men-of-fajr-rise-before-the-sun-hoodie.html\">Rise Before the Sun hoodie</a>. Want your own design instead? See the <a href=\"product.html?id=5\">custom printed hoodie</a>.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4><ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Ready-made Men of Fajr calligraphy design</li><li>White ink on dark colors, black ink on light colors</li><li>40% cotton, 60% polyester</li><li>240 GSM fabric weight</li><li>Classic unisex fit</li><li>Front pouch pocket and 3-panel hood</li><li>Matching flat drawstrings</li><li>Print on the front, the back, or both</li></ul><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4><p style=\"margin:0 0 10px;\">S, M, L, XL and XXL. Availability may vary depending on the selected color.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Colors</h4><p style=\"margin:0 0 10px;\">Black, Navy, Charcoal Grey, Maroon (white print) and White, Beige, Heather Grey, Light Pink (black print).</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Printing</h4><p style=\"margin:0 0 10px;\">Choose Front, Back, or Front + Back on this page. The price shown updates with your choice. Made on demand.</p>",
      faq: [
        { q: "Can I change the Men of Fajr design?", a: "No. This is a ready-made design and it is printed as shown. If you want your own design, use our custom printed hoodie." },
        { q: "Which ink color is used?", a: "White ink is printed on Black, Navy, Charcoal Grey and Maroon. Black ink is printed on White, Beige, Heather Grey and Light Pink." },
        { q: "Where is the design printed?", a: "You choose Front, Back, or Front + Back on this page. The same design is printed on the side or sides you choose." },
        { q: "What is the hoodie made of?", a: "40% cotton and 60% polyester at 240 GSM, with a front pouch pocket, 3-panel hood and matching flat drawstrings." },
        { q: "How long does it take?", a: "Every hoodie is made to order, so production takes a little extra time before it ships." },
        { q: "Will the color match the photos exactly?", a: "Hoodies may be made from available or leftover fabric, so slight variations in color, texture or finishing can occur between batches." }
      ]
    },
    info: {
      label: "Men of Fajr",
      lead: "Arabic calligraphy reading Rijal al-Fajr with a rising sun, mountains and birds, and Men of Fajr lettering.",
      description: "Arabic calligraphy reading Rijal al-Fajr with a rising sun, mountains and birds, and Men of Fajr lettering. A ready-made hoodie design that is printed as it is, in white ink on dark hoodies and black ink on light hoodies. Choose your colour, size and print side (front, back or both). Made on demand.",
      tags: ["men of fajr", "rijal al fajr", "arabic calligraphy", "islamic", "fajr", "sunrise", "mountain", "hoodie"],
      metaDescription: "Men of Fajr (Rijal al-Fajr) hoodie with Arabic calligraphy, rising sun and mountains. Choose colour, size and front or back print. Made on demand in Pakistan by GfxPrints.",
      targetKeyword: "Men of Fajr hoodie Pakistan",
      keywords: "Men of Fajr hoodie, Men of Fajr hoodie Pakistan, Rijal al Fajr hoodie, Rijal ul Fajr hoodie, رجال الفجر, Islamic calligraphy hoodie, Muslim hoodie Pakistan, Arabic calligraphy hoodie Pakistan, Islamic hoodie Pakistan, Fajr hoodie, sunrise mountain hoodie, ready-made printed hoodie, unisex hoodie Pakistan"
    } },
  { id: 113, collections: [COL.islamic], baseId: 5, key: "men-of-fajr-rise", mockupViews: ["front", "back"], lazyArt: true, colors: ["Black", "Navy", "Charcoal Grey", "Maroon", "White", "Beige", "Heather Grey", "Light Pink"], fixedArt: "assets/templates/art/men-of-fajr-rise-white-gold.png", fixedArtLight: "assets/templates/art/men-of-fajr-rise-black-gold.png", lightColors: ["White", "Beige", "Heather Grey", "Light Pink"], fixedSides: ["front", "back"], kind: "Hoodie", name: "Men of Fajr Rise Before the Sun Hoodie", image: "assets/products/design-men-of-fajr-rise-hoodie-black-front.webp",
    seoTitle: "Rijal al-Fajr Hoodie Pakistan | Rise Before the Sun | GfxPrints",
    seoExtra: {
      h1: "Rijal al-Fajr Hoodie – Men of Fajr Rise Before the Sun",
      metaTitle: "Rijal al-Fajr Hoodie Pakistan | Rise Before the Sun | GfxPrints",
      breadcrumbName: "Men of Fajr Rise Before the Sun Hoodie",
      imageAlt: "Black Men of Fajr Rise Before the Sun hoodie with a golden sunrise, mosque, walking men and Arabic calligraphy, front view",
      featuresHTML: "<p style=\"margin:0 0 10px;\">A ready-made hoodie for the Rijal al-Fajr (Men of Dawn) trend. Five men walk towards a mosque with a dome and two minarets under a golden rising sun, with Arabic calligraphy reading Rijal al-Fajr (رجال الفجر) and the words \u201cMEN OF FAJR\u201d and \u201cRISE BEFORE THE SUN\u201d. The design is printed as shown and cannot be changed. White and gold is printed on dark hoodies, and black and gold on light hoodies. Prefer a simpler one-colour design? See the <a href=\"men-of-fajr-hoodie.html\">Men of Fajr hoodie</a>. Want your own design? See the <a href=\"product.html?id=5\">custom printed hoodie</a>.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">About the Rijal al-Fajr trend</h4><p style=\"margin:0 0 10px;\">Rijal al-Fajr, also written Rijal ul-Fajr, Rijalul Fajr or Men of Dawn, is a grassroots trend that began in Algeria. It encourages children and young people to pray Fajr in congregation at the mosque, and it has since spread to many countries, including Pakistan. This hoodie is a GfxPrints design inspired by the trend. It is not official merchandise of any organisation or campaign.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Product Features</h4><ul style=\"margin:0 0 10px;padding-left:18px;\"><li>Ready-made Men of Fajr Rise Before the Sun design with Arabic calligraphy</li><li>White and gold ink on dark colors, black and gold ink on light colors</li><li>40% cotton, 60% polyester</li><li>240 GSM fabric weight</li><li>Classic unisex fit</li><li>Front pouch pocket and 3-panel hood</li><li>Matching flat drawstrings</li><li>Print on the front, the back, or both</li></ul><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Sizes</h4><p style=\"margin:0 0 10px;\">S, M, L, XL and XXL. Availability may vary depending on the selected color.</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Available Colors</h4><p style=\"margin:0 0 10px;\">Black, Navy, Charcoal Grey, Maroon (white and gold print) and White, Beige, Heather Grey, Light Pink (black and gold print).</p><h4 style=\"margin:14px 0 6px;font-size:0.95rem;color:var(--ink);\">Printing</h4><p style=\"margin:0 0 10px;\">Choose Front, Back, or Front + Back on this page. The price shown updates with your choice. Made on demand.</p>",
      faq: [
        { q: "What is Rijal al-Fajr (Men of Fajr)?", a: "Rijal al-Fajr, also called Men of Dawn, is a grassroots trend that began in Algeria. It encourages children and young people to pray Fajr in congregation at the mosque, and it has spread to many countries, including Pakistan." },
        { q: "Is this official Rijal al-Fajr merchandise?", a: "No. This is a GfxPrints design inspired by the Men of Fajr trend. It is not official merchandise of any organisation or campaign." },
        { q: "Can I change the design?", a: "No. This is a ready-made design and it is printed as shown. If you want your own design, use our custom printed hoodie." },
        { q: "Which ink colors are used?", a: "White and gold ink is printed on Black, Navy, Charcoal Grey and Maroon. Black and gold ink is printed on White, Beige, Heather Grey and Light Pink." },
        { q: "Where is the design printed?", a: "You choose Front, Back, or Front + Back on this page. The same design is printed on the side or sides you choose." },
        { q: "What is the hoodie made of?", a: "40% cotton and 60% polyester at 240 GSM, with a front pouch pocket, 3-panel hood and matching flat drawstrings." },
        { q: "How long does it take?", a: "Every hoodie is made to order, so production takes a little extra time before it ships." },
        { q: "Will the color match the photos exactly?", a: "Hoodies may be made from available or leftover fabric, so slight variations in color, texture or finishing can occur between batches." }
      ]
    },
    info: {
      label: "Men of Fajr",
      lead: "Five men walking to a mosque under a golden rising sun, with Arabic calligraphy and the words Men of Fajr, Rise Before the Sun.",
      description: "A hoodie inspired by the Rijal al-Fajr (Men of Dawn) trend. Five men walk towards a mosque under a golden rising sun, with Arabic calligraphy reading Rijal al-Fajr and the words Men of Fajr, Rise Before the Sun. A ready-made design printed as it is, in white and gold on dark hoodies and black and gold on light hoodies. Choose your colour, size and print side (front, back or both). Made on demand.",
      tags: ["rijal al fajr", "rijal ul fajr", "men of fajr", "men of dawn", "fajr", "rise before the sun", "mosque", "arabic calligraphy", "islamic", "hoodie"],
      metaDescription: "Rijal al-Fajr (Men of Fajr) hoodie with men walking to a mosque under a golden sunrise. Front or back print, made on demand in Pakistan.",
      targetKeyword: "Rijal al-Fajr hoodie Pakistan",
      keywords: "Rijal al Fajr hoodie, Rijal ul Fajr hoodie, Rijalul Fajr hoodie, Men of Fajr hoodie, Men of Fajar hoodie, Men of Dawn hoodie, Rise Before the Sun hoodie, رجال الفجر, رجال الفجر ہوڈی, Fajr prayer hoodie, Islamic hoodie Pakistan, mosque design hoodie, Arabic calligraphy hoodie Pakistan, ready-made printed hoodie, unisex hoodie Pakistan"
    } }
];

DESIGN_PRODUCTS.forEach(d => {
  const base = PRODUCTS.find(x => x.id === d.baseId);
  if (!base) return;
  const info = d.info || null;
  const isUmrah = d.key === "umrah";
  const trip = info ? info.label : (isUmrah ? "Umrah" : "Hajj");
  const what = d.kind.toLowerCase();
  const lead = info ? info.lead : (isUmrah
    ? "A golden watercolor Kaaba, mosque skyline and hanging lanterns with Umrah Mubarak calligraphy."
    : "The Kaaba and Hajj Mubarak calligraphy with “May Allah Accept”, and your own name in the middle.");
  const nameLine = d.named ? " Change BABA to any name (Baba, Mama, Dada, Nani, a family name) in the Design Studio." : "";
  const description = info ? info.description : lead + " A ready-made " + trip + " Mubarak gift " + what + " you can order as it is or personalise." + nameLine + " Made on demand.";
  const seoBase = Object.assign({}, base.seo || {});
  const product = Object.assign({}, base, {
    id: d.id,
    name: d.name,
    seoTitle: d.seoTitle || (d.name + " | GfxPrints"),
    description: description,
    tags: (info ? info.tags : [trip.toLowerCase(), "mubarak", "kaaba", "islamic", "gift", what]).concat(base.tags || []),
    image: d.image,
    heroImage: d.image,
    designProduct: true,
    collections: d.collections || [],
    baseId: d.baseId,
    templateId: d.templateId,
    seo: Object.assign(seoBase, {
      h1: d.name,
      metaTitle: d.name + " | GfxPrints",
      metaDescription: info ? info.metaDescription : lead + " Order this " + trip + " Mubarak " + what + " from GfxPrints, made on demand and personalisable.",
      breadcrumbName: d.name,
      targetKeyword: info ? info.targetKeyword : trip + " Mubarak " + what,
      keywords: info ? info.keywords : trip + " mubarak gift, " + trip + " mubarak " + what + ", kaaba " + what + ", islamic gift Pakistan, personalised " + what,
      ogImage: d.image,
      imageAltBase: d.name,
      imageAlt: d.name
    }, d.seoExtra || {})
  });
  if (d.kind === "Mug"){
    // All mug colours stay available. The listing keeps showing the finished design photo (the blank
    // coloured-mug photos have no artwork on them); the chosen colour opens pre-selected in the Design Studio.
    product.colorImages = null;
    product.gallery = [base.gallery[0]];
    // Finished photos of this design on every mug colour, in 3 views (handle left, handle right, front).
    // Made by tools/make-mug-mockups.py, named design-<key>-mug-<colour>-<view>.webp
    product.designMockups = {};
    product.colors.forEach(c => {
      const slug = c.toLowerCase().replace(/\s+/g, "-");
      const f = (v) => "assets/products/design-" + d.key + "-mug-" + slug + "-" + v + ".webp?v=2";
      product.designMockups[c] = { left: f("left"), right: f("right"), front: f("front") };
    });
    // Shop cards and the product page open on the white mug with its handle showing
    product.image = product.heroImage = product.designMockups[product.colors[0]].left;
  }
  if (d.kind === "Hoodie"){
    // Same idea as the mugs: the product page shows finished photos of the design on each hoodie colour
    // (made by tools/make-hoodie-mockups.py). The Design Studio still opens on the blank hoodie photos.
    product.designKind = "hoodie";
    // Fixed design: the customer cannot change it, only chooses where it is printed (front, back or both).
    // No Design Studio, no sleeves. The product page adds it to the cart with the art as the print file.
    product.customizable = false;
    product.fixedDesign = { art: d.fixedArt, artLight: d.fixedArtLight || null, lightColors: d.lightColors || [], sides: d.fixedSides, lazy: !!d.lazyArt };
    product.sides = (base.sides || []).filter(sd => d.fixedSides.indexOf(sd.id) !== -1);
    // Some designs are sold in only a few colours (d.colors)
    if (d.colors) product.colors = d.colors.slice();
    product.colorImages = null;
    product.designMockups = {};
    // A design printed on one side only (e.g. back) shows that side's photo; others show the front
    const view = d.fixedSides.length === 1 ? d.fixedSides[0] : "front";
    const views = d.mockupViews || [view];   // mockupViews: ["front", "back"] shows both photos as Front view / Back view thumbnails
    product.colors.forEach(c => {
      const m = {};
      views.forEach(v => { m[v] = "assets/products/design-" + d.key + "-hoodie-" + c.toLowerCase().replace(/\s+/g, "-") + "-" + v + ".webp?v=" + (d.imgV || 1); });
      product.designMockups[c] = m;
    });
    const firstMock = product.designMockups[product.colors[0]][view];
    product.gallery = [firstMock];
    product.image = product.heroImage = firstMock;
  }
  if (d.kind === "Photo Frame"){
    product.orientations = ["Landscape", "Portrait"];   // the artwork is wider than tall
  }
  PRODUCTS.push(product);
});

/* Two kinds of product, kept apart everywhere (shop filter, product cards, home page):
     "upload" = one of the 5 main blank products. The customer uploads or builds their own design.
     "design" = a ready-made design product (DESIGN_PRODUCTS above). It already has a design; the customer can still change the design, colour and size. */
const PRODUCT_TYPES = {
  upload: { label: "Upload Your Design", short: "Your design", cta: "Upload Design", blurb: "Pick a product, then upload your own artwork, logo or photo, or build a design in the studio." },
  design: { label: "Ready-Made Designs", short: "Ready-made", cta: "Customize", blurb: "Finished designs on real products. Order as it is, or change the name, colours and size." }
};
PRODUCTS.forEach(p => { p.productType = p.designProduct ? "design" : "upload"; p.collections = p.collections || []; });
// Is a product in a shop category? Its product category, one of its collections, or the catch-all "Gifts".
const productInCategory = (p, c) => c === "Gifts" || p.category === c || p.collections.includes(c);
const getProductsByType = (type) => PRODUCTS.filter(p => p.productType === type);

const CATEGORIES = [
  { name: "T-Shirts", desc: "Wear your personality.", image: "assets/products/tee-lucky-green.webp" },
  { name: "Mugs", desc: "Start your day with something personal.", image: "assets/products/mug-category-mockup.webp" },
  { name: "Photo Frames", desc: "Turn memories into something tangible.", image: "assets/products/photo-frame-category.webp" },
  { name: "Hoodies", desc: "Comfort with your own style.", image: "assets/products/hoodie-blue.webp" },
  { name: "Tote Bags", desc: "Carry something uniquely yours.", image: "assets/products/tote-canvas.webp" },
  { name: COL.birthday, desc: "Birthday gifts made personal.", image: "assets/products/category-birthday-mug.webp" },
  { name: COL.islamic, desc: "Gifts for Hajj, Umrah and Islamic occasions.", image: "assets/products/category-islamic-mug.webp" },
  { name: "Gifts", desc: "Make every occasion special.", image: "assets/products/personalized-gift-category.webp" }
];

// No customer testimonials are shown until genuine, approved ones are supplied by the owner.
const TESTIMONIALS = [];

/* Utility: format price stored in cents-free integer (e.g. 1499 = Rs. 1,499) */
function formatPrice(amount){
  return "Rs. " + amount.toLocaleString("en-PK");
}

/* Utility: compact count for "N people searched for this" (e.g. 120300 -> "120.3k") */
function formatCount(n){
  if (n >= 1000){
    return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return String(n);
}

/* Wooden frame overlays for the Design Studio (products with frameStage: true).
   One transparent PNG-style overlay per size x orientation, built from the supplied frame photo
   with mitred corners. `inset` = [top,right,bottom,left] of the print opening as a % of the whole
   frame image; `print` = [width,height] of the print in cm for that orientation. */
const FRAME_LAYOUTS = {
  "a6|portrait": {
    "file": "assets/frames/frame-a6-portrait.webp",
    "w": 948,
    "h": 1400,
    "inset": [
      6.0,
      8.861,
      6.0,
      8.861
    ],
    "print": [
      9.5,
      15
    ]
  },
  "a6|landscape": {
    "file": "assets/frames/frame-a6-landscape.webp",
    "w": 1400,
    "h": 948,
    "inset": [
      8.861,
      6.0,
      8.861,
      6.0
    ],
    "print": [
      15,
      9.5
    ]
  },
  "a5|portrait": {
    "file": "assets/frames/frame-a5-portrait.webp",
    "w": 1013,
    "h": 1400,
    "inset": [
      6.0,
      8.292,
      6.0,
      8.292
    ],
    "print": [
      12,
      17.5
    ]
  },
  "a5|landscape": {
    "file": "assets/frames/frame-a5-landscape.webp",
    "w": 1400,
    "h": 1013,
    "inset": [
      8.292,
      6.0,
      8.292,
      6.0
    ],
    "print": [
      17.5,
      12
    ]
  },
  "a4|portrait": {
    "file": "assets/frames/frame-a4-portrait.webp",
    "w": 1030,
    "h": 1400,
    "inset": [
      6.0,
      8.155,
      6.0,
      8.155
    ],
    "print": [
      21,
      30
    ]
  },
  "a4|landscape": {
    "file": "assets/frames/frame-a4-landscape.webp",
    "w": 1400,
    "h": 1030,
    "inset": [
      8.155,
      6.0,
      8.155,
      6.0
    ],
    "print": [
      30,
      21
    ]
  },
  "a3|portrait": {
    "file": "assets/frames/frame-a3-portrait.webp",
    "w": 1039,
    "h": 1400,
    "inset": [
      6.0,
      8.085,
      6.0,
      8.085
    ],
    "print": [
      29.7,
      42
    ]
  },
  "a3|landscape": {
    "file": "assets/frames/frame-a3-landscape.webp",
    "w": 1400,
    "h": 1039,
    "inset": [
      8.085,
      6.0,
      8.085,
      6.0
    ],
    "print": [
      42,
      29.7
    ]
  }
};

/* Layout for a chosen size + orientation, e.g. ("A4 - 21 × 30 cm", "Landscape"). */
function getFrameLayout(product, size, orientation){
  if (!product || !product.frameStage) return null;
  const code = String(size || "").slice(0, 2).toLowerCase();
  const o = String(orientation || "Portrait").toLowerCase() === "landscape" ? "landscape" : "portrait";
  return FRAME_LAYOUTS[code + "|" + o] || null;
}

/* Search-friendly address of a product page, e.g. "custom-printed-classic-cotton-t-shirt.html".
   One real HTML file per product is written by tools/build-product-pages.js, so Google and WhatsApp
   see the right title, photo and description without running JavaScript. */
function gfxProductSlug(p){
  const raw = (p && p.name) || (p && p.seo && p.seo.h1) || "product";
  return String(raw).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function gfxProductURL(p){ return gfxProductSlug(p) + ".html"; }

function getProductById(id){
  return PRODUCTS.find(p => p.id === Number(id));
}

function starString(rating){
  const full = Math.round(rating);
  return "★★★★★☆☆☆☆☆".slice(5 - full, 10 - full);
}

/* Unit price of a product for a chosen color + packaging. Products with variantPrices
   (e.g. the mug) price each color/packaging pair separately; every other product
   just uses its base price. */
function getVariantPrice(product, color, packaging, size){
  if (product && product.variantPrices){
    const key = (product.priceBy === "size" ? size : color) + "|" + (packaging == null ? "" : packaging);
    const v = product.variantPrices[key];
    if (typeof v === "number") return v;
  }
  return product.price;
}

/* Packaging options offered for a size. Products with packagingsBySize (e.g. the framed poster,
   where Premium Box is only offered for A6 and A5) list them per size; everyone else uses packagings. */
function getPackagingsFor(product, size){
  if (product && product.packagingsBySize && product.packagingsBySize[size]) return product.packagingsBySize[size];
  return (product && product.packagings) || null;
}

/* Availability + price validity per colour/size. Products can list sizes that cannot be ordered in a
   given colour with  unavailable: { "Black": ["M", "L"] }.  A variant is orderable only when it is not
   listed there AND it has a valid retail price (size-priced products need a number in variantPrices). */
function isVariantAvailable(product, color, size){
  const list = product && product.unavailable && product.unavailable[color];
  return !(list && list.indexOf(size) !== -1);
}
function hasValidVariantPrice(product, color, packaging, size){
  if (!product) return false;
  if (product.variantPrices){
    const key = (product.priceBy === "size" ? size : color) + "|" + (packaging == null ? "" : packaging);
    const v = product.variantPrices[key];
    return typeof v === "number" && isFinite(v) && v > 0;
  }
  return typeof product.price === "number" && isFinite(product.price) && product.price > 0;
}
function isVariantOrderable(product, color, packaging, size){
  return isVariantAvailable(product, color, size) && hasValidVariantPrice(product, color, packaging, size);
}
/* Lowest and highest price a customer can actually order for this product, taken from the same
   variant price table the product page, customizer and cart use. Returns null when nothing is orderable. */
function getPriceRange(product){
  if (!product) return null;
  const colors = product.colors && product.colors.length ? product.colors : [null];
  const sizes = product.sizes && product.sizes.length ? product.sizes : [null];
  let min = Infinity, max = -Infinity;
  colors.forEach(c => sizes.forEach(sz => {
    const packs = (typeof getPackagingsFor === "function" ? getPackagingsFor(product, sz) : null) || [null];
    (packs.length ? packs : [null]).forEach(pk => {
      if (!isVariantOrderable(product, c, pk, sz)) return;
      const v = getVariantPrice(product, c, pk, sz);
      if (v < min) min = v;
      if (v > max) max = v;
    });
  }));
  return isFinite(min) ? { min: min, max: max } : null;
}

/* Price of printing ONE side: the Front side when the product has one, otherwise its first priced side.
   Returns 0 when printing is already included in the product price (e.g. photo frames). */
function getOneSidePrintPrice(product){
  const sides = (product && product.sides || []).filter(s => s.price > 0);
  if (!sides.length) return 0;
  const front = sides.find(s => s.id === "front");
  return (front || sides[0]).price;
}

/* Price of printing EVERY side the product offers (0 when printing is already included). */
function getAllSidesPrintPrice(product){
  return (product && product.sides || []).reduce((sum, s) => sum + (s.price > 0 ? s.price : 0), 0);
}

/* The two prices shown to customers (cards and product page), from the central price table:
   min = lowest product price + printing ONE side.
   max = highest product price + printing ALL sides + delivery. */
function getDisplayPriceRange(product){
  const r = getPriceRange(product);
  if (!r) return null;
  return { min: r.min + getOneSidePrintPrice(product), max: r.max + getAllSidesPrintPrice(product) + SHIPPING_FEE };
}

/* Shared selector markup (product + customize pages). Products with namedSwatches show the colour
   name next to the swatch (accessible, with a visible selected state); others keep the plain dot. */
function colorSwatchHTML(product, color, isSelected){
  const state = isSelected ? " selected" : "";
  if (product && product.namedSwatches){
    return `<button type="button" class="swatch swatch-chip${state}" data-color="${color}" aria-pressed="${isSelected}">` +
      `<span class="swatch-dot" style="background:${colorToHex(color)}" aria-hidden="true"></span>` +
      `<span class="swatch-name">${color}</span><span class="swatch-check" aria-hidden="true">✓</span></button>`;
  }
  return `<button type="button" class="swatch${state}" style="background:${colorToHex(color)}" data-color="${color}" aria-label="${color}" title="${color}"></button>`;
}
function sizePillHTML(product, size, isSelected, color){
  const ok = isSizeOrderable(product, color, size);
  if (ok) return `<button type="button" class="pill${isSelected ? " selected" : ""}" data-size="${size}" aria-pressed="${isSelected}">${size}</button>`;
  return `<button type="button" class="pill unavailable" data-size="${size}" disabled aria-disabled="true" aria-label="${size}, not available in ${color}" title="Not available in ${color}">${size}</button>`;
}
/* A size is orderable in a colour if it is available there and at least one of its packagings
   (or the plain product, when it has none) has a valid retail price. */
function isSizeOrderable(product, color, size){
  if (!isVariantAvailable(product, color, size)) return false;
  const packs = getPackagingsFor(product, size);
  if (!packs || !packs.length) return hasValidVariantPrice(product, color, null, size);
  return packs.some(pk => hasValidVariantPrice(product, color, pk, size));
}
function firstOrderableSize(product, color){
  return (product.sizes || []).find(s => isSizeOrderable(product, color, s)) || null;
}

/* Utility: swatch color for a color name (used by product + customize pages) */
function colorToHex(name){
  const map = {
    White: "#F5F4F0", Black: "#1B1C1E", Navy: "#1F2A44", Grey: "#9C9A93",
    Maroon: "#5B1F26", Natural: "#E7DFCB", Oak: "#C9A66B", Walnut: "#5B3A29",
    "Dark Walnut": "#4A2E1F", "Dark Brown Wood": "#4A2E1F", Gold: "#C9A24B", Clear: "#E9E9EA", Maple: "#D8B98A",
    Matte: "#DAD7CF", Glossy: "#EFEDE7", Silver: "#C7C7C9", "Pale Yellow": "#F3E7B8", Sage: "#B7C4B0",
    "Sky Blue": "#AEC4D1", Mustard: "#E2A033", Beige: "#CFAD8C", Brown: "#5C3120",
    Red: "#D6212B", Orange: "#F26A1B", "Light Blue": "#22A7EB", "Royal Blue": "#1B2A8C",
    Pink: "#F25C88", Purple: "#6A1FE0", "Light Green": "#8CC63F", "Off-White": "#F1ECDF", "Heather Grey": "#A9ACB0", "Light Pink": "#F4C6D0", "Charcoal Grey": "#3B3E43"
  };
  return map[name] || "#CFCBC0";
}

/* Products that can be opened in the Design Studio (customize.html) */
function getCustomizableProducts(){
  return PRODUCTS.filter(p => p.customizable !== false && !p.designProduct);   // design products open on their blank product
}

/* Print Sides for the Design Studio. Products with their own `sides` array (see the
   T-Shirt / Hoodie entries above) get the multi-side picker; everything else falls
   back to a single implicit side so the rest of customize.js can treat every product
   the same way. */
function getEffectiveSides(p){
  if (p.sides && p.sides.length) return p.sides;
  return [{ id: "default", label: p.name, price: 0, view: "garment", printArea: p.printArea || "" }];
}

/* Link to the customization page with a product pre-selected */
function customizeURL(id){
  const p = getProductById(id);
  // A ready-made design product opens the Design Studio on its blank product with the design already placed
  if (p && p.designProduct) return "customize.html?id=" + encodeURIComponent(p.baseId) + "&template=" + encodeURIComponent(p.templateId);
  return "customize.html?id=" + encodeURIComponent(id);
}

/* Preview photo for a chosen color (falls back to the product's main photo when it has no per-color photos) */
function getColorImage(product, color){
  return (product.colorImages && product.colorImages[color]) || product.gallery[0];
}

/* Design Studio stage photo for a given Print Side + color (see customize.html).
   Prefers the side-specific mockup (frontColorImages / backColorImages) set on the
   product, falling back to the ordinary color photo for products that don't have
   dedicated Design Studio mockups. */
function getStageImage(product, color, sideId){
  if (product.sideColorImages && product.sideColorImages[sideId] && product.sideColorImages[sideId][color]){
    return product.sideColorImages[sideId][color];
  }
  if (sideId === "back" && product.backColorImages && product.backColorImages[color]){
    return product.backColorImages[color];
  }
  if (product.frontColorImages && product.frontColorImages[color]){
    return product.frontColorImages[color];
  }
  return getColorImage(product, color);
}

/* True when the printable surface of this product in this color is dark. Mugs only
   change handle/inside color, so their printable body stays light (see lightBody). */
function isDarkSurface(product, name){
  if (product && product.lightBody) return false;
  return isDarkColor(name);
}

/* True for dark colors - used to pick a readable default text color on dark garments */
function isDarkColor(name){
  const hex = colorToHex(name).replace("#", "");
  const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) < 110;
}

/* ---------- Highlight labels (home "New & Winter Picks" section + labels on product cards) ----------
   List a product id and the labels it should wear. Use any short word: "New", "Winter", "Summer", "Eid", "Sale".
   The home section shows every product that has a label (newest first, products with more labels first).
   Remove an id to un-feature a product. Changing the season = change "Winter" to "Summer" below. */
const PRODUCT_BADGES = {
  5:   ["Winter"],          // Custom Printed Unisex Hoodie
  107: ["New"],             // Pastel Birthday Photo Mug
  108: ["New"],             // Pastel Birthday Polaroid Collage Mug
  109: ["New", "Winter"],   // Nature Life Partridge Hoodie
  110: ["New", "Winter"],   // Majestic Markhor Mountain Hoodie
  111: ["New", "Winter"],   // Antarctica Better Together Penguin Hoodie
  112: ["New", "Winter"],   // Men of Fajr Hoodie
  113: ["New", "Winter"]    // Men of Fajr Rise Before the Sun Hoodie
};
PRODUCTS.forEach(p => { if (PRODUCT_BADGES[p.id]) p.badges = PRODUCT_BADGES[p.id]; });

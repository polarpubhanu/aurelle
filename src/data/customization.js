// Shared product list and customization options for AURELLE

const assets = require.context("../Assets", true, /\.(png|jpg|jpeg|webp)$/i);

export function getAsset(fileName) {
  if (!fileName) return "";
  if (
    fileName.startsWith("data:") ||
    fileName.startsWith("http") ||
    fileName.startsWith("/")
  ) {
    return fileName;
  }

  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

export const CATALOG_PRODUCTS = [
  // SKINCARE (12)
  {
    id: 101,
    name: "Facewash",
    category: "Skincare",
    price: 199,
    image: "facewash.png",
    description: "Daily gentle face cleansing for fresh, balanced skin."
  },
  {
    id: 102,
    name: "Reginald Sunscreen",
    category: "Skincare",
    price: 499,
    image: "sunscreen.png",
    description: "Lightweight daily sun protection with a smooth finish."
  },
  {
    id: 103,
    name: "Vitamin C Face Serum",
    category: "Skincare",
    price: 599,
    image: "faceserum'.png",
    description: "Brightening skincare serum for a natural, radiant glow."
  },
  {
    id: 104,
    name: "Hydrating Moisturizer",
    category: "Skincare",
    price: 449,
    image: "moisture.png",
    description: "Deep daily skin hydration for soft and supple skin."
  },
  {
    id: 105,
    name: "Glow Face Mask",
    category: "Skincare",
    price: 399,
    image: "facemask.png",
    description: "Refreshing facial mask for smooth and glowing skin."
  },
  {
    id: 106,
    name: "Daily Moisturizer",
    category: "Skincare",
    price: 449,
    image: "dailymoist.png",
    description: "Lightweight everyday hydration suitable for all skin types."
  },
  {
    id: 107,
    name: "Rosewater Glow Toner",
    category: "Skincare",
    price: 349,
    image: "toner.jpg",
    description: "Hibiscus & rosewater toner to refresh, tone, and brighten skin."
  },
  {
    id: 108,
    name: "Niacinamide Moisture Gel",
    category: "Skincare",
    price: 599,
    image: "nightcream.jpg",
    description: "Lightweight brightening gel cream for smooth, even-toned skin."
  },
  {
    id: 109,
    name: "Silk Body Lotion",
    category: "Skincare",
    price: 449,
    image: "bodylotion.jpg",
    description: "Fragrance-free nourishing lotion for soft, hydrated skin all day."
  },
  {
    id: 110,
    name: "Salicylic Foaming Cleanser",
    category: "Skincare",
    price: 329,
    image: "cleanserfoam.jpg",
    description: "Soap-free foaming facewash for clear, blemish-prone skin."
  },
  {
    id: 111,
    name: "Botanical Face Serum",
    category: "Skincare",
    price: 549,
    image: "botanicalserum.jpg",
    description: "Nourishing plant-oil dropper serum for lasting daily radiance."
  },
  {
    id: 112,
    name: "Velvet Hand & Face Cream",
    category: "Skincare",
    price: 379,
    image: "hydratingcream.jpg",
    description: "Rich soothing cream crafted for soft skin morning and night."
  },

  // HAIRCARE (4)
  {
    id: 201,
    name: "Plix Shampoo",
    category: "Haircare",
    price: 600,
    image: "shampoo.png",
    description: "Nourishing hair cleansing and everyday scalp care."
  },
  {
    id: 202,
    name: "Hair Conditioner",
    category: "Haircare",
    price: 350,
    image: "condit.png",
    description: "Smooth, frizz-free hair conditioning for daily shine."
  },
  {
    id: 203,
    name: "Argan Repair Hair Serum",
    category: "Haircare",
    price: 549,
    image: "hairserum.jpg",
    description: "Golden amber glass serum for silky shine and frizz control."
  },
  {
    id: 204,
    name: "Botanical Scalp & Hair Oil",
    category: "Haircare",
    price: 429,
    image: "hairoil.jpg",
    description: "Eucalyptus-infused lightweight oil to nourish roots and scalp."
  },

  // MAKEUP (5)
  {
    id: 301,
    name: "Lakme Lipstick",
    category: "Makeup",
    price: 199,
    image: "lipstick.png",
    description: "Rich, smooth everyday lip colour with comfortable wear."
  },
  {
    id: 302,
    name: "Rose Lip Balm",
    category: "Makeup",
    price: 199,
    image: "lipbalm.png",
    description: "Nourishing tint for soft, hydrated and healthy lips."
  },
  {
    id: 303,
    name: "Hydrating Lip Gloss",
    category: "Makeup",
    price: 299,
    image: "lipgloss.png",
    description: "Luminous non-sticky shine for glossy everyday lips."
  },
  {
    id: 304,
    name: "Velvet Liquid Matte Lipstick",
    category: "Makeup",
    price: 299,
    image: "liquidlipstick.jpg",
    description: "Long-wear richly pigmented liquid matte finish in bold shades."
  },
  {
    id: 305,
    name: "Silk Glow BB Cream & Blush Kit",
    category: "Makeup",
    price: 749,
    image: "foundation.jpg",
    description: "Flawless base coverage paired with warm rosy cheek shades."
  },

  // FRAGRANCE (6)
  {
    id: 401,
    name: "Denver Perfume",
    category: "Fragrance",
    price: 400,
    image: "fragrance.png",
    description: "Crisp, refreshing everyday fragrance for lasting freshness."
  },
  {
    id: 402,
    name: "Signature Perfume",
    category: "Fragrance",
    price: 800,
    image: "perfume.png",
    description: "Timeless floral and warm notes crafted for day and evening."
  },
  {
    id: 403,
    name: "Crystal Aqua Eau de Parfum",
    category: "Fragrance",
    price: 899,
    image: "bodymist.jpg",
    description: "Clean, luminous aquatic scent bottled in minimalist crystal glass."
  },
  {
    id: 404,
    name: "Chrome Fresh Eau de Toilette",
    category: "Fragrance",
    price: 749,
    image: "jasmineperfume.jpg",
    description: "Cool citrus and woody accents ideal for crisp everyday wear."
  },
  {
    id: 405,
    name: "Blush Ribbon Eau de Parfum",
    category: "Fragrance",
    price: 999,
    image: "lavenderperfume.jpg",
    description: "Romantic floral notes finished with a soft satin ribbon bow."
  },
  {
    id: 406,
    name: "Velvet Wood Reed Diffuser",
    category: "Fragrance",
    price: 799,
    image: "diffuser.jpg",
    description: "Warm amber & cedar home fragrance diffuser with rattan reeds."
  }
];

export const POPULAR_SEARCHES = [
  "Facewash",
  "Serum",
  "Lip Balm",
  "Toner",
  "Hair Serum",
  "Perfume"
];

export function searchCatalogProducts(query, products = CATALOG_PRODUCTS) {
  const raw = (query || "").trim().toLowerCase();
  if (!raw) return [];

  const compactQuery = raw.replace(/\s+/g, "");
  const tokens = raw.split(/\s+/).filter(Boolean);

  return products
    .map((item) => {
      const name = item.name.toLowerCase();
      const category = item.category.toLowerCase();
      const desc = (item.description || "").toLowerCase();
      const compactName = name.replace(/\s+/g, "");
      const combined = `${name} ${category} ${desc}`;

      let score = 0;
      if (name === raw || compactName === compactQuery) score += 100;
      else if (name.startsWith(raw) || compactName.startsWith(compactQuery))
        score += 70;
      else if (name.includes(raw) || compactName.includes(compactQuery))
        score += 50;
      else if (category.includes(raw)) score += 35;
      else if (desc.includes(raw)) score += 20;

      if (tokens.length > 0 && tokens.every((t) => combined.includes(t))) {
        score += 25;
      }

      if (
        score === 0 &&
        compactQuery.length >= 3 &&
        compactName.includes(compactQuery.slice(0, -1))
      ) {
        score += 15;
      }

      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .map((entry) => entry.item);
}

export function normalizeCategory(category) {
  const c = (category || "").toLowerCase();
  if (c.includes("hair")) return "Haircare";
  if (c.includes("make")) return "Makeup";
  if (c.includes("frag") || c.includes("perf")) return "Fragrance";
  return "Skincare";
}

export function findCatalogProduct(nameOrProduct) {
  if (!nameOrProduct) return CATALOG_PRODUCTS[0];
  const name =
    typeof nameOrProduct === "string" ? nameOrProduct : nameOrProduct.name;
  const matched = CATALOG_PRODUCTS.find(
    (item) => item.name.toLowerCase() === (name || "").toLowerCase()
  );
  if (matched) return matched;
  if (typeof nameOrProduct === "object") {
    return {
      id: nameOrProduct.id || Date.now(),
      name: nameOrProduct.name,
      category: normalizeCategory(nameOrProduct.category),
      price: Number(nameOrProduct.price) || 0,
      image: nameOrProduct.image || "logo.png",
      description: nameOrProduct.description || ""
    };
  }
  return CATALOG_PRODUCTS[0];
}

// Product-type customization profiles (parts, chemicals/ingredients, and extras)
export const PRODUCT_PROFILES = {
  serum: {
    typeLabel: "Serum",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Serum Chemical / Active Mix",
    ingredientsHint:
      "Add rare active combinations for your skin type, or write your own % below.",
    ingredientPlaceholder: "e.g. Azelaic Acid 10% + Kojic Acid 1%",
    parts: [
      { id: "bottle", label: "Dropper Bottle", hint: "Glass serum bottle colour", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "cap", label: "Dropper Cap", hint: "Top pipette collar & bulb", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Bottle label colour or photo", defaultHex: "#E2E9E2", defaultName: "Soft Sage" },
      { id: "box", label: "Outer Box", hint: "Box colour or photo", defaultHex: "#C47A5A", defaultName: "Terracotta" }
    ],
    ingredients: [
      { id: "niacinamide-5", label: "Niacinamide 5%", price: 49, description: "Helps with pores, oil control, and uneven tone." },
      { id: "hyaluronic-2", label: "Hyaluronic Acid 2%", price: 59, description: "Deep hydration and plump feel." },
      { id: "alpha-arbutin-2", label: "Alpha Arbutin 2%", price: 79, description: "Targets dark spots and dullness." },
      { id: "ferulic-acid", label: "Ferulic Acid 0.5%", price: 69, description: "Pairs well with Vitamin C for stability." },
      { id: "kojic-acid-1", label: "Kojic Acid 1%", price: 79, description: "Brightening active for marks and tanning." },
      { id: "salicylic-1", label: "Salicylic Acid 1%", price: 49, description: "Unclogs pores for acne-prone skin." },
      { id: "retinol-03", label: "Retinol 0.3%", price: 89, description: "Night-time active for smooth texture." },
      { id: "peptides", label: "Multi-Peptide Complex", price: 99, description: "Supports firm, healthy skin barrier." }
    ],
    addons: [
      { id: "spare-dropper", label: "Spare Glass Dropper", price: 39, description: "Extra glass dropper cap." },
      { id: "uv-amber", label: "UV Dark Amber Bottle", price: 59, description: "Protects active chemicals from sunlight." },
      { id: "engraving", label: "Name on Label", price: 49, description: "Print your name on the bottle." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  },

  cleanser: {
    typeLabel: "Cleanser",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Facewash Chemical / Active Mix",
    ingredientsHint:
      "Pick extra cleansing actives for your facewash or enter your own mix.",
    ingredientPlaceholder: "e.g. Salicylic Acid 1% + Zinc PCA",
    parts: [
      { id: "body", label: "Bottle / Tube", hint: "Main cleanser container", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "cap", label: "Pump / Flip Cap", hint: "Top dispenser head", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Label colour or photo", defaultHex: "#E2E9E2", defaultName: "Soft Sage" }
    ],
    ingredients: [
      { id: "salicylic-2", label: "Salicylic Acid 2%", price: 49, description: "Helps clear blackheads and excess oil." },
      { id: "glycolic-acid", label: "Glycolic Acid 3%", price: 59, description: "Gentle exfoliating wash for glow." },
      { id: "lactic-acid", label: "Lactic Acid 2%", price: 49, description: "Mild exfoliation for dry skin." },
      { id: "niacinamide-2", label: "Niacinamide 2%", price: 39, description: "Calms redness while cleansing." },
      { id: "zinc-pca", label: "Zinc PCA", price: 49, description: "Balances sebum and shine." },
      { id: "panthenol-b5", label: "Panthenol (Vitamin B5)", price: 39, description: "Keeps skin soft after washing." },
      { id: "tea-tree", label: "Tea Tree Oil", price: 35, description: "Fresh feel for blemish-prone skin." },
      { id: "ceramides", label: "Ceramides", price: 59, description: "Protects skin barrier during wash." }
    ],
    addons: [
      { id: "face-brush", label: "Silicone Face Brush", price: 89, description: "Soft brush for gentle cleansing." },
      { id: "travel-bottle", label: "Travel Mini Bottle (50ml)", price: 69, description: "Small refillable carry bottle." },
      { id: "engraving", label: "Name on Bottle", price: 49, description: "Print your name on the front label." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  },

  sunscreen: {
    typeLabel: "Sunscreen",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Sunscreen Filters & Actives",
    ingredientsHint:
      "Choose UV filter types or skincare actives to add into your sunscreen.",
    ingredientPlaceholder: "e.g. Zinc Oxide + Niacinamide 4%",
    parts: [
      { id: "body", label: "Tube Body", hint: "Main sunscreen tube", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "cap", label: "Flip Cap", hint: "Bottom / top flip lid", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Label colour or photo", defaultHex: "#E2E9E2", defaultName: "Soft Sage" }
    ],
    ingredients: [
      { id: "zinc-oxide", label: "Zinc Oxide (Mineral)", price: 69, description: "Gentle mineral UV shield." },
      { id: "titanium-dioxide", label: "Titanium Dioxide", price: 59, description: "Extra UVA/UVB coverage." },
      { id: "niacinamide-4", label: "Niacinamide 4%", price: 49, description: "Helps fade sun marks & oil." },
      { id: "squalane", label: "Squalane", price: 49, description: "Light non-greasy moisture." },
      { id: "hyaluronic", label: "Hyaluronic Acid", price: 49, description: "Hydrating finish under makeup." },
      { id: "vitamin-e", label: "Vitamin E (Tocopherol)", price: 39, description: "Antioxidant sun care support." },
      { id: "centella", label: "Centella (Cica)", price: 59, description: "Soothes sensitive skin." }
    ],
    addons: [
      { id: "pocket-tube", label: "Reapply Mini Tube", price: 79, description: "Small tube for easy touch-ups." },
      { id: "travel-pouch", label: "Zip Pouch", price: 99, description: "Soft pouch for beach or bag." },
      { id: "engraving", label: "Name on Tube", price: 49, description: "Add your name to the label." }
    ]
  },

  cream: {
    typeLabel: "Moisturizer / Cream",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Cream Chemical / Active Mix",
    ingredientsHint:
      "Add hydrating or treatment actives suited to your skin needs.",
    ingredientPlaceholder: "e.g. Urea 5% + Tranexamic Acid 2%",
    parts: [
      { id: "body", label: "Jar / Tube", hint: "Main cream container", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "cap", label: "Lid / Cap", hint: "Top twist lid or cap", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Label colour or photo", defaultHex: "#E2E9E2", defaultName: "Soft Sage" },
      { id: "box", label: "Outer Box", hint: "Box colour or photo", defaultHex: "#C47A5A", defaultName: "Terracotta" }
    ],
    ingredients: [
      { id: "ceramides-mix", label: "Ceramides NP/AP/EOP", price: 69, description: "Strengthens dry skin barrier." },
      { id: "tranexamic-2", label: "Tranexamic Acid 2%", price: 79, description: "Helps reduce stubborn spots." },
      { id: "urea-5", label: "Urea 5%", price: 49, description: "Softens very dry or rough skin." },
      { id: "niacinamide-5", label: "Niacinamide 5%", price: 49, description: "Evens skin tone and texture." },
      { id: "hyaluronic-ha", label: "Hyaluronic Acid", price: 59, description: "Long-lasting moisture lock." },
      { id: "squalane", label: "Squalane", price: 49, description: "Lightweight smooth feel." },
      { id: "panthenol", label: "Panthenol (B5)", price: 39, description: "Soothes irritated skin." },
      { id: "shea-butter", label: "Shea Butter", price: 35, description: "Rich extra nourishment." }
    ],
    addons: [
      { id: "spatula", label: "Cream Spatula", price: 29, description: "Small clean applicator spoon." },
      { id: "travel-jar", label: "Mini Travel Jar", price: 59, description: "Small jar for travel." },
      { id: "engraving", label: "Name on Lid", price: 59, description: "Print your name or initials." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  },

  tonerMask: {
    typeLabel: "Toner / Mask",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Toner / Mask Active Mix",
    ingredientsHint:
      "Select acids, clays, or soothing chemicals to add to your formula.",
    ingredientPlaceholder: "e.g. Glycolic Acid 5% + PHA 2%",
    parts: [
      { id: "body", label: "Bottle / Jar", hint: "Main bottle or mask jar", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "cap", label: "Cap / Lid", hint: "Top cap or lid colour", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Label colour or photo", defaultHex: "#E2E9E2", defaultName: "Soft Sage" }
    ],
    ingredients: [
      { id: "glycolic-5", label: "Glycolic Acid 5%", price: 59, description: "Exfoliating AHA for brightness." },
      { id: "lactic-5", label: "Lactic Acid 5%", price: 59, description: "Mild AHA for smoother skin." },
      { id: "pha-2", label: "PHA (Gluconolactone) 2%", price: 69, description: "Gentle acid for sensitive skin." },
      { id: "salicylic-1", label: "Salicylic Acid 1%", price: 49, description: "Keeps pores clear." },
      { id: "kaolin-clay", label: "Kaolin Clay", price: 39, description: "Absorbs excess oil gently." },
      { id: "alpha-arbutin", label: "Alpha Arbutin 1%", price: 69, description: "Helps brighten dull skin." },
      { id: "niacinamide-4", label: "Niacinamide 4%", price: 49, description: "Minimizes pores & redness." }
    ],
    addons: [
      { id: "spray-top", label: "Spray Mist Nozzle", price: 39, description: "Switch cap to fine mist spray." },
      { id: "cotton-pads", label: "Soft Cotton Pads Pack", price: 49, description: "Pack of reusable/soft pads." },
      { id: "engraving", label: "Name on Label", price: 49, description: "Add your name to the bottle." }
    ]
  },

  hairOilSerum: {
    typeLabel: "Hair Oil / Serum",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Hair Oil / Serum Active Mix",
    ingredientsHint:
      "Add scalp actives or oils rarely combined in regular store bottles.",
    ingredientPlaceholder: "e.g. Redensyl 3% + Rosemary + Biotin",
    parts: [
      { id: "bottle", label: "Glass Bottle", hint: "Main oil or serum bottle", defaultHex: "#E2E9E2", defaultName: "Soft Sage" },
      { id: "cap", label: "Dropper / Pump", hint: "Dropper bulb or pump cap", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Label colour or photo", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" }
    ],
    ingredients: [
      { id: "redensyl-3", label: "Redensyl 3%", price: 99, description: "Popular active for hair density." },
      { id: "procapil", label: "Procapil", price: 89, description: "Supports stronger hair roots." },
      { id: "caffeine-1", label: "Caffeine 1%", price: 59, description: "Stimulates scalp circulation." },
      { id: "biotin", label: "Biotin (Vitamin B7)", price: 49, description: "Supports thicker-looking strands." },
      { id: "rosemary", label: "Rosemary Extract", price: 49, description: "Classic scalp care botanical." },
      { id: "argan-oil", label: "Pure Argan Oil", price: 69, description: "Tames frizz and adds shine." },
      { id: "keratin", label: "Hydrolyzed Keratin", price: 69, description: "Smooths damaged hair lengths." },
      { id: "jojoba", label: "Jojoba Oil", price: 45, description: "Lightweight non-sticky oil." }
    ],
    addons: [
      { id: "scalp-comb", label: "Scalp Massager Comb", price: 89, description: "Helps apply oil evenly." },
      { id: "spare-dropper", label: "Spare Dropper", price: 39, description: "Extra glass dropper cap." },
      { id: "engraving", label: "Name on Label", price: 49, description: "Print your name on the bottle." }
    ]
  },

  shampooConditioner: {
    typeLabel: "Haircare Wash",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Shampoo / Conditioner Actives",
    ingredientsHint:
      "Pick scalp or hair-repair ingredients to mix into your bottle.",
    ingredientPlaceholder: "e.g. Ketoconazole 1% + Salicylic Acid 1%",
    parts: [
      { id: "body", label: "Bottle Body", hint: "Main bottle colour", defaultHex: "#E2E9E2", defaultName: "Soft Sage" },
      { id: "cap", label: "Pump / Flip Cap", hint: "Top dispenser colour", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Label colour or photo", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" }
    ],
    ingredients: [
      { id: "ketoconazole-1", label: "Ketoconazole 1%", price: 89, description: "Targets stubborn dandruff." },
      { id: "piroctone", label: "Piroctone Olamine", price: 79, description: "Gentle anti-flake scalp care." },
      { id: "salicylic-1", label: "Salicylic Acid 1%", price: 49, description: "Clears scalp buildup." },
      { id: "keratin-pro", label: "Keratin Protein", price: 69, description: "Smooths dry and frizzy hair." },
      { id: "biotin-b7", label: "Biotin", price: 49, description: "Helps strengthen weak strands." },
      { id: "amino-acids", label: "Amino Acids", price: 59, description: "Adds bounce and shine." },
      { id: "panthenol-b5", label: "Panthenol (B5)", price: 39, description: "Locks in light moisture." },
      { id: "argan", label: "Argan Oil", price: 59, description: "Soft detangling finish." }
    ],
    addons: [
      { id: "wide-comb", label: "Wide-Tooth Comb", price: 79, description: "Gentle wet-hair detangling." },
      { id: "travel-bottle", label: "Mini Travel Bottle", price: 69, description: "Carry size 50ml bottle." },
      { id: "engraving", label: "Name on Label", price: 49, description: "Print your name on the bottle." }
    ]
  },

  lipMakeup: {
    typeLabel: "Lip Product",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Lip Formula Ingredients",
    ingredientsHint:
      "Add caring lip ingredients or SPF filters into your chosen shade.",
    ingredientPlaceholder: "e.g. Peptides + SPF 15 + Hyaluronic Acid",
    parts: [
      { id: "shade", label: "Lip Shade", hint: "Custom lip colour (any shade)", defaultHex: "#C47A5A", defaultName: "Terracotta Rose" },
      { id: "case", label: "Tube / Case", hint: "Outer tube colour", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "collar", label: "Cap / Ring", hint: "Top lid or gold ring", defaultHex: "#D4AF37", defaultName: "Soft Gold" },
      { id: "label", label: "Label / Lid Print", hint: "Photo or colour panel", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" }
    ],
    ingredients: [
      { id: "hyaluronic-lip", label: "Hyaluronic Acid", price: 49, description: "Smooth hydrated lip feel." },
      { id: "peptides-lip", label: "Lip Peptides", price: 69, description: "Soft plumper-looking lips." },
      { id: "spf-15", label: "SPF 15 UV Filter", price: 49, description: "Everyday sun care for lips." },
      { id: "shea-lip", label: "Shea Butter", price: 29, description: "Prevents dryness and cracks." },
      { id: "vitamin-e-lip", label: "Vitamin E", price: 29, description: "Soft conditioning finish." },
      { id: "jojoba-lip", label: "Jojoba Oil", price: 39, description: "Light glossy cushion." }
    ],
    addons: [
      { id: "lip-liner", label: "Matching Lip Liner", price: 99, description: "Matched to your chosen shade." },
      { id: "mirror-charm", label: "Mini Mirror Keychain", price: 79, description: "Pocket mirror with ring." },
      { id: "engraving", label: "Name on Case", price: 59, description: "Engrave initials on the tube." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  },

  faceMakeup: {
    typeLabel: "Base Makeup",
    ingredientsTabLabel: "Ingredients",
    ingredientsHeading: "Base Formula Ingredients",
    ingredientsHint:
      "Add skin-friendly ingredients into your BB cream or blush mix.",
    ingredientPlaceholder: "e.g. Niacinamide 3% + SPF 30 Mineral",
    parts: [
      { id: "shade", label: "Base / Cheek Shade", hint: "Pick or type your exact tone", defaultHex: "#D8B094", defaultName: "Warm Beige" },
      { id: "case", label: "Tube / Compact", hint: "Outer packaging colour", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "collar", label: "Cap / Lid", hint: "Cap or lid accent", defaultHex: "#D4AF37", defaultName: "Soft Gold" },
      { id: "label", label: "Lid Photo / Print", hint: "Add a photo on the lid", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" }
    ],
    ingredients: [
      { id: "spf-30", label: "SPF 30 Mineral Filter", price: 69, description: "Built-in daily UV care." },
      { id: "niacinamide-base", label: "Niacinamide 3%", price: 49, description: "Helps with smooth skin look." },
      { id: "squalane-base", label: "Squalane", price: 49, description: "Dewy blendable finish." },
      { id: "hyaluronic-base", label: "Hyaluronic Acid", price: 49, description: "Stops cakey dry patches." },
      { id: "ceramides-base", label: "Ceramides", price: 59, description: "Supports sensitive skin." },
      { id: "centella-base", label: "Centella (Cica)", price: 49, description: "Calming green-tea feel." }
    ],
    addons: [
      { id: "sponge", label: "Blending Sponge", price: 79, description: "Soft puff for smooth blending." },
      { id: "blush-brush", label: "Mini Blush Brush", price: 99, description: "Travel-size soft brush." },
      { id: "engraving", label: "Name on Compact", price: 59, description: "Print your name on the case." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  },

  fragrance: {
    typeLabel: "Fragrance",
    ingredientsTabLabel: "Notes & Mix",
    ingredientsHeading: "Fragrance Notes / Aroma Chemicals",
    ingredientsHint:
      "Add rare fragrance molecules or scent notes to adjust how it smells.",
    ingredientPlaceholder: "e.g. Iso E Super + Ambroxan + Bergamot",
    parts: [
      { id: "bottle", label: "Glass Bottle Tint", hint: "Main glass colour", defaultHex: "#E2E9E2", defaultName: "Soft Sage" },
      { id: "cap", label: "Cap / Atomizer", hint: "Spray cap & neck", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Bottle label or photo", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "box", label: "Outer Box", hint: "Box colour or photo", defaultHex: "#C47A5A", defaultName: "Terracotta" }
    ],
    ingredients: [
      { id: "iso-e-super", label: "Iso E Super", price: 79, description: "Smooth woody skin-scent lift." },
      { id: "ambroxan", label: "Ambroxan", price: 89, description: "Clean amber warmth & longevity." },
      { id: "bergamot-oil", label: "Bergamot Oil", price: 59, description: "Bright citrus top note." },
      { id: "white-musk", label: "White Musk (Galaxolide)", price: 49, description: "Soft clean lasting base." },
      { id: "cashmeran", label: "Cashmeran", price: 79, description: "Warm spicy-woody depth." },
      { id: "vanilla-abs", label: "Vanilla Absolute", price: 69, description: "Sweet creamy base note." },
      { id: "oud-accord", label: "Oud Accord", price: 99, description: "Rich smoky evening note." },
      { id: "sandalwood", label: "Sandalwood", price: 79, description: "Calm creamy woody finish." }
    ],
    addons: [
      { id: "pocket-spray", label: "Pocket Atomizer (10ml)", price: 89, description: "Refillable travel spray." },
      { id: "satin-ribbon", label: "Ribbon Bow", price: 39, description: "Matching ribbon around the neck." },
      { id: "engraving", label: "Name on Bottle", price: 59, description: "Print your name on the label." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  },

  diffuser: {
    typeLabel: "Reed Diffuser",
    ingredientsTabLabel: "Notes & Mix",
    ingredientsHeading: "Diffuser Oil Notes / Aroma Chemicals",
    ingredientsHint:
      "Customize the room fragrance blend with extra essential oils or molecules.",
    ingredientPlaceholder: "e.g. Cedarwood + Lavender + Ambroxan",
    parts: [
      { id: "bottle", label: "Diffuser Jar", hint: "Main glass jar colour", defaultHex: "#F5F3ED", defaultName: "Aurelle Cream" },
      { id: "cap", label: "Reeds & Collar", hint: "Neck ring & reed tone", defaultHex: "#202C39", defaultName: "Midnight Navy" },
      { id: "label", label: "Front Label", hint: "Jar label or photo", defaultHex: "#E2E9E2", defaultName: "Soft Sage" },
      { id: "box", label: "Outer Box", hint: "Box colour or photo", defaultHex: "#C47A5A", defaultName: "Terracotta" }
    ],
    ingredients: [
      { id: "cedarwood", label: "Cedarwood Oil", price: 59, description: "Warm woody room scent." },
      { id: "sandalwood", label: "Sandalwood", price: 79, description: "Smooth relaxing base." },
      { id: "lavender", label: "Lavender Oil", price: 49, description: "Calm evening aroma." },
      { id: "ambroxan", label: "Ambroxan", price: 89, description: "Long-lasting room throw." },
      { id: "iso-e-super", label: "Iso E Super", price: 79, description: "Subtle airy woody lift." },
      { id: "bergamot", label: "Bergamot Oil", price: 59, description: "Fresh citrus opening." }
    ],
    addons: [
      { id: "extra-reeds", label: "Extra Reed Sticks (10)", price: 49, description: "Spare rattan reeds for stronger scent." },
      { id: "refill-oil", label: "Mini Refill Oil (30ml)", price: 149, description: "Top up your jar anytime." },
      { id: "gift-box", label: "Gift Box", price: 129, description: "Sturdy box with tissue wrap." }
    ]
  }
};

// Pick the exact profile for a given product name/category
export function getProductProfile(productOrName) {
  const obj =
    typeof productOrName === "string"
      ? findCatalogProduct(productOrName)
      : productOrName || CATALOG_PRODUCTS[0];

  const name = (obj.name || "").toLowerCase();
  const category = normalizeCategory(obj.category);

  if (name.includes("diffuser")) return PRODUCT_PROFILES.diffuser;
  if (name.includes("hair serum") || name.includes("hair oil") || name.includes("scalp"))
    return PRODUCT_PROFILES.hairOilSerum;
  if (category === "Haircare") return PRODUCT_PROFILES.shampooConditioner;
  if (category === "Fragrance") return PRODUCT_PROFILES.fragrance;
  if (name.includes("lip")) return PRODUCT_PROFILES.lipMakeup;
  if (category === "Makeup") return PRODUCT_PROFILES.faceMakeup;
  if (name.includes("serum")) return PRODUCT_PROFILES.serum;
  if (name.includes("sunscreen")) return PRODUCT_PROFILES.sunscreen;
  if (name.includes("facewash") || name.includes("cleanser"))
    return PRODUCT_PROFILES.cleanser;
  if (name.includes("toner") || name.includes("mask"))
    return PRODUCT_PROFILES.tonerMask;
  if (
    name.includes("moistur") ||
    name.includes("gel") ||
    name.includes("cream") ||
    name.includes("lotion")
  )
    return PRODUCT_PROFILES.cream;

  return PRODUCT_PROFILES.cream;
}

export function getPartsForProduct(productOrCategory) {
  if (typeof productOrCategory === "object" && productOrCategory?.name) {
    return getProductProfile(productOrCategory).parts;
  }
  const cat = normalizeCategory(productOrCategory);
  if (cat === "Haircare") return PRODUCT_PROFILES.shampooConditioner.parts;
  if (cat === "Makeup") return PRODUCT_PROFILES.lipMakeup.parts;
  if (cat === "Fragrance") return PRODUCT_PROFILES.fragrance.parts;
  return PRODUCT_PROFILES.cream.parts;
}

export const PRESET_COLORS = [
  { name: "Midnight Navy", hex: "#202C39" },
  { name: "Terracotta", hex: "#C47A5A" },
  { name: "Sage Green", hex: "#71877B" },
  { name: "Soft Sage", hex: "#E2E9E2" },
  { name: "Aurelle Cream", hex: "#F5F3ED" },
  { name: "Blush Rose", hex: "#E8B4B8" },
  { name: "Dusty Mauve", hex: "#9E6B7B" },
  { name: "Berry Plum", hex: "#6D3B56" },
  { name: "Soft Gold", hex: "#D4AF37" },
  { name: "Warm Bronze", hex: "#A47551" },
  { name: "Champagne", hex: "#EADBC8" },
  { name: "Coral Peach", hex: "#E9967A" },
  { name: "Lavender Mist", hex: "#C8B8DB" },
  { name: "Ocean Teal", hex: "#3A7D7E" },
  { name: "Ivory Pearl", hex: "#FFFFFF" },
  { name: "Obsidian Black", hex: "#1B1B1E" }
];

export const FINISH_OPTIONS = [
  { id: "matte", label: "Matte", price: 0, note: "Soft smooth look" },
  { id: "glossy", label: "Glossy", price: 0, note: "Shiny smooth finish" },
  { id: "frosted", label: "Frosted", price: 29, note: "Soft light frosted look" },
  { id: "metallic", label: "Metallic", price: 49, note: "Subtle metal shine" },
  { id: "shimmer", label: "Shimmer", price: 59, note: "Light pearl glow" }
];

export const PHOTO_PLACEMENTS = [
  { id: "front-panel", label: "Front Panel" },
  { id: "centered-badge", label: "Centered Badge" },
  { id: "full-wrap", label: "Full Wrap" },
  { id: "mini-sticker", label: "Mini Sticker" }
];

export const CUSTOM_ADDONS = [
  ...PRODUCT_PROFILES.serum.addons,
  ...PRODUCT_PROFILES.cleanser.addons,
  ...PRODUCT_PROFILES.sunscreen.addons,
  ...PRODUCT_PROFILES.cream.addons,
  ...PRODUCT_PROFILES.tonerMask.addons,
  ...PRODUCT_PROFILES.hairOilSerum.addons,
  ...PRODUCT_PROFILES.shampooConditioner.addons,
  ...PRODUCT_PROFILES.lipMakeup.addons,
  ...PRODUCT_PROFILES.faceMakeup.addons,
  ...PRODUCT_PROFILES.fragrance.addons,
  ...PRODUCT_PROFILES.diffuser.addons
].filter(
  (addon, idx, arr) => arr.findIndex((a) => a.id === addon.id) === idx
);

export const ALL_INGREDIENTS = Object.values(PRODUCT_PROFILES)
  .flatMap((p) => p.ingredients)
  .filter((ing, idx, arr) => arr.findIndex((i) => i.id === ing.id) === idx);

export const CUSTOM_COLOR_FEE = 49;
export const PHOTO_PRINT_FEE_PER_PART = 69;

export function createDefaultCustomization(productOrCategory) {
  const parts = getPartsForProduct(productOrCategory);
  const partColors = {};

  parts.forEach((part) => {
    partColors[part.id] = {
      hex: part.defaultHex,
      name: part.defaultName,
      isCustom: false
    };
  });

  return {
    partColors,
    partPhotos: {},
    finish: "matte",
    selectedAddons: [],
    selectedIngredients: [],
    customIngredient: "",
    engravingText: "",
    notes: ""
  };
}

export function isHexColor(value) {
  return /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test((value || "").trim());
}

export function hasCustomChanges(customization, productOrCategory) {
  if (!customization) return false;
  const parts = getPartsForProduct(productOrCategory);

  const hasCustomColor = parts.some((part) => {
    const selected = customization.partColors?.[part.id];
    if (!selected) return false;
    return (
      selected.isCustom ||
      selected.hex.toLowerCase() !== part.defaultHex.toLowerCase()
    );
  });

  const hasPhotos =
    Object.keys(customization.partPhotos || {}).filter(
      (key) => customization.partPhotos[key]?.dataUrl
    ).length > 0;

  const hasAddons = (customization.selectedAddons || []).length > 0;
  const hasIngredients = (customization.selectedIngredients || []).length > 0;
  const hasCustomIngredient = Boolean(
    (customization.customIngredient || "").trim()
  );
  const hasEngraving = Boolean((customization.engravingText || "").trim());
  const hasNotes = Boolean((customization.notes || "").trim());
  const hasFinish = Boolean(
    customization.finish && customization.finish !== "matte"
  );

  return (
    hasCustomColor ||
    hasPhotos ||
    hasAddons ||
    hasIngredients ||
    hasCustomIngredient ||
    hasEngraving ||
    hasNotes ||
    hasFinish
  );
}

export function getIngredientDetails(selectedIds = [], product = null) {
  const pool = product
    ? [...getProductProfile(product).ingredients, ...ALL_INGREDIENTS]
    : ALL_INGREDIENTS;
  return selectedIds
    .map((id) => pool.find((i) => i.id === id))
    .filter(Boolean);
}

export function getAddonDetails(selectedIds = [], product = null) {
  const pool = product
    ? [...getProductProfile(product).addons, ...CUSTOM_ADDONS]
    : CUSTOM_ADDONS;
  return selectedIds
    .map((id) => pool.find((a) => a.id === id))
    .filter(Boolean);
}

export function calculateCustomizationBreakdown(
  basePrice,
  customization,
  productOrCategory
) {
  const base = Number(basePrice) || 0;
  if (!customization) {
    return {
      basePrice: base,
      customColorFee: 0,
      photoCount: 0,
      photoFee: 0,
      finishFee: 0,
      ingredientCount: 0,
      ingredientsTotal: 0,
      addonsTotal: 0,
      customizationTotal: 0,
      finalPrice: base
    };
  }

  const parts = getPartsForProduct(productOrCategory);
  const usedUnlistedColor = parts.some(
    (part) => customization.partColors?.[part.id]?.isCustom
  );
  const customColorFee = usedUnlistedColor ? CUSTOM_COLOR_FEE : 0;

  const photoCount = Object.values(customization.partPhotos || {}).filter(
    (p) => p && p.dataUrl
  ).length;
  const photoFee = photoCount * PHOTO_PRINT_FEE_PER_PART;

  const finishObj = FINISH_OPTIONS.find((f) => f.id === customization.finish);
  const finishFee = finishObj ? finishObj.price : 0;

  const ingredientsTotal = getIngredientDetails(
    customization.selectedIngredients || []
  ).reduce((sum, ing) => sum + (ing.price || 0), 0);

  const addonsTotal = getAddonDetails(
    customization.selectedAddons || []
  ).reduce((sum, addon) => sum + (addon.price || 0), 0);

  const customizationTotal =
    customColorFee + photoFee + finishFee + ingredientsTotal + addonsTotal;

  return {
    basePrice: base,
    customColorFee,
    photoCount,
    photoFee,
    finishFee,
    ingredientCount: (customization.selectedIngredients || []).length,
    ingredientsTotal,
    addonsTotal,
    customizationTotal,
    finalPrice: base + customizationTotal
  };
}

export function buildCustomizationKey(productName, customization) {
  if (!customization) return `std:${(productName || "").toLowerCase()}`;
  const partColorSig = Object.keys(customization.partColors || {})
    .sort()
    .map((k) => {
      const c = customization.partColors[k];
      return `${k}:${c?.hex || ""}:${c?.name || ""}:${c?.isCustom ? 1 : 0}`;
    })
    .join("|");
  const photoSig = Object.keys(customization.partPhotos || {})
    .sort()
    .map((k) => {
      const p = customization.partPhotos[k];
      return p?.dataUrl ? `${k}:${p.fileName}:${p.placement}:${p.caption || ""}` : "";
    })
    .join("|");
  const ingSig = [...(customization.selectedIngredients || [])].sort().join(",");
  const addonSig = [...(customization.selectedAddons || [])].sort().join(",");
  return `cust:${(productName || "").toLowerCase()}:${partColorSig}:${photoSig}:${customization.finish || ""}:${ingSig}:${(customization.customIngredient || "").trim()}:${addonSig}:${(customization.engravingText || "").trim()}:${(customization.notes || "").trim()}`;
}

export function readAndCompressImage(file, maxSize = 420, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file selected."));
      return;
    }

    if (!file.type.startsWith("image/")) {
      reject(new Error("Please upload a valid image file (PNG, JPG, or WEBP)."));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      reject(new Error("Image is too large. Please choose a file under 10 MB."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read the image file."));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not load image preview."));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;

        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        try {
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          resolve(dataUrl);
        } catch {
          resolve(event.target.result);
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

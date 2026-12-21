// Shared catalog and customization metadata for AURELLE products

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

// Complete AURELLE product catalog used across Customize Studio, Navbar search, and Products page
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

// Smart search helper matching substrings, stripped spaces ("face was" -> "Facewash"), and tokens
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

      // Fuzzy prefix match when user drops the last letter(s) or makes tiny spacing mismatch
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

export const POPULAR_SEARCHES = [
  "Facewash",
  "Serum",
  "Lip Balm",
  "Toner",
  "Hair Serum",
  "Perfume"
];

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

// Customizable parts tailored to each product category
export const CATEGORY_PARTS = {
  Skincare: [
    {
      id: "body",
      label: "Bottle / Jar Body",
      hint: "Main container colour & tone",
      defaultHex: "#F5F3ED",
      defaultName: "Aurelle Cream"
    },
    {
      id: "cap",
      label: "Cap / Dropper / Pump",
      hint: "Top lid, pump head, or dropper collar",
      defaultHex: "#202C39",
      defaultName: "Midnight Navy"
    },
    {
      id: "label",
      label: "Front Label Panel",
      hint: "Wrap label colour or custom printed photo",
      defaultHex: "#E2E9E2",
      defaultName: "Soft Sage"
    },
    {
      id: "box",
      label: "Outer Box / Sleeve",
      hint: "Gift box exterior colour or photo panel",
      defaultHex: "#C47A5A",
      defaultName: "Terracotta"
    }
  ],
  Haircare: [
    {
      id: "body",
      label: "Bottle Body",
      hint: "Main tall bottle colour",
      defaultHex: "#E2E9E2",
      defaultName: "Soft Sage"
    },
    {
      id: "cap",
      label: "Pump / Flip Cap",
      hint: "Dispenser pump or cap accent",
      defaultHex: "#202C39",
      defaultName: "Midnight Navy"
    },
    {
      id: "label",
      label: "Front Label Band",
      hint: "Label colour or photo print strip",
      defaultHex: "#F5F3ED",
      defaultName: "Aurelle Cream"
    },
    {
      id: "box",
      label: "Gift Sleeve / Ribbon",
      hint: "Outer wrapping sleeve colour or photo",
      defaultHex: "#C47A5A",
      defaultName: "Terracotta"
    }
  ],
  Makeup: [
    {
      id: "shade",
      label: "Product Shade / Tint",
      hint: "Custom lipstick, balm, or gloss colour (any shade!)",
      defaultHex: "#C47A5A",
      defaultName: "Terracotta Rose"
    },
    {
      id: "case",
      label: "Tube / Case Body",
      hint: "Outer barrel or compact case colour",
      defaultHex: "#202C39",
      defaultName: "Midnight Navy"
    },
    {
      id: "collar",
      label: "Cap / Band Accent",
      hint: "Trim ring, cap lid, or clasp",
      defaultHex: "#D4AF37",
      defaultName: "Soft Gold"
    },
    {
      id: "label",
      label: "Label / Lid Print",
      hint: "Add a photo medallion or colour panel",
      defaultHex: "#F5F3ED",
      defaultName: "Aurelle Cream"
    }
  ],
  Fragrance: [
    {
      id: "bottle",
      label: "Glass Bottle Tint",
      hint: "Tinted glass body colour",
      defaultHex: "#E2E9E2",
      defaultName: "Soft Sage Mist"
    },
    {
      id: "cap",
      label: "Atomizer / Cap",
      hint: "Spray cap & neck collar",
      defaultHex: "#202C39",
      defaultName: "Midnight Navy"
    },
    {
      id: "label",
      label: "Front Emblem Label",
      hint: "Bottle label colour or photo emblem",
      defaultHex: "#F5F3ED",
      defaultName: "Aurelle Cream"
    },
    {
      id: "box",
      label: "Presentation Box",
      hint: "Outer keepsake box colour or photo cover",
      defaultHex: "#C47A5A",
      defaultName: "Terracotta"
    }
  ]
};

export function getPartsForCategory(category) {
  return CATEGORY_PARTS[normalizeCategory(category)] || CATEGORY_PARTS.Skincare;
}

// Preset palette (plus users can pick ANY custom colour or type a hex/name!)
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
  { id: "matte", label: "Matte", price: 0, note: "Velvet soft touch" },
  { id: "glossy", label: "Glossy", price: 0, note: "Smooth reflective shine" },
  { id: "frosted", label: "Frosted", price: 29, note: "Translucent satin blur" },
  { id: "metallic", label: "Metallic Satin", price: 49, note: "Luxe subtle sheen" },
  { id: "shimmer", label: "Pearl Shimmer", price: 59, note: "Soft luminous glow" }
];

export const PHOTO_PLACEMENTS = [
  { id: "front-panel", label: "Front Panel" },
  { id: "centered-badge", label: "Centered Badge" },
  { id: "full-wrap", label: "Full Wrap" },
  { id: "mini-sticker", label: "Mini Sticker" }
];

// Extra items/add-ons a customer can attach to their customized product
export const CUSTOM_ADDONS = [
  {
    id: "engraving",
    label: "Engraved Name / Monogram",
    price: 79,
    description: "Laser-etched name or initials on the cap or body."
  },
  {
    id: "photo-card",
    label: "Custom Photo Greeting Card",
    price: 49,
    description: "Printed keepsake card with your personal message."
  },
  {
    id: "gift-box",
    label: "Luxury Eco Gift Box",
    price: 129,
    description: "Rigid textured box lined with soft tissue & seal."
  },
  {
    id: "travel-pouch",
    label: "Velvet Travel Mini Pouch",
    price: 99,
    description: "Matching drawstring pouch for easy carrying."
  },
  {
    id: "satin-ribbon",
    label: "Satin Ribbon & Charm",
    price: 39,
    description: "Colour-matched satin bow wrapped around the product."
  },
  {
    id: "refill-spatula",
    label: "Extra Applicator / Dropper",
    price: 29,
    description: "Spare precision applicator or hygienic cream spatula."
  }
];

export const CUSTOM_COLOR_FEE = 49; // Flat fee when any unlisted custom colour is requested
export const PHOTO_PRINT_FEE_PER_PART = 69; // Per-part photo print fee

export function createDefaultCustomization(category) {
  const parts = getPartsForCategory(category);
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
    partPhotos: {}, // { [partId]: { dataUrl, fileName, placement, caption } }
    finish: "matte",
    selectedAddons: [],
    engravingText: "",
    notes: ""
  };
}

export function isHexColor(value) {
  return /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test((value || "").trim());
}

export function hasCustomChanges(customization, category) {
  if (!customization) return false;
  const parts = getPartsForCategory(category);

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
  const hasEngraving = Boolean((customization.engravingText || "").trim());
  const hasNotes = Boolean((customization.notes || "").trim());
  const hasFinish = Boolean(
    customization.finish && customization.finish !== "matte"
  );

  return (
    hasCustomColor ||
    hasPhotos ||
    hasAddons ||
    hasEngraving ||
    hasNotes ||
    hasFinish
  );
}

export function calculateCustomizationBreakdown(basePrice, customization, category) {
  const base = Number(basePrice) || 0;
  if (!customization) {
    return {
      basePrice: base,
      customColorFee: 0,
      photoCount: 0,
      photoFee: 0,
      finishFee: 0,
      addonsTotal: 0,
      customizationTotal: 0,
      finalPrice: base
    };
  }

  const parts = getPartsForCategory(category);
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

  const addonsTotal = (customization.selectedAddons || []).reduce(
    (sum, addonId) => {
      const addon = CUSTOM_ADDONS.find((a) => a.id === addonId);
      return sum + (addon ? addon.price : 0);
    },
    0
  );

  const customizationTotal = customColorFee + photoFee + finishFee + addonsTotal;

  return {
    basePrice: base,
    customColorFee,
    photoCount,
    photoFee,
    finishFee,
    addonsTotal,
    customizationTotal,
    finalPrice: base + customizationTotal
  };
}

export function getAddonDetails(selectedIds = []) {
  return selectedIds
    .map((id) => CUSTOM_ADDONS.find((a) => a.id === id))
    .filter(Boolean);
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
  const addonSig = [...(customization.selectedAddons || [])].sort().join(",");
  return `cust:${(productName || "").toLowerCase()}:${partColorSig}:${photoSig}:${customization.finish || ""}:${addonSig}:${(customization.engravingText || "").trim()}:${(customization.notes || "").trim()}`;
}

// Read & resize uploaded image to keep previews fast and localStorage-safe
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

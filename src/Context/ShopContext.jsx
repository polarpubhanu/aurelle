import React, { createContext, useContext, useEffect, useState } from "react";
import {
  buildCustomizationKey,
  calculateCustomizationBreakdown,
  findCatalogProduct,
  hasCustomChanges,
  normalizeCategory
} from "../data/customization";

const ShopContext = createContext();

const CART_STORAGE_KEY = "aurelle_cart_v1";
const FAV_STORAGE_KEY = "aurelle_favourites_v1";
const REQUESTS_STORAGE_KEY = "aurelle_custom_requests_v1";

const INITIAL_CART = [
  {
    cartItemId: "std:facewash",
    id: 101,
    name: "Facewash",
    category: "Skincare",
    subtitle: "Skincare • 100 ml",
    basePrice: 199,
    price: 199,
    quantity: 1,
    image: "facewash.png",
    description: "Daily gentle face cleansing for fresh, balanced skin.",
    customization: null
  },
  {
    cartItemId: "std:plix shampoo",
    id: 201,
    name: "Plix Shampoo",
    category: "Haircare",
    subtitle: "Haircare • 250 ml",
    basePrice: 600,
    price: 600,
    quantity: 1,
    image: "shampoo.png",
    description: "Nourishing hair cleansing and everyday scalp care.",
    customization: null
  }
];

const INITIAL_FAVOURITES = [
  {
    id: 102,
    name: "Reginald Sunscreen",
    image: "sunscreen.png",
    category: "Skincare",
    description: "Daily broad-spectrum sun protection for glowing skin.",
    price: 499
  },
  {
    id: 301,
    name: "Lakme Lipstick",
    image: "lipstick.png",
    category: "Makeup",
    description: "Smooth, rich colour designed for effortless everyday wear.",
    price: 199
  },
  {
    id: 401,
    name: "Denver Perfume",
    image: "perfume.png",
    category: "Fragrance",
    description: "Crisp, long-lasting signature fragrance for day and evening.",
    price: 400
  },
  {
    id: 103,
    name: "Vitamin C Face Serum",
    image: "faceserum'.png",
    category: "Skincare",
    description: "Brightening serum that revitalizes dull skin effortlessly.",
    price: 599
  },
  {
    id: 302,
    name: "Rose Lip Balm",
    image: "lipbalm.png",
    category: "Makeup",
    description: "Soft, nourishing balm with a gentle natural rose tint.",
    price: 199
  },
  {
    id: 104,
    name: "Hydrating Moisturizer",
    image: "moisture.png",
    category: "Skincare",
    description: "Lightweight daily moisture for soft, balanced skin.",
    price: 449
  }
];

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn("Could not persist " + key + " to localStorage:", err);
    return false;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => safeRead(CART_STORAGE_KEY, INITIAL_CART));
  const [favourites, setFavourites] = useState(() =>
    safeRead(FAV_STORAGE_KEY, INITIAL_FAVOURITES)
  );
  const [customRequests, setCustomRequests] = useState(() =>
    safeRead(REQUESTS_STORAGE_KEY, [])
  );
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    safeWrite(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    safeWrite(FAV_STORAGE_KEY, favourites);
  }, [favourites]);

  useEffect(() => {
    safeWrite(REQUESTS_STORAGE_KEY, customRequests);
  }, [customRequests]);

  function showNotification(message, severity = "success") {
    setNotification({ id: Date.now(), message, severity });
  }

  function clearNotification() {
    setNotification(null);
  }

  // Add standard or customized product to cart
  function addToCart(product, customization = null, quantity = 1) {
    const catalogItem = findCatalogProduct(product);
    const category = normalizeCategory(product.category || catalogItem.category);
    const basePrice = Number(product.basePrice ?? product.price ?? catalogItem.price) || 0;
    const activeCustomization =
      customization && hasCustomChanges(customization, catalogItem)
        ? customization
        : null;

    const breakdown = calculateCustomizationBreakdown(
      basePrice,
      activeCustomization,
      catalogItem
    );
    const cartItemId = buildCustomizationKey(catalogItem.name, activeCustomization);
    const qtyToAdd = Math.max(1, Number(quantity) || 1);

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prevCart.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
      }

      return [
        ...prevCart,
        {
          cartItemId,
          id: catalogItem.id,
          name: product.name || catalogItem.name,
          category,
          subtitle: activeCustomization
            ? `${category} • Customized`
            : product.subtitle || `${category} Edition`,
          basePrice,
          price: breakdown.finalPrice,
          quantity: qtyToAdd,
          image: product.image || catalogItem.image,
          description: product.description || catalogItem.description,
          customization: activeCustomization
        }
      ];
    });

    showNotification(
      activeCustomization
        ? `Customized ${product.name || catalogItem.name} (₹${breakdown.finalPrice}) added to cart!`
        : `${product.name || catalogItem.name} (₹${basePrice}) added to cart!`
    );
  }

  // Update customization of an existing cart item
  function updateCartItemCustomization(cartItemId, customization) {
    let updatedName = "";
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.cartItemId !== cartItemId) return item;
        updatedName = item.name;
        const category = normalizeCategory(item.category);
        const basePrice = Number(item.basePrice ?? item.price) || 0;
        const activeCustomization =
          customization && hasCustomChanges(customization, item)
            ? customization
            : null;
        const breakdown = calculateCustomizationBreakdown(
          basePrice,
          activeCustomization,
          item
        );

        return {
          ...item,
          cartItemId: buildCustomizationKey(item.name, activeCustomization),
          subtitle: activeCustomization
            ? `${category} • Customized`
            : `${category} Edition`,
          basePrice,
          price: breakdown.finalPrice,
          customization: activeCustomization
        };
      })
    );

    if (updatedName) {
      showNotification(`Updated customization for ${updatedName}!`);
    }
  }

  // Remove item from cart by cartItemId (fallback to name/id)
  function removeFromCart(cartItemIdOrName) {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          item.cartItemId !== cartItemIdOrName &&
          item.id !== cartItemIdOrName &&
          item.name !== cartItemIdOrName
      )
    );
  }

  // Set exact quantity
  function setItemQuantity(cartItemId, quantity) {
    const newQuantity = Math.max(1, Number(quantity) || 1);
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.cartItemId === cartItemId || item.id === cartItemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // Change quantity by delta
  function changeQuantity(cartItemId, amount) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.cartItemId === cartItemId || item.id === cartItemId
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  }

  // Check if a product is in favourites
  function isFavourite(productOrName) {
    const targetName =
      typeof productOrName === "string" ? productOrName : productOrName?.name;
    return favourites.some(
      (item) =>
        item.name &&
        targetName &&
        item.name.toLowerCase() === targetName.toLowerCase()
    );
  }

  // Add or remove favourites (optionally with customization attached)
  function toggleFavourite(product, customization = null) {
    const catalogItem = findCatalogProduct(product);
    const category = normalizeCategory(product.category || catalogItem.category);
    const targetName = product.name || catalogItem.name;
    const exists = favourites.some(
      (item) => item.name.toLowerCase() === targetName.toLowerCase()
    );

    if (exists && !customization) {
      setFavourites((prev) =>
        prev.filter((item) => item.name.toLowerCase() !== targetName.toLowerCase())
      );
      showNotification(`${targetName} removed from Favourites.`, "info");
      return false;
    }

    const activeCustomization =
      customization && hasCustomChanges(customization, catalogItem)
        ? customization
        : null;

    if (exists && activeCustomization) {
      setFavourites((prev) =>
        prev.map((item) =>
          item.name.toLowerCase() === targetName.toLowerCase()
            ? { ...item, customization: activeCustomization }
            : item
        )
      );
      showNotification(`Updated custom design saved in Favourites for ${targetName}!`);
      return true;
    }

    const entry = {
      id: catalogItem.id,
      name: targetName,
      category,
      price: Number(product.basePrice ?? product.price ?? catalogItem.price) || 0,
      image: product.image || catalogItem.image,
      description: product.description || catalogItem.description,
      customization: activeCustomization
    };

    setFavourites((prev) => [...prev, entry]);
    showNotification(
      activeCustomization
        ? `Saved customized ${targetName} to Favourites!`
        : `${targetName} added to Favourites!`
    );
    return true;
  }

  function removeFavourite(idOrName) {
    setFavourites((prev) =>
      prev.filter((item) => item.id !== idOrName && item.name !== idOrName)
    );
  }

  // Save a bespoke custom order request
  function addCustomRequest(request) {
    const entry = {
      ...request,
      id: "REQ-" + Date.now().toString().slice(-5),
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    };
    setCustomRequests((prev) => [entry, ...prev]);
    showNotification(
      `Custom request ${entry.id} saved! Our studio will review your design.`
    );
    return entry;
  }

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        cart,
        favourites,
        customRequests,
        totalCartItems,
        notification,
        showNotification,
        clearNotification,
        addToCart,
        updateCartItemCustomization,
        removeFromCart,
        changeQuantity,
        setItemQuantity,
        isFavourite,
        toggleFavourite,
        removeFavourite,
        addCustomRequest
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}

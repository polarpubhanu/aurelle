
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Stack,
  Divider,
  Chip
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PaletteIcon from "@mui/icons-material/Palette";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import ProductCustomizerModal from "../Components/ProductCustomizerModal";

// IMAGE ASSETS
const assets = require.context("../Assets", true, /\.(png|jpg|jpeg|webp)$/i);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function Productpage() {
  const { addToCart, toggleFavourite } = useShop();
  const [customizerProduct, setCustomizerProduct] = useState(null);

  const highlightProductCard = (productName, accentColor) => {
    const cards = document.getElementsByClassName("product-card");
    const headings = document.getElementsByTagName("h3");

    for (let i = 0; i < cards.length; i++) {
      const cardHeading = cards[i].getElementsByTagName("h3")[0];
      const isMatch =
        cardHeading && cardHeading.textContent.trim() === productName;

      cards[i].style.border = isMatch ? "2px solid " + accentColor : "";
      cards[i].style.boxShadow = isMatch
        ? "0 8px 20px rgba(196, 122, 90, 0.3)"
        : "";
    }

    for (let j = 0; j < headings.length; j++) {
      if (headings[j].closest(".product-card")) {
        headings[j].style.color =
          headings[j].textContent.trim() === productName
            ? accentColor
            : "#202C39";
      }
    }
  };

  const addProductToCart = (product) => {
    // DOM operations on existing elements when adding a product to cart
    highlightProductCard(product.name, "#C47A5A");

    const bannerIntro = document.getElementById("product-banner-intro");
    if (bannerIntro) {
      bannerIntro.innerText =
        "Selected for cart: " + product.name + " (₹" + product.price + ").";
    }

    addToCart(product);
  };

  const addProductToFavourite = (product) => {
    // DOM operations on existing elements when favouriting a product
    highlightProductCard(product.name, "#71877B");

    const bannerIntro = document.getElementById("product-banner-intro");
    if (bannerIntro) {
      bannerIntro.innerText =
        "Saved to favourites: " +
        product.name +
        ". Explore more essentials below.";
    }

    toggleFavourite(product);
  };

  const openCustomizer = (product, category) => {
    highlightProductCard(product.name, "#C47A5A");
    setCustomizerProduct({ ...product, category });
  };

  // DOM OPERATIONS triggered by existing category banner buttons
  function handleCategorySelect(category) {
    const sectionId = category.toLowerCase();
    const targetSection = document.getElementById(sectionId);
    const bannerIntro = document.getElementById("product-banner-intro");
    const collectionHeadings = document.getElementsByTagName("h2");
    const productCards = document.getElementsByClassName("product-card");

    if (bannerIntro) {
      bannerIntro.innerText =
        "Viewing curated " +
        category.toLowerCase() +
        " essentials crafted for your everyday routine.";
    }

    for (let i = 0; i < collectionHeadings.length; i++) {
      const text = collectionHeadings[i].textContent.trim().toUpperCase();
      if (text.includes("COLLECTION")) {
        collectionHeadings[i].style.color = text.startsWith(
          category.toUpperCase()
        )
          ? "#C47A5A"
          : "#202C39";
      }
    }

    for (let j = 0; j < productCards.length; j++) {
      const insideSelected =
        targetSection && targetSection.contains(productCards[j]);
      productCards[j].style.border = insideSelected
        ? "2px solid #C47A5A"
        : "";
    }

    console.log(
      "DOM updated for category '" +
        category +
        "'. h2 headings: " +
        collectionHeadings.length +
        ", product cards: " +
        productCards.length
    );
  }

  // DOM OPERATION triggered by clicking an existing collection heading
  function handleCollectionHeadingClick(id, title) {
    const section = document.getElementById(id);
    const collectionHeadings = document.getElementsByTagName("h2");
    const bannerIntro = document.getElementById("product-banner-intro");

    for (let i = 0; i < collectionHeadings.length; i++) {
      const text = collectionHeadings[i].textContent.trim();
      if (text.includes("COLLECTION")) {
        collectionHeadings[i].style.color =
          text === title ? "#C47A5A" : "#202C39";
      }
    }

    if (section) {
      const sectionCards = section.getElementsByClassName("product-card");
      if (bannerIntro) {
        bannerIntro.innerText =
          title + " — Showing " + sectionCards.length + " curated products.";
      }
    }
  }

  const skincareProducts = [
    {
      name: "Facewash",
      image: "facewash.png",
      description: "Daily gentle face cleansing for fresh, balanced skin.",
      price: 199
    },
    {
      name: "Reginald Sunscreen",
      image: "sunscreen.png",
      description: "Lightweight daily sun protection with a smooth finish.",
      price: 499
    },
    {
      name: "Vitamin C Face Serum",
      image: "faceserum'.png",
      description: "Brightening skincare serum for a natural, radiant glow.",
      price: 599
    },
    {
      name: "Hydrating Moisturizer",
      image: "moisture.png",
      description: "Deep daily skin hydration for soft and supple skin.",
      price: 449
    },
    {
      name: "Glow Face Mask",
      image: "facemask.png",
      description: "Refreshing facial mask for smooth and glowing skin.",
      price: 399
    },
    {
      name: "Daily Moisturizer",
      image: "dailymoist.png",
      description: "Lightweight everyday hydration suitable for all skin types.",
      price: 449
    }
  ];

  const haircareProducts = [
    {
      name: "Plix Shampoo",
      image: "shampoo.png",
      description: "Nourishing hair cleansing and everyday scalp care.",
      price: 600
    },
    {
      name: "Hair Conditioner",
      image: "condit.png",
      description: "Smooth, frizz-free hair conditioning for daily shine.",
      price: 350
    }
  ];

  const makeupProducts = [
    {
      name: "Lakme Lipstick",
      image: "lipstick.png",
      description: "Rich, smooth everyday lip colour with comfortable wear.",
      price: 199
    },
    {
      name: "Rose Lip Balm",
      image: "lipbalm.png",
      description: "Nourishing tint for soft, hydrated and healthy lips.",
      price: 199
    },
    {
      name: "Hydrating Lip Gloss",
      image: "lipgloss.png",
      description: "Luminous non-sticky shine for glossy everyday lips.",
      price: 299
    }
  ];

  const fragranceProducts = [
    {
      name: "Denver Perfume",
      image: "fragrance.png",
      description: "Crisp, refreshing everyday fragrance for lasting freshness.",
      price: 400
    },
    {
      name: "Signature Perfume",
      image: "perfume.png",
      description: "Timeless floral and warm notes crafted for day and evening.",
      price: 800
    }
  ];

  // PRODUCT CARD
  const renderProductCard = (product, categoryName, light = false) => (
    <Card
      key={product.name}
      className="product-card"
      sx={{
        backgroundColor: light ? "#FFFFFF" : "#F5F3ED",
        borderRadius: "12px",
        p: 2,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxSizing: "border-box",
        position: "relative",
        transition: "0.4s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 8px 18px rgba(0,0,0,0.25)"
        }
      }}
    >
      <Chip
        size="small"
        icon={<AutoAwesomeIcon sx={{ fontSize: 12, color: "#FFFFFF !important" }} />}
        label="Customizable"
        sx={{
          position: "absolute",
          top: 24,
          left: 24,
          zIndex: 1,
          backgroundColor: "rgba(32, 44, 57, 0.85)",
          color: "#FFFFFF",
          fontSize: 10,
          fontWeight: "bold",
          height: 22
        }}
      />

      <CardMedia
        component="img"
        image={getAsset(product.image)}
        alt={product.name}
        sx={{
          width: "100%",
          height: { xs: 230, sm: 260 },
          objectFit: "cover",
          borderRadius: "10px",
          transition: "0.4s",
          "&:hover": {
            transform: "scale(1.02)"
          }
        }}
      />

      <CardContent
        sx={{
          textAlign: "center",
          px: 1,
          pb: 1,
          flexGrow: 1
        }}
      >
        <Typography
          component="h3"
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            fontSize: "19px",
            fontWeight: "bold",
            mt: 1,
            mb: 1
          }}
        >
          {product.name}
        </Typography>

        <Typography
          sx={{
            color: "#46515A",
            fontSize: "14px",
            lineHeight: 1.6,
            mb: 1.5
          }}
        >
          {product.description}
        </Typography>

        <Typography
          sx={{
            color: "#202C39",
            fontSize: "20px",
            fontWeight: "bold"
          }}
        >
          ₹{product.price}
        </Typography>
      </CardContent>

      <Stack spacing={1} sx={{ mt: 1 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          justifyContent="center"
        >
          <Button
            fullWidth
            variant="contained"
            onClick={() =>
              addProductToCart({ ...product, category: categoryName })
            }
            sx={{
              backgroundColor: "#71877B",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#C47A5A"
              }
            }}
          >
            ADD TO CART
          </Button>

          <Button
            fullWidth
            variant="contained"
            onClick={() =>
              addProductToFavourite({ ...product, category: categoryName })
            }
            sx={{
              backgroundColor: "#202C39",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#C47A5A"
              }
            }}
          >
            FAVOURITE
          </Button>
        </Stack>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
          onClick={() => openCustomizer(product, categoryName)}
          sx={{
            borderColor: "#C47A5A",
            color: "#C47A5A",
            fontSize: "12px",
            fontWeight: "bold",
            "&:hover": {
              backgroundColor: "#C47A5A",
              color: "#FFFFFF",
              borderColor: "#C47A5A"
            }
          }}
        >
          CUSTOMIZE COLOURS, PHOTO &amp; EXTRAS
        </Button>
      </Stack>
    </Card>
  );

  // PRODUCT COLLECTION SECTION
  const renderCollection = (id, title, products, categoryName, light = false) => (
    <Box
      id={id}
      sx={{
        width: "100%",
        boxSizing: "border-box",
        py: 3
      }}
    >
      <Typography
        component="h2"
        onClick={() => handleCollectionHeadingClick(id, title)}
        sx={{
          color: "#202C39",
          textAlign: "center",
          fontFamily: "Georgia, serif",
          fontSize: { xs: "23px", md: "28px" },
          fontWeight: "bold",
          my: 3
        }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            products.length === 2
              ? {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))"
                }
              : {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(3, minmax(0, 1fr))"
                },
          gap: 3,
          width: "100%",
          boxSizing: "border-box",
          px: { xs: 2, md: 4 },
          py: 3,
          backgroundColor: light ? "#E2E9E2" : "#202C39"
        }}
      >
        {products.map((product) =>
          renderProductCard(product, categoryName, light)
        )}
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        fontFamily: "Arial, sans-serif",
        overflowX: "hidden"
      }}
    >
      {/* MAIN HEADING */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 90, md: 120 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F5F3ED",
          overflow: "hidden"
        }}
      >
        <Box
          component="img"
          src={getAsset("logo.png")}
          alt="AURELLE Logo"
          sx={{
            width: { xs: 55, md: 150 },
            height: { xs: 55, md: 100 },
            objectFit: "contain",
            position: "absolute",
            left: { xs: 5, md: 10 },
            top: { xs: 17, md: 10 },
            animation: "logoAppear 1.5s ease"
          }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            px: { xs: 7, md: 2 }
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 15, sm: 20, md: 25 },
              fontWeight: "bold",
              m: 0,
              animation: "fadeIn 1.5s ease"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            component="p"
            sx={{
              color: "#71877B",
              mt: 0.5,
              mb: 0,
              fontSize: { xs: 11, md: 14 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* PAGE BANNER */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 250, sm: 280, md: 360 },
          overflow: "hidden"
        }}
      >
        <Box
          component="img"
          src={getAsset("sale.png")}
          alt="AURELLE Beauty Products Collection"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(32, 44, 57, 0.48)"
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            width: "90%",
            color: "#FFFFFF",
            textShadow: "2px 2px 6px #202C39"
          }}
        >
          <Typography
            component="h1"
            sx={{
              color: "#FFFFFF",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 22, sm: 28, md: 38 },
              fontWeight: "bold",
              mb: 1.5
            }}
          >
            EXPLORE OUR PRODUCTS
          </Typography>

          <Typography
            id="product-banner-intro"
            component="p"
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: 13, sm: 16, md: 18 },
              mb: 2.5
            }}
          >
            Discover curated skincare, haircare, makeup and fragrance essentials for every routine.
          </Typography>

          <Stack
            direction="row"
            spacing={1.5}
            flexWrap="wrap"
            useFlexGap
            sx={{
              width: "100%",
              justifyContent: "center"
            }}
          >
            {["Skincare", "Haircare", "Makeup", "Fragrance"].map(
              (category) => (
                <Button
                  key={category}
                  component="a"
                  href={"#" + category.toLowerCase()}
                  onClick={() => handleCategorySelect(category)}
                  sx={{
                    backgroundColor: "#C47A5A",
                    color: "#FFFFFF",
                    px: 2,
                    py: 1,
                    fontSize: 13,
                    fontWeight: "bold",
                    textShadow: "none",
                    "&:hover": {
                      backgroundColor: "#71877B",
                      transform: "translateY(-3px)"
                    }
                  }}
                >
                  {category}
                </Button>
              )
            )}
          </Stack>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#D1DAD5", my: 2 }} />

      {/* CUSTOMIZE STUDIO STRIP */}

      <Box
        sx={{
          mx: { xs: 2, md: 4 },
          my: 2,
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          backgroundColor: "#202C39",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 2.5
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.7 }}>
            <AutoAwesomeIcon sx={{ color: "#C47A5A" }} />
            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                fontSize: { xs: 18, md: 22 }
              }}
            >
              Want a Custom Colour, Photo on Parts, or Extra Add-Ons?
            </Typography>
          </Stack>
          <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
            useFlexGap
            sx={{ color: "#D1DAD5", fontSize: 13 }}
          >
            <Stack direction="row" spacing={0.6} alignItems="center">
              <PaletteIcon sx={{ fontSize: 16, color: "#C47A5A" }} />
              <span>Pick any unlisted shade</span>
            </Stack>
            <Stack direction="row" spacing={0.6} alignItems="center">
              <PhotoCameraIcon sx={{ fontSize: 16, color: "#C47A5A" }} />
              <span>Upload photos on bottle, cap, label or box</span>
            </Stack>
            <Stack direction="row" spacing={0.6} alignItems="center">
              <CardGiftcardIcon sx={{ fontSize: 16, color: "#C47A5A" }} />
              <span>Add gift box, engraving &amp; photo cards</span>
            </Stack>
          </Stack>
        </Box>

        <Button
          component={Link}
          to="/customize"
          variant="contained"
          sx={{
            backgroundColor: "#C47A5A",
            color: "#FFFFFF",
            fontWeight: "bold",
            px: 3,
            py: 1.3,
            whiteSpace: "nowrap",
            "&:hover": { backgroundColor: "#71877B" }
          }}
        >
          OPEN CUSTOM STUDIO →
        </Button>
      </Box>

      {/* PRODUCT COLLECTIONS */}

      {renderCollection(
        "skincare",
        "SKINCARE COLLECTION",
        skincareProducts,
        "Skincare"
      )}

      <Divider sx={{ borderColor: "#D1DAD5", my: 2 }} />

      {renderCollection(
        "haircare",
        "HAIRCARE COLLECTION",
        haircareProducts,
        "Haircare",
        true
      )}

      <Divider sx={{ borderColor: "#D1DAD5", my: 2 }} />

      {renderCollection(
        "makeup",
        "MAKEUP COLLECTION",
        makeupProducts,
        "Makeup"
      )}

      <Divider sx={{ borderColor: "#D1DAD5", my: 2 }} />

      {renderCollection(
        "fragrance",
        "FRAGRANCE COLLECTION",
        fragranceProducts,
        "Fragrance",
        true
      )}

      <ProductCustomizerModal
        open={Boolean(customizerProduct)}
        onClose={() => setCustomizerProduct(null)}
        product={customizerProduct}
      />

      {/* FOOTER */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))"
          },
          gap: 4,
          px: { xs: 3, md: "5%" },
          py: 5,
          backgroundColor: "#202C39"
        }}
      >
        <Box>
          <Typography
            component="h3"
            sx={{
              color: "#E2E9E2",
              fontSize: 16,
              fontWeight: "bold",
              mb: 2
            }}
          >
            AURELLE
          </Typography>

          {[
            ["About Us", "/about"],
            ["Our Team", "/team"],
            ["Careers", "/careers"],
            ["Press", "/press"],
            ["Sitemap", "/sitemap"],
            ["Investor Relations", "/investor-relations"],
            ["Magazine", "/magazine"]
          ].map(([label, path]) => (
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                display: "block",
                color: "#D1DAD5",
                textDecoration: "none",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A",
                  pl: 0.5
                }
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>

        <Box>
          <Typography
            component="h3"
            sx={{
              color: "#E2E9E2",
              fontSize: 16,
              fontWeight: "bold",
              mb: 2
            }}
          >
            PRIVACY INFO
          </Typography>

          {[
            ["Privacy Policy", "/privacy-policy"],
            ["Terms of Use", "/terms"],
            ["Return & Cancellation Policy", "/return-policy"]
          ].map(([label, path]) => (
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                display: "block",
                color: "#D1DAD5",
                textDecoration: "none",
                fontSize: 14,
                mb: 1.5,
                "&:hover": { color: "#C47A5A" }
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>

        <Box>
          <Typography
            component="h3"
            sx={{
              color: "#E2E9E2",
              fontSize: 16,
              fontWeight: "bold",
              mb: 2
            }}
          >
            NEED HELP?
          </Typography>

          {[
            ["FAQ's", "/faq"],
            ["Contact Us", "/contact"]
          ].map(([label, path]) => (
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                display: "block",
                color: "#D1DAD5",
                textDecoration: "none",
                fontSize: 14,
                mb: 1.5,
                "&:hover": { color: "#C47A5A" }
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* COPYRIGHT */}

      <Box
        sx={{
          backgroundColor: "#71877B",
          color: "#FFFFFF",
          textAlign: "center",
          p: 2,
          transition: "0.4s",
          "&:hover": {
            backgroundColor: "#C47A5A"
          }
        }}
      >
        <Typography sx={{ fontSize: 14 }}>
          © 2026 AURELLE. All Rights Reserved.
        </Typography>
      </Box>

      {/* ANIMATIONS */}

      <style>
        {`
          @keyframes logoAppear {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </Box>
  );
}

export default Productpage;

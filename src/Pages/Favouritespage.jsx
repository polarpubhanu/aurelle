
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Divider
} from "@mui/material";
import { Link } from "react-router-dom";

// IMAGE ASSETS
const assets = require.context(
  "../Assets",
  true,
  /\.(png|jpg|jpeg|webp)$/i
);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function Fav() {
  const [favourites, setFavourites] = useState([
    {
      id: 1,
      name: "Reginald Sunscreen",
      image: "sunscreen.png",
      category: "SKINCARE",
      description: "Daily broad-spectrum sun protection for glowing skin.",
      price: 499
    },
    {
      id: 2,
      name: "Lakme Lipstick",
      image: "lipstick.png",
      category: "MAKEUP",
      description: "Smooth, rich colour designed for effortless everyday wear.",
      price: 199
    },
    {
      id: 3,
      name: "Denver Perfume",
      image: "perfume.png",
      category: "FRAGRANCE",
      description: "Crisp, long-lasting signature fragrance for day and evening.",
      price: 400
    },
    {
      id: 4,
      name: "Vitamin C Face Serum",
      image: "faceserum'.png",
      category: "SKINCARE",
      description: "Brightening serum that revitalizes dull skin effortlessly.",
      price: 599
    },
    {
      id: 5,
      name: "Rose Lip Balm",
      image: "lipbalm.png",
      category: "MAKEUP",
      description: "Soft, nourishing balm with a gentle natural rose tint.",
      price: 199
    },
    {
      id: 6,
      name: "Hydrating Moisturizer",
      image: "moisture.png",
      category: "SKINCARE",
      description: "Lightweight daily moisture for soft, balanced skin.",
      price: 449
    }
  ]);

  const [message, setMessage] = useState(
    "Your favourite products are saved here."
  );

  // ADD FAVOURITE PRODUCT TO CART
  const addFavouriteToCart = (productName, price) => {
    setMessage(productName + " (₹" + price + ") added to Cart!");

    console.log(
      "Favourite added to cart: " + productName + " - ₹" + price
    );

    window.alert(
      productName + " (₹" + price + ") has been added to your Cart!"
    );
  };

  // REMOVE FAVOURITE PRODUCT
  const removeFavourite = (product) => {
    setFavourites((previous) =>
      previous.filter((item) => item.id !== product.id)
    );

    setMessage(product.name + " removed from your Favourites.");

    console.log("Removed from favourites: " + product.name);

    window.alert(product.name + " has been removed from your Favourites.");
  };

  // DOM OPERATION: GET ELEMENTS BY CLASS NAME
  const highlightFavourites = () => {
    const cards = document.getElementsByClassName("product-card");

    for (let i = 0; i < cards.length; i++) {
      cards[i].style.border = "2px solid #C47A5A";
      cards[i].style.boxShadow = "0 5px 18px rgba(196, 122, 90, 0.25)";
    }

    setMessage("Showing " + cards.length + " saved favourite products.");

    console.log("Favourite cards count: " + cards.length);
  };

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        overflow: "hidden"
      }}
    >
      {/* MAIN HEADING */}

      <Box
        sx={{
          minHeight: { xs: 100, md: 130 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          px: 2
        }}
      >
        <Box
          component="img"
          src={getAsset("logo.png")}
          alt="AURELLE Logo"
          sx={{
            width: { xs: 65, md: 100 },
            height: { xs: 65, md: 100 },
            objectFit: "contain",
            position: "absolute",
            left: { xs: 12, md: 35 }
          }}
        />

        <Box textAlign="center">
          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: { xs: 23, md: 36 },
              fontWeight: 600,
              color: "#202C39",
              letterSpacing: 4
            }}
          >
            AURELLE
          </Typography>

          <Typography sx={{ color: "#71877B", fontSize: 13 }}>
            Where Beauty Meets Elegance
          </Typography>

          <Typography sx={{ color: "#C47A5A", fontSize: 12 }}>
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* FAVOURITES BANNER */}

      <Box
        sx={{
          textAlign: "center",
          backgroundColor: "#E2E9E2",
          py: { xs: 5, md: 7 },
          px: 2
        }}
      >
        <Typography
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 30, md: 42 },
            color: "#202C39",
            fontWeight: 600,
            mb: 2
          }}
        >
          MY FAVOURITES
        </Typography>

        <Typography sx={{ fontSize: 16, mb: 2 }}>
          Products you love and have saved for your daily beauty routine.
        </Typography>

        <Typography
          id="fav-dom-message"
          sx={{
            color: "#71877B",
            fontWeight: 600,
            mb: 2
          }}
        >
          {message}
        </Typography>

        <Button
          variant="contained"
          onClick={highlightFavourites}
          sx={{
            backgroundColor: "#202C39",
            px: 3,
            py: 1.2,
            "&:hover": {
              backgroundColor: "#71877B"
            }
          }}
        >
          HIGHLIGHT FAVOURITE CARDS
        </Button>
      </Box>

      {/* FAVOURITE PRODUCTS */}

      <Box
        sx={{
          width: "100%",
          maxWidth: 1400,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: { xs: 4, md: 6 }
        }}
      >
        {favourites.length === 0 ? (
          <Box textAlign="center" py={7}>
            <Typography
              sx={{
                fontSize: 25,
                color: "#202C39",
                fontFamily: "Georgia, serif",
                mb: 2
              }}
            >
              No Favourite Products
            </Typography>

            <Typography sx={{ mb: 3 }}>
              You have not saved any products yet.
            </Typography>

            <Button
              component={Link}
              to="/product"
              variant="contained"
              sx={{
                backgroundColor: "#202C39",
                "&:hover": { backgroundColor: "#71877B" }
              }}
            >
              EXPLORE PRODUCTS
            </Button>
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)"
              },
              gap: { xs: 3, md: 4 }
            }}
          >
            {favourites.map((product) => (
              <Card
                className="product-card"
                key={product.id}
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #D1DAD5",
                  display: "flex",
                  flexDirection: "column",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 5
                  }
                }}
              >
                <CardMedia
                  component="img"
                  image={getAsset(product.image)}
                  alt={product.name}
                  sx={{
                    width: "100%",
                    height: 250,
                    objectFit: "cover"
                  }}
                />

                <CardContent
                  sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1
                  }}
                >
                  <Typography
                    sx={{
                      color: "#C47A5A",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: 1,
                      mb: 1
                    }}
                  >
                    {product.category}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#202C39",
                      fontSize: 21,
                      fontWeight: 600,
                      mb: 1
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#46515A",
                      lineHeight: 1.7,
                      minHeight: 55,
                      mb: 2
                    }}
                  >
                    {product.description}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#202C39",
                      fontWeight: 700,
                      fontSize: 22,
                      mb: 2
                    }}
                  >
                    ₹{product.price}
                  </Typography>

                  <Box sx={{ mt: "auto", display: "flex", gap: 1 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() =>
                        addFavouriteToCart(product.name, product.price)
                      }
                      sx={{
                        backgroundColor: "#202C39",
                        fontSize: 12,
                        "&:hover": {
                          backgroundColor: "#71877B"
                        }
                      }}
                    >
                      ADD TO CART
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => removeFavourite(product)}
                      sx={{
                        color: "#C47A5A",
                        borderColor: "#C47A5A",
                        fontSize: 12,
                        "&:hover": {
                          borderColor: "#202C39",
                          backgroundColor: "#F5F3ED"
                        }
                      }}
                    >
                      REMOVE
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Box>

      {/* EXPLORE MORE */}

      <Box
        sx={{
          textAlign: "center",
          py: 4,
          backgroundColor: "#D1DAD5"
        }}
      >
        <Typography
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            fontSize: { xs: 22, md: 28 },
            mb: 2
          }}
        >
          Discover More Beauty Essentials
        </Typography>

        <Button
          component={Link}
          to="/product"
          variant="contained"
          sx={{
            backgroundColor: "#202C39",
            px: 4,
            py: 1.3,
            "&:hover": {
              backgroundColor: "#71877B"
            }
          }}
        >
          EXPLORE MORE PRODUCTS →
        </Button>
      </Box>

      {/* FOOTER */}

      <Box
        sx={{
          backgroundColor: "#E2E9E2",
          px: { xs: 3, md: 7 },
          pt: 5,
          pb: 2
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)"
            },
            gap: 4
          }}
        >
          <Box>
            <Typography
              sx={{ color: "#202C39", fontSize: 20, fontWeight: 700, mb: 2 }}
            >
              AURELLE
            </Typography>

            {[
              "About Us",
              "Our Team",
              "Careers",
              "Press",
              "Sitemap",
              "Investor Relations",
              "Magazine"
            ].map((item) => (
              <Typography key={item} sx={{ mb: 1, fontSize: 14 }}>
                {item}
              </Typography>
            ))}
          </Box>

          <Box>
            <Typography
              sx={{ color: "#202C39", fontSize: 18, fontWeight: 700, mb: 2 }}
            >
              PRIVACY INFO
            </Typography>

            {[
              "Privacy Policy",
              "Terms of Use",
              "Return & Cancellation Policy"
            ].map((item) => (
              <Typography key={item} sx={{ mb: 1, fontSize: 14 }}>
                {item}
              </Typography>
            ))}
          </Box>

          <Box>
            <Typography
              sx={{ color: "#202C39", fontSize: 18, fontWeight: 700, mb: 2 }}
            >
              NEED HELP?
            </Typography>

            {["FAQ's", "Contact Us"].map((item) => (
              <Typography key={item} sx={{ mb: 1, fontSize: 14 }}>
                {item}
              </Typography>
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: "#71877B" }} />

        <Typography
          sx={{
            textAlign: "center",
            color: "#46515A",
            fontSize: 13
          }}
        >
          © 2026 AURELLE. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Fav;

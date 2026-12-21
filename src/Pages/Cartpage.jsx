
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  TextField,
  Divider,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import CustomizationSummaryBadges from "../Components/CustomizationSummaryBadges";
import ProductCustomizerModal from "../Components/ProductCustomizerModal";

// IMAGE ASSETS
const assets = require.context("../Assets", true, /\.(png|jpg|jpeg|webp)$/i);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function Cartpage() {
  const {
    cart: cartItems,
    removeFromCart,
    setItemQuantity,
    updateCartItemCustomization,
    addToCart
  } = useShop();

  const [message, setMessage] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // CALCULATE TOTAL QUANTITY
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CALCULATE SUBTOTAL
  const baseSubtotal = cartItems.reduce(
    (total, item) => total + (item.basePrice ?? item.price) * item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const customizationTotal = Math.max(0, subtotal - baseSubtotal);

  // REMOVE CART ITEM
  function removeCartItem(item) {
    removeFromCart(item.cartItemId || item.name);
    setMessage(item.name + " has been removed from your cart.");
  }

  // UPDATE QUANTITY
  function updateQuantity(cartItemId, quantity) {
    setItemQuantity(cartItemId, quantity);
    setMessage("");
  }

  // DOM OPERATION: HIGHLIGHT CART ITEMS
  function highlightCartItems() {
    var items = document.getElementsByClassName("cart-item-card");

    if (items.length === 0) {
      setMessage("Your shopping cart is empty.");
      console.log("No cart items found.");
      return;
    }

    items[0].style.border = "2px solid #C47A5A";

    for (var i = 1; i < items.length; i++) {
      items[i].style.border = "none";
    }

    setMessage(
      "Found " + items.length + " items in your shopping cart."
    );

    console.log("Cart item cards count: " + items.length);
  }

  // CHECKOUT POPUP
  function checkoutMessage() {
    setMessage("Please log in to continue with your checkout.");
    setCheckoutOpen(true);
  }

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden"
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
          backgroundColor: "#F5F3ED"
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
            left: { xs: 8, md: 10 },
            animation: "logoAppear 1.5s ease"
          }}
        />

        <Box sx={{ textAlign: "center", px: { xs: 7, md: 2 } }}>
          <Typography
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 15, md: 25 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            sx={{
              color: "#71877B",
              fontSize: { xs: 11, md: 14 },
              mt: 0.5,
              animation: "fadeIn 1.5s ease"
            }}
          >
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* CART HEADER */}

      <Box
        sx={{
          textAlign: "center",
          py: 3,
          px: 2,
          animation: "fadeIn 1.5s ease"
        }}
      >
        <Typography
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            fontSize: { xs: 25, md: 32 },
            fontWeight: "bold",
            mb: 1
          }}
        >
          MY SHOPPING CART
        </Typography>

        <Typography sx={{ fontSize: 16 }}>
          Review your selected beauty essentials before proceeding to checkout.
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2", my: 2 }} />

      {/* CART LAYOUT */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 3,
          p: { xs: 2, md: 3 },
          backgroundColor: "#E2E9E2",
          alignItems: "start"
        }}
      >
        {/* SELECTED CART ITEMS */}

        <Card
          sx={{
            backgroundColor: "#FFFFFF",
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            boxShadow: "0 4px 12px rgba(32,44,57,0.08)"
          }}
        >
          <Typography sx={boxTitleStyle}>
            SELECTED ITEMS ({totalItems})
          </Typography>

          <Typography
            id="cart-dom-message"
            sx={{
              color: "#71877B",
              fontSize: 14,
              fontWeight: "bold",
              mb: 1.5
            }}
          >
            {message}
          </Typography>

          {cartItems.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 5 }}>
              <Typography
                sx={{
                  color: "#202C39",
                  fontSize: 19,
                  fontWeight: "bold",
                  mb: 2
                }}
              >
                Your shopping cart is empty.
              </Typography>

              <Button
                component={Link}
                to="/product"
                variant="contained"
                sx={secondaryButtonStyle}
              >
                Browse Products
              </Button>
            </Box>
          ) : (
            cartItems.map((item) => (
              <Card
                key={item.cartItemId || item.id}
                className="cart-item-card"
                sx={{
                  display: "flex",
                  alignItems: { xs: "center", sm: "flex-start" },
                  justifyContent: "space-between",
                  gap: 2,
                  backgroundColor: "#F5F3ED",
                  p: 2,
                  mb: 2,
                  borderRadius: 2,
                  flexDirection: { xs: "column", sm: "row" },
                  textAlign: { xs: "center", sm: "left" },
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 6px 14px rgba(32,44,57,0.14)"
                  }
                }}
              >
                <CardMedia
                  component="img"
                  image={getAsset(item.image)}
                  alt={item.name}
                  sx={{
                    width: 110,
                    height: 110,
                    objectFit: "cover",
                    borderRadius: 2,
                    backgroundColor: "#FFFFFF",
                    flexShrink: 0
                  }}
                />

                <Box sx={{ flex: 1, width: "100%" }}>
                  <Typography
                    sx={{
                      color: "#202C39",
                      fontFamily: "Georgia, serif",
                      fontSize: 20,
                      fontWeight: "bold"
                    }}
                  >
                    {item.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#71877B",
                      fontSize: 14,
                      my: 0.5
                    }}
                  >
                    {item.subtitle || item.category}
                  </Typography>

                  <Typography sx={{ fontWeight: "bold", fontSize: 15 }}>
                    Unit Price: ₹{item.price}
                    {item.customization &&
                      item.basePrice &&
                      item.price > item.basePrice && (
                        <Typography
                          component="span"
                          sx={{
                            fontSize: 12,
                            color: "#71877B",
                            ml: 1,
                            fontWeight: "normal"
                          }}
                        >
                          (Base ₹{item.basePrice} + Custom ₹
                          {item.price - item.basePrice})
                        </Typography>
                      )}
                  </Typography>

                  <CustomizationSummaryBadges
                    customization={item.customization}
                    category={item.category}
                    productName={item.name}
                  />

                  <Button
                    size="small"
                    onClick={() => setEditingItem(item)}
                    sx={{
                      mt: 1.2,
                      color: "#C47A5A",
                      borderColor: "#C47A5A",
                      border: "1px solid #C47A5A",
                      fontSize: 11.5,
                      fontWeight: "bold",
                      px: 1.5,
                      "&:hover": {
                        backgroundColor: "#C47A5A",
                        color: "#FFFFFF"
                      }
                    }}
                  >
                    {item.customization
                      ? "Edit Custom Options"
                      : "Customize Item"}
                  </Button>
                </Box>

                <Box
                  sx={{
                    textAlign: { xs: "center", sm: "right" },
                    minWidth: 125
                  }}
                >
                  <Typography
                    sx={{
                      color: "#202C39",
                      fontWeight: "bold",
                      fontSize: 14,
                      mb: 0.5
                    }}
                  >
                    Qty
                  </Typography>

                  <TextField
                    type="number"
                    size="small"
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(
                        item.cartItemId || item.id,
                        event.target.value
                      )
                    }
                    slotProps={{ htmlInput: { min: 1 } }}
                    sx={{
                      width: 75,
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "#FFFFFF"
                      }
                    }}
                  />

                  <Typography
                    sx={{
                      color: "#202C39",
                      fontWeight: "bold",
                      mt: 1
                    }}
                  >
                    Subtotal: ₹{item.price * item.quantity}
                  </Typography>

                  <Button
                    onClick={() => removeCartItem(item)}
                    sx={{
                      backgroundColor: "#C47A5A",
                      color: "#FFFFFF",
                      fontSize: 12,
                      mt: 1,
                      px: 2,
                      "&:hover": {
                        backgroundColor: "#202C39"
                      }
                    }}
                  >
                    Remove
                  </Button>
                </Box>
              </Card>
            ))
          )}

          {/* CART BUTTONS */}

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 1.5,
              mt: 2.5
            }}
          >
            <Button
              component={Link}
              to="/product"
              variant="contained"
              sx={secondaryButtonStyle}
            >
              ← Continue Shopping
            </Button>

            <Button
              onClick={highlightCartItems}
              variant="contained"
              sx={secondaryButtonStyle}
            >
              Highlight Cart Items
            </Button>

            <Button
              component={Link}
              to="/favourites"
              variant="contained"
              sx={secondaryButtonStyle}
            >
              View Favourites
            </Button>

            <Button
              component={Link}
              to="/customize"
              variant="contained"
              sx={{
                backgroundColor: "#C47A5A",
                color: "#FFFFFF",
                fontSize: 12,
                "&:hover": { backgroundColor: "#71877B" }
              }}
            >
              Customize a Product
            </Button>
          </Box>
        </Card>

        {/* ORDER SUMMARY */}

        <Card
          sx={{
            backgroundColor: "#FFFFFF",
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            boxShadow: "0 4px 12px rgba(32,44,57,0.08)"
          }}
        >
          <Typography sx={boxTitleStyle}>
            ORDER SUMMARY
          </Typography>

          <Stack spacing={2}>
            <Box sx={summaryRowStyle}>
              <Typography>Products Base ({totalItems} items)</Typography>
              <Typography sx={{ fontWeight: "bold" }}>
                ₹{baseSubtotal}
              </Typography>
            </Box>

            {customizationTotal > 0 && (
              <Box sx={summaryRowStyle}>
                <Typography sx={{ color: "#C47A5A", fontWeight: 600 }}>
                  Customizations &amp; Add-Ons
                </Typography>
                <Typography sx={{ color: "#C47A5A", fontWeight: "bold" }}>
                  +₹{customizationTotal}
                </Typography>
              </Box>
            )}

            <Box sx={summaryRowStyle}>
              <Typography>Shipping Charges</Typography>
              <Typography>Free (₹0)</Typography>
            </Box>

            <Box sx={summaryRowStyle}>
              <Typography>Packaging</Typography>
              <Typography
                sx={{
                  textAlign: "right",
                  maxWidth: "55%",
                  fontSize: 13
                }}
              >
                Complimentary Eco Wrap
              </Typography>
            </Box>

            <Divider sx={{ borderColor: "#E2E9E2" }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                color: "#202C39",
                gap: 1
              }}
            >
              <Typography sx={{ fontWeight: "bold", fontSize: 18 }}>
                Total Amount
              </Typography>

              <Typography sx={{ fontWeight: "bold", fontSize: 18 }}>
                ₹{subtotal}
              </Typography>
            </Box>
          </Stack>

          <Button
            onClick={checkoutMessage}
            fullWidth
            variant="contained"
            disabled={cartItems.length === 0}
            sx={{
              backgroundColor: "#C47A5A",
              color: "#FFFFFF",
              fontWeight: "bold",
              py: 1.5,
              mt: 3,
              "&:hover": {
                backgroundColor: "#71877B",
                transform: "scale(1.03)"
              }
            }}
          >
            PROCEED TO CHECKOUT →
          </Button>

          {/* In-app Checkout Popup */}
          <Dialog
            open={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            maxWidth="xs"
            fullWidth
            PaperProps={{
              sx: {
                borderRadius: 2,
                backgroundColor: "#FFFFFF"
              }
            }}
          >
            <DialogTitle
              sx={{
                backgroundColor: "#202C39",
                color: "#FFFFFF",
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                fontSize: 20
              }}
            >
              Continue to Checkout
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Typography sx={{ color: "#202C39", fontSize: 15, mb: 1.5 }}>
                Please log in to continue with your AURELLE checkout.
              </Typography>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  backgroundColor: "#F5F3ED",
                  border: "1px solid #D1DAD5"
                }}
              >
                <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
                  Items in cart: <strong>{totalItems}</strong>
                </Typography>
                <Typography sx={{ fontSize: 14, color: "#202C39", mt: 0.4 }}>
                  Total amount: <strong>₹{subtotal}</strong>
                </Typography>
              </Box>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5, display: "flex", gap: 1.5 }}>
              <Button
                variant="outlined"
                onClick={() => setCheckoutOpen(false)}
                sx={{
                  borderColor: "#71877B",
                  color: "#202C39",
                  fontWeight: "bold"
                }}
              >
                Cancel
              </Button>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                onClick={() => setCheckoutOpen(false)}
                sx={{
                  backgroundColor: "#C47A5A",
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  "&:hover": { backgroundColor: "#202C39" }
                }}
              >
                Go to Login
              </Button>
            </DialogActions>
          </Dialog>

          <Box
            sx={{
              mt: 2.5,
              backgroundColor: "#F5F3ED",
              p: 1.5,
              borderRadius: 2,
              textAlign: "center"
            }}
          >
            <Typography sx={assuranceStyle}>
              100% Authentic Beauty Products
            </Typography>

            <Typography sx={assuranceStyle}>
              Easy 7-Day Returns &amp; Support
            </Typography>
          </Box>
        </Card>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2", my: 2 }} />

      {/* RECOMMENDED PRODUCTS */}

      <Typography
        sx={{
          color: "#202C39",
          fontFamily: "Georgia, serif",
          fontSize: 25,
          fontWeight: "bold",
          textAlign: "center",
          mt: 3,
          mb: 2
        }}
      >
        COMPLETE YOUR ROUTINE
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)"
          },
          gap: 3,
          p: { xs: 2, md: 3 },
          backgroundColor: "#202C39"
        }}
      >
        {[
          {
            name: "Hydrating Moisturizer",
            category: "Skincare",
            description: "Daily skin hydration",
            price: 449,
            image: "moisture.png"
          },
          {
            name: "Rose Lip Balm",
            category: "Makeup",
            description: "Soft and nourished lips",
            price: 199,
            image: "lipbalm.png"
          },
          {
            name: "Glow Face Mask",
            category: "Skincare",
            description: "Fresh and glowing skin",
            price: 399,
            image: "facemask.png"
          },
          {
            name: "Rosewater Glow Toner",
            category: "Skincare",
            description: "Brightening hibiscus & rosewater",
            price: 349,
            image: "toner.jpg"
          },
          {
            name: "Argan Repair Hair Serum",
            category: "Haircare",
            description: "Silky shine & frizz control",
            price: 549,
            image: "hairserum.jpg"
          },
          {
            name: "Blush Ribbon Eau de Parfum",
            category: "Fragrance",
            description: "Romantic floral notes",
            price: 999,
            image: "lavenderperfume.jpg"
          }
        ].map((product) => (
          <Card
            key={product.name}
            className="product-card"
            sx={{
              textAlign: "center",
              backgroundColor: "#F5F3ED",
              p: 2,
              borderRadius: 3,
              transition: "0.4s",
              "&:hover": {
                transform: "translateY(-6px)"
              }
            }}
          >
            <CardMedia
              component="img"
              image={getAsset(product.image)}
              alt={product.name}
              sx={{
                width: "100%",
                height: 240,
                objectFit: "cover",
                borderRadius: 2
              }}
            />

            <Typography
              sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                fontSize: 19,
                mt: 2
              }}
            >
              {product.name}
            </Typography>

            <Typography sx={{ color: "#46515A", my: 1 }}>
              {product.description}
            </Typography>

            <Typography
              sx={{
                color: "#202C39",
                fontWeight: "bold",
                fontSize: 19,
                mb: 2
              }}
            >
              ₹{product.price}
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 1.2,
                justifyContent: "center"
              }}
            >
              <Button
                onClick={() => addToCart(product)}
                variant="contained"
                sx={{
                  backgroundColor: "#71877B",
                  color: "#FFFFFF",
                  px: 2.5,
                  "&:hover": {
                    backgroundColor: "#202C39"
                  }
                }}
              >
                ADD TO CART
              </Button>
              <Button
                onClick={() => setEditingItem({ ...product, isNew: true })}
                variant="outlined"
                sx={{
                  borderColor: "#C47A5A",
                  color: "#C47A5A",
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#C47A5A",
                    color: "#FFFFFF"
                  }
                }}
              >
                CUSTOMIZE
              </Button>
            </Box>
          </Card>
        ))}
      </Box>

      <ProductCustomizerModal
        open={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        product={editingItem}
        initialCustomization={editingItem?.customization || null}
        mode={editingItem?.isNew ? "create" : "edit"}
        onConfirm={(customization) => {
          if (editingItem?.isNew) {
            addToCart(editingItem, customization, 1);
          } else if (editingItem) {
            updateCartItemCustomization(
              editingItem.cartItemId || editingItem.id,
              customization
            );
          }
        }}
      />

      <Divider sx={{ borderColor: "#E2E9E2", my: 2 }} />

      {/* FOOTER */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 4,
          p: { xs: 4, md: 5 },
          backgroundColor: "#202C39"
        }}
      >
        <Box>
          <Typography sx={footerHeading}>AURELLE</Typography>

          {[
            ["About Us", "/about"],
            ["Our Team", "/team"],
            ["Careers", "/careers"],
            ["Press", "/press"],
            ["Sitemap", "/sitemap"],
            ["Investor Relations", "/investor-relations"],
            ["Magazine", "/magazine"]
          ].map(([text, path]) => (
            <Typography
              key={text}
              component={Link}
              to={path}
              sx={footerLink}
            >
              {text}
            </Typography>
          ))}
        </Box>

        <Box>
          <Typography sx={footerHeading}>PRIVACY INFO</Typography>

          {[
            ["Privacy Policy", "/privacy-policy"],
            ["Terms of Use", "/terms"],
            ["Return & Cancellation Policy", "/return-policy"]
          ].map(([text, path]) => (
            <Typography
              key={text}
              component={Link}
              to={path}
              sx={footerLink}
            >
              {text}
            </Typography>
          ))}
        </Box>

        <Box>
          <Typography sx={footerHeading}>NEED HELP?</Typography>

          <Typography
            component={Link}
            to="/faq"
            sx={footerLink}
          >
            FAQ's
          </Typography>

          <Typography
            component={Link}
            to="/contact"
            sx={footerLink}
          >
            Contact Us
          </Typography>
        </Box>
      </Box>

      {/* COPYRIGHT */}

      <Box
        sx={{
          color: "#FFFFFF",
          textAlign: "center",
          backgroundColor: "#71877B",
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

// COMMON STYLES

const boxTitleStyle = {
  color: "#202C39",
  fontFamily: "Georgia, serif",
  fontWeight: "bold",
  fontSize: 20,
  mb: 2,
  pb: 1.5,
  borderBottom: "2px solid #E2E9E2"
};

const secondaryButtonStyle = {
  backgroundColor: "#202C39",
  color: "#FFFFFF",
  fontSize: 12,
  "&:hover": {
    backgroundColor: "#71877B"
  }
};

const summaryRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 1,
  color: "#46515A",
  fontSize: 14
};

const assuranceStyle = {
  color: "#71877B",
  fontSize: 13,
  fontWeight: "bold",
  my: 0.5
};

const footerHeading = {
  color: "#E2E9E2",
  fontWeight: "bold",
  fontSize: 16,
  mb: 2
};

const footerLink = {
  display: "block",
  color: "#D1DAD5",
  textDecoration: "none",
  fontSize: 14,
  mb: 1.5,
  transition: "0.3s",
  "&:hover": {
    color: "#C47A5A",
    pl: 0.5
  }
};

export default Cartpage;

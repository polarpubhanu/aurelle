import React, { useMemo, useRef, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  Stack,
  Divider,
  TextField,
  Alert
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import ProductCustomizerStudio from "../Components/ProductCustomizerStudio";
import Footer from "../Components/Footer";
import { useShop } from "../Context/ShopContext";
import {
  CATALOG_PRODUCTS,
  getAsset,
  readAndCompressImage
} from "../data/customization";

const CATEGORIES = ["All", "Skincare", "Haircare", "Makeup", "Fragrance"];

export default function Customizepage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, toggleFavourite, addCustomRequest, customRequests } =
    useShop();

  const initialProductName = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get("product") || "";
  }, [location.search]);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(() => {
    if (initialProductName) {
      const found = CATALOG_PRODUCTS.find(
        (p) => p.name.toLowerCase() === initialProductName.toLowerCase()
      );
      if (found) return found;
    }
    return CATALOG_PRODUCTS[2];
  });

  // Extra request form state
  const [reqName, setReqName] = useState("");
  const [reqEmail, setReqEmail] = useState("");
  const [reqColor, setReqColor] = useState("");
  const [reqParts, setReqParts] = useState("");
  const [reqExtras, setReqExtras] = useState("");
  const [reqPhoto, setReqPhoto] = useState(null);
  const [reqError, setReqError] = useState("");
  const [reqSuccess, setReqSuccess] = useState("");
  const refPhotoInput = useRef(null);

  const visibleProducts =
    categoryFilter === "All"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((p) => p.category === categoryFilter);

  async function handleRefPhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setReqError("");
    try {
      const dataUrl = await readAndCompressImage(file);
      setReqPhoto({ dataUrl, fileName: file.name });
    } catch (err) {
      setReqError(err.message || "Could not upload photo.");
    } finally {
      if (event.target) event.target.value = "";
    }
  }

  function handleCustomRequestSubmit(event) {
    event.preventDefault();
    setReqError("");
    setReqSuccess("");

    if (!reqName.trim() || !reqParts.trim()) {
      setReqError("Please enter your name and write what you want changed.");
      return;
    }

    const saved = addCustomRequest({
      customerName: reqName.trim(),
      customerEmail: reqEmail.trim(),
      productName: selectedProduct.name,
      desiredColor: reqColor.trim(),
      partsDetails: reqParts.trim(),
      extrasDetails: reqExtras.trim(),
      referencePhoto: reqPhoto
    });

    setReqSuccess(`Saved request ${saved.id}.`);
    setReqColor("");
    setReqParts("");
    setReqExtras("");
    setReqPhoto(null);
  }

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        overflowX: "hidden"
      }}
    >
      {/* Simple page heading matching other pages */}
      <Box
        sx={{
          textAlign: "center",
          backgroundColor: "#E2E9E2",
          py: { xs: 4, md: 5 },
          px: 2
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 28, md: 38 },
            color: "#202C39",
            fontWeight: "bold",
            mb: 1
          }}
        >
          CUSTOMIZE PRODUCTS
        </Typography>
        <Typography
          sx={{
            maxWidth: 640,
            mx: "auto",
            fontSize: { xs: 14, md: 16 },
            color: "#46515A"
          }}
        >
          Pick a product below to change colours, add photos on parts, or
          include extra items with your order.
        </Typography>
      </Box>

      {/* Product list */}
      <Box
        sx={{
          maxWidth: 1320,
          mx: "auto",
          px: { xs: 2, md: 4 },
          pt: 4,
          pb: 2
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={2}
          sx={{ mb: 2 }}
        >
          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: { xs: 21, md: 24 },
              fontWeight: "bold",
              color: "#202C39"
            }}
          >
            Choose a Product
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 1.2
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <Button
                  key={cat}
                  size="small"
                  variant={active ? "contained" : "outlined"}
                  onClick={() => setCategoryFilter(cat)}
                  sx={{
                    textTransform: "none",
                    fontWeight: active ? "bold" : "normal",
                    backgroundColor: active ? "#202C39" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#202C39",
                    borderColor: active ? "#202C39" : "#D1DAD5",
                    "&:hover": {
                      backgroundColor: active ? "#202C39" : "#E2E9E2"
                    }
                  }}
                >
                  {cat}
                </Button>
              );
            })}
          </Box>
        </Stack>

        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            overflowX: "auto",
            pb: 1.5
          }}
        >
          {visibleProducts.map((product) => {
            const isSelected = selectedProduct.name === product.name;
            return (
              <Card
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                sx={{
                  minWidth: 165,
                  maxWidth: 165,
                  p: 1.2,
                  borderRadius: 2,
                  cursor: "pointer",
                  flexShrink: 0,
                  backgroundColor: isSelected ? "#FDF2EC" : "#FFFFFF",
                  border: isSelected
                    ? "2px solid #C47A5A"
                    : "1px solid #D1DAD5",
                  "&:hover": { borderColor: "#71877B" }
                }}
              >
                <Box
                  component="img"
                  src={getAsset(product.image)}
                  alt={product.name}
                  sx={{
                    width: "100%",
                    height: 110,
                    objectFit: "cover",
                    borderRadius: 1.5,
                    mb: 1
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 10.5,
                    color: "#71877B",
                    fontWeight: "bold"
                  }}
                >
                  {product.category}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Georgia, serif",
                    fontWeight: "bold",
                    fontSize: 13.5,
                    color: "#202C39",
                    lineHeight: 1.25,
                    my: 0.3
                  }}
                >
                  {product.name}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: 13.5,
                    color: "#C47A5A"
                  }}
                >
                  ₹{product.price}
                </Typography>
              </Card>
            );
          })}
        </Box>
      </Box>

      {/* Main customize form */}
      <Box
        sx={{
          maxWidth: 1320,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: 2
        }}
      >
        <Typography
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 21, md: 24 },
            fontWeight: "bold",
            color: "#202C39",
            mb: 2
          }}
        >
          Customize {selectedProduct.name}
        </Typography>

        <Card
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 2,
            backgroundColor: "#FFFFFF",
            border: "1px solid #D1DAD5"
          }}
        >
          <ProductCustomizerStudio
            product={selectedProduct}
            onSaveToCart={(customization) => {
              addToCart(selectedProduct, customization, 1);
              navigate("/cart");
            }}
            onSaveToFavourites={(customization) => {
              toggleFavourite(selectedProduct, customization);
            }}
            saveLabel="Add to Cart"
          />
        </Card>
      </Box>

      <Divider sx={{ my: 4, borderColor: "#D1DAD5" }} />

      {/* Extra custom request form */}
      <Box
        sx={{
          backgroundColor: "#E2E9E2",
          py: 5,
          px: { xs: 2, md: 4 }
        }}
      >
        <Box sx={{ maxWidth: 1000, mx: "auto" }}>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 22, md: 27 },
              fontWeight: "bold",
              color: "#202C39",
              mb: 1
            }}
          >
            Need Something Different?
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "#46515A",
              fontSize: 15,
              maxWidth: 640,
              mx: "auto",
              mb: 3
            }}
          >
            If you want another colour, photo position, or extra gift items,
            write it here.
          </Typography>

          <Card
            component="form"
            onSubmit={handleCustomRequestSubmit}
            sx={{
              p: { xs: 2.5, md: 3.5 },
              borderRadius: 2,
              backgroundColor: "#FFFFFF",
              border: "1px solid #D1DAD5"
            }}
          >
            {reqError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {reqError}
              </Alert>
            )}
            {reqSuccess && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {reqSuccess}
              </Alert>
            )}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                mb: 2
              }}
            >
              <TextField
                label="Your Name *"
                size="small"
                value={reqName}
                onChange={(e) => setReqName(e.target.value)}
                fullWidth
              />
              <TextField
                label="Email (optional)"
                size="small"
                value={reqEmail}
                onChange={(e) => setReqEmail(e.target.value)}
                fullWidth
              />
              <TextField
                label="Colour you want"
                size="small"
                value={reqColor}
                onChange={(e) => setReqColor(e.target.value)}
                placeholder="e.g. Light pink, mint green"
                fullWidth
              />
              <TextField
                label="Extra items"
                size="small"
                value={reqExtras}
                onChange={(e) => setReqExtras(e.target.value)}
                placeholder="e.g. Gift box, photo card"
                fullWidth
              />
            </Box>

            <TextField
              fullWidth
              multiline
              minRows={3}
              label="What changes do you need? *"
              value={reqParts}
              onChange={(e) => setReqParts(e.target.value)}
              placeholder={`Write the colours or photos you want for ${selectedProduct.name}...`}
              sx={{ mb: 2 }}
            />

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="space-between"
              alignItems={{ xs: "stretch", sm: "center" }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <input
                  ref={refPhotoInput}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleRefPhotoChange}
                />
                <Button
                  variant="outlined"
                  onClick={() => refPhotoInput.current?.click()}
                  sx={{
                    borderColor: "#71877B",
                    color: "#202C39",
                    fontWeight: "bold"
                  }}
                >
                  {reqPhoto ? "Change Photo" : "Upload Photo"}
                </Button>
                {reqPhoto && (
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box
                      component="img"
                      src={reqPhoto.dataUrl}
                      alt="Reference"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 1,
                        objectFit: "cover",
                        border: "1px solid #C47A5A"
                      }}
                    />
                    <Typography sx={{ fontSize: 12, color: "#71877B" }}>
                      {reqPhoto.fileName}
                    </Typography>
                  </Stack>
                )}
              </Stack>

              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#C47A5A",
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  px: 3.5,
                  py: 1.2,
                  "&:hover": { backgroundColor: "#202C39" }
                }}
              >
                Save Request
              </Button>
            </Stack>
          </Card>

          {customRequests.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography
                sx={{
                  fontFamily: "Georgia, serif",
                  fontWeight: "bold",
                  fontSize: 20,
                  color: "#202C39",
                  mb: 2
                }}
              >
                Saved Requests ({customRequests.length})
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 2
                }}
              >
                {customRequests.map((req) => (
                  <Card
                    key={req.id}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: "#FFFFFF",
                      borderLeft: "4px solid #C47A5A"
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      {req.referencePhoto?.dataUrl && (
                        <Box
                          component="img"
                          src={req.referencePhoto.dataUrl}
                          alt={req.productName}
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: 1.5,
                            objectFit: "cover",
                            border: "1px solid #D1DAD5"
                          }}
                        />
                      )}
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontSize: 12.5,
                            color: "#C47A5A"
                          }}
                        >
                          {req.id} • {req.createdAt}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "Georgia, serif",
                            fontWeight: "bold",
                            color: "#202C39",
                            fontSize: 15
                          }}
                        >
                          {req.productName} - {req.customerName}
                        </Typography>
                        {req.desiredColor && (
                          <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                            Colour: {req.desiredColor}
                          </Typography>
                        )}
                        <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                          Details: {req.partsDetails}
                        </Typography>
                        {req.extrasDetails && (
                          <Typography sx={{ fontSize: 12.5, color: "#71877B" }}>
                            Extras: {req.extrasDetails}
                          </Typography>
                        )}
                      </Box>
                    </Stack>
                  </Card>
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}

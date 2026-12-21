import React, { useMemo, useRef, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  Chip,
  Stack,
  Divider,
  TextField,
  Alert
} from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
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
    return CATALOG_PRODUCTS[2]; // Vitamin C Face Serum default
  });

  // Bespoke Custom Request Form State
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
      setReqError(err.message || "Could not upload reference photo.");
    } finally {
      if (event.target) event.target.value = "";
    }
  }

  function handleBespokeSubmit(event) {
    event.preventDefault();
    setReqError("");
    setReqSuccess("");

    if (!reqName.trim() || !reqParts.trim()) {
      setReqError(
        "Please enter your name and describe which parts or colours you want customized."
      );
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

    setReqSuccess(
      `Your bespoke request (${saved.id}) has been saved! Our team will prepare a custom preview for you.`
    );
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
      {/* HERO BANNER */}
      <Box
        sx={{
          backgroundColor: "#202C39",
          color: "#FFFFFF",
          py: { xs: 4, md: 6 },
          px: { xs: 2, md: 5 },
          textAlign: "center"
        }}
      >
        <Chip
          icon={<AutoAwesomeIcon sx={{ color: "#FFFFFF !important" }} />}
          label="AURELLE CUSTOM STUDIO"
          sx={{
            backgroundColor: "#C47A5A",
            color: "#FFFFFF",
            fontWeight: "bold",
            letterSpacing: 1,
            mb: 2
          }}
        />

        <Typography
          component="h1"
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 26, sm: 34, md: 42 },
            fontWeight: "bold",
            mb: 1.5
          }}
        >
          Customize Every Detail to Match You
        </Typography>

        <Typography
          sx={{
            maxWidth: 740,
            mx: "auto",
            color: "#D1DAD5",
            fontSize: { xs: 14, md: 17 },
            lineHeight: 1.7,
            mb: 3.5
          }}
        >
          Pick any colour — even shades not in our standard palette — upload
          personal photos onto individual product parts, and bundle thoughtful
          extras like engraving, gift boxes, and photo cards.
        </Typography>

        <Box
          sx={{
            maxWidth: 960,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
            gap: 2
          }}
        >
          {[
            {
              icon: <PaletteIcon sx={{ color: "#C47A5A", fontSize: 28 }} />,
              title: "Any Custom Colour",
              text: "Use preset shades or pick any exact colour & shade name for each part."
            },
            {
              icon: <PhotoCameraIcon sx={{ color: "#C47A5A", fontSize: 28 }} />,
              title: "Photo on Parts",
              text: "Upload images directly to labels, caps, cases, or gift boxes."
            },
            {
              icon: <CardGiftcardIcon sx={{ color: "#C47A5A", fontSize: 28 }} />,
              title: "Add Extra Things",
              text: "Attach engraving, ribbon, travel pouches, photo cards & gift boxes."
            }
          ].map((feature) => (
            <Box
              key={feature.title}
              sx={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(209,218,213,0.22)",
                borderRadius: 2.5,
                p: 2.2
              }}
            >
              {feature.icon}
              <Typography
                sx={{
                  fontFamily: "Georgia, serif",
                  fontWeight: "bold",
                  fontSize: 16,
                  mt: 0.8,
                  mb: 0.5
                }}
              >
                {feature.title}
              </Typography>
              <Typography sx={{ fontSize: 13, color: "#D1DAD5" }}>
                {feature.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* STEP 1: SELECT PRODUCT TO CUSTOMIZE */}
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
          <Box>
            <Typography
              sx={{
                color: "#71877B",
                fontWeight: "bold",
                fontSize: 12,
                letterSpacing: 1
              }}
            >
              STEP 1 OF 2
            </Typography>
            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: { xs: 22, md: 26 },
                fontWeight: "bold",
                color: "#202C39"
              }}
            >
              Choose a Product to Customize
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setCategoryFilter(cat)}
                sx={{
                  cursor: "pointer",
                  fontWeight: "bold",
                  backgroundColor:
                    categoryFilter === cat ? "#202C39" : "#E2E9E2",
                  color: categoryFilter === cat ? "#FFFFFF" : "#202C39",
                  "&:hover": {
                    backgroundColor:
                      categoryFilter === cat ? "#202C39" : "#D1DAD5"
                  }
                }}
              />
            ))}
          </Stack>
        </Stack>

        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            overflowX: "auto",
            pb: 1.5,
            "&::-webkit-scrollbar": { height: 6 },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#C47A5A",
              borderRadius: 3
            }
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
                  borderRadius: 2.5,
                  cursor: "pointer",
                  flexShrink: 0,
                  backgroundColor: isSelected ? "#FDF2EC" : "#FFFFFF",
                  border: isSelected
                    ? "2px solid #C47A5A"
                    : "1px solid #D1DAD5",
                  position: "relative",
                  transition: "0.2s",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: 3
                  }
                }}
              >
                {isSelected && (
                  <CheckCircleIcon
                    sx={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      color: "#C47A5A",
                      bgcolor: "#FFFFFF",
                      borderRadius: "50%",
                      fontSize: 20
                    }}
                  />
                )}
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
                    fontSize: 10,
                    color: "#71877B",
                    fontWeight: "bold",
                    textTransform: "uppercase"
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

      {/* STEP 2: FULL INTERACTIVE CUSTOMIZER STUDIO */}
      <Box
        sx={{
          maxWidth: 1320,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: 2
        }}
      >
        <Box sx={{ mb: 2 }}>
          <Typography
            sx={{
              color: "#71877B",
              fontWeight: "bold",
              fontSize: 12,
              letterSpacing: 1
            }}
          >
            STEP 2 OF 2
          </Typography>
          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: { xs: 22, md: 26 },
              fontWeight: "bold",
              color: "#202C39"
            }}
          >
            Personalize {selectedProduct.name}
          </Typography>
        </Box>

        <Card
          sx={{
            p: { xs: 2, md: 3.5 },
            borderRadius: 3,
            backgroundColor: "#FFFFFF",
            border: "1px solid #D1DAD5",
            boxShadow: "0 8px 24px rgba(32,44,57,0.08)"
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
            saveLabel="Add Customized & Go to Cart"
          />
        </Card>
      </Box>

      <Divider sx={{ my: 4, borderColor: "#D1DAD5" }} />

      {/* BESPOKE CUSTOM REQUEST SECTION */}
      <Box
        sx={{
          backgroundColor: "#E2E9E2",
          py: 5,
          px: { xs: 2, md: 4 }
        }}
      >
        <Box sx={{ maxWidth: 1050, mx: "auto" }}>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 23, md: 28 },
              fontWeight: "bold",
              color: "#202C39",
              mb: 1
            }}
          >
            Need a Completely Special Custom Request?
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "#46515A",
              fontSize: 15,
              maxWidth: 680,
              mx: "auto",
              mb: 3.5
            }}
          >
            Looking for a unique colour match, multi-photo collage across parts,
            or special bundle extras for weddings, birthdays, or gifting? Send
            us your idea directly!
          </Typography>

          <Card
            component="form"
            onSubmit={handleBespokeSubmit}
            sx={{
              p: { xs: 2.5, md: 4 },
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
              boxShadow: "0 6px 18px rgba(32,44,57,0.08)"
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
                placeholder="Enter your name"
                fullWidth
              />
              <TextField
                label="Email (optional)"
                size="small"
                value={reqEmail}
                onChange={(e) => setReqEmail(e.target.value)}
                placeholder="you@example.com"
                fullWidth
              />
              <TextField
                label="Desired Colour / Shade (not listed?)"
                size="small"
                value={reqColor}
                onChange={(e) => setReqColor(e.target.value)}
                placeholder="e.g., Pastel Emerald #66B2A0 or Champagne Rose"
                fullWidth
              />
              <TextField
                label="Extra Things to Include"
                size="small"
                value={reqExtras}
                onChange={(e) => setReqExtras(e.target.value)}
                placeholder="e.g., Photo card, mini pouch, gift wrap, ribbon"
                fullWidth
              />
            </Box>

            <TextField
              fullWidth
              multiline
              minRows={3}
              label="Describe Which Parts Need Custom Colours / Photos *"
              value={reqParts}
              onChange={(e) => setReqParts(e.target.value)}
              placeholder={`e.g., For ${selectedProduct.name}, make the cap pearl white, body dusty lilac, and print this photo on the front label & box lid...`}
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
                  startIcon={<UploadFileIcon />}
                  onClick={() => refPhotoInput.current?.click()}
                  sx={{
                    borderColor: "#71877B",
                    color: "#202C39",
                    fontWeight: "bold"
                  }}
                >
                  {reqPhoto ? "Change Reference Photo" : "Upload Reference Photo"}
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
                Save Custom Request
              </Button>
            </Stack>
          </Card>

          {/* SAVED CUSTOM REQUESTS */}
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
                Your Saved Custom Requests ({customRequests.length})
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
                      borderRadius: 2.5,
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
                            width: 64,
                            height: 64,
                            borderRadius: 1.5,
                            objectFit: "cover",
                            border: "1px solid #D1DAD5"
                          }}
                        />
                      )}
                      <Box sx={{ flex: 1 }}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Typography
                            sx={{
                              fontWeight: "bold",
                              fontSize: 13,
                              color: "#C47A5A"
                            }}
                          >
                            {req.id} • {req.createdAt}
                          </Typography>
                          <Chip
                            size="small"
                            label="Saved"
                            sx={{
                              height: 18,
                              fontSize: 10,
                              backgroundColor: "#E2E9E2",
                              color: "#202C39"
                            }}
                          />
                        </Stack>
                        <Typography
                          sx={{
                            fontFamily: "Georgia, serif",
                            fontWeight: "bold",
                            color: "#202C39",
                            fontSize: 15
                          }}
                        >
                          {req.productName} — {req.customerName}
                        </Typography>
                        {req.desiredColor && (
                          <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                            <strong>Shade:</strong> {req.desiredColor}
                          </Typography>
                        )}
                        <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                          <strong>Parts:</strong> {req.partsDetails}
                        </Typography>
                        {req.extrasDetails && (
                          <Typography sx={{ fontSize: 12.5, color: "#71877B" }}>
                            <strong>Extras:</strong> {req.extrasDetails}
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

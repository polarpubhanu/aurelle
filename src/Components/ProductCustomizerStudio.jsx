import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  TextField,
  Stack,
  Checkbox,
  Divider,
  Alert,
  IconButton,
  MenuItem
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  CUSTOM_COLOR_FEE,
  FINISH_OPTIONS,
  PHOTO_PLACEMENTS,
  PHOTO_PRINT_FEE_PER_PART,
  PRESET_COLORS,
  calculateCustomizationBreakdown,
  createDefaultCustomization,
  getAsset,
  getProductProfile,
  isHexColor,
  normalizeCategory,
  readAndCompressImage
} from "../data/customization";

function isDarkColor(hex) {
  if (!isHexColor(hex)) return false;
  let clean = hex.replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 < 135;
}

function cloneCustomization(initial, product) {
  const base = createDefaultCustomization(product);
  if (!initial) return base;
  return {
    partColors: { ...base.partColors, ...(initial.partColors || {}) },
    partPhotos: { ...(initial.partPhotos || {}) },
    finish: initial.finish || base.finish,
    selectedAddons: [...(initial.selectedAddons || [])],
    selectedIngredients: [...(initial.selectedIngredients || [])],
    customIngredient: initial.customIngredient || "",
    engravingText: initial.engravingText || "",
    notes: initial.notes || ""
  };
}

export default function ProductCustomizerStudio({
  product,
  initialCustomization = null,
  onSaveToCart,
  onSaveToFavourites,
  saveLabel = "Add to Cart",
  onCancel,
  showFavouriteButton = true
}) {
  const category = normalizeCategory(product?.category);
  const profile = useMemo(() => getProductProfile(product), [product]);
  const parts = profile.parts;
  const basePrice = Number(product?.basePrice ?? product?.price) || 0;

  const [activeTab, setActiveTab] = useState(0);
  const [selectedPartId, setSelectedPartId] = useState(parts[0]?.id || "body");
  const [customization, setCustomization] = useState(() =>
    cloneCustomization(initialCustomization, product)
  );
  const [customHexDraft, setCustomHexDraft] = useState("#B76E79");
  const [customNameDraft, setCustomNameDraft] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const nextProfile = getProductProfile(product);
    setCustomization(cloneCustomization(initialCustomization, product));
    setSelectedPartId(nextProfile.parts[0]?.id || "body");
    setUploadError("");
    setCustomNameDraft("");
    setCustomHexDraft("#B76E79");
  }, [product, initialCustomization]);

  const currentPart =
    parts.find((p) => p.id === selectedPartId) || parts[0];
  const currentPartColor =
    customization.partColors?.[currentPart.id] || {
      hex: currentPart.defaultHex,
      name: currentPart.defaultName,
      isCustom: false
    };
  const currentPartPhoto = customization.partPhotos?.[currentPart.id] || null;

  const breakdown = useMemo(
    () => calculateCustomizationBreakdown(basePrice, customization, product),
    [basePrice, customization, product]
  );

  useEffect(() => {
    if (currentPartColor?.isCustom) {
      setCustomHexDraft(currentPartColor.hex);
      setCustomNameDraft(currentPartColor.name || "");
    } else if (currentPartColor?.hex) {
      setCustomHexDraft(currentPartColor.hex);
      setCustomNameDraft("");
    }
  }, [
    selectedPartId,
    currentPartColor?.hex,
    currentPartColor?.isCustom,
    currentPartColor?.name
  ]);

  function selectPresetColor(preset) {
    setCustomization((prev) => ({
      ...prev,
      partColors: {
        ...prev.partColors,
        [currentPart.id]: {
          hex: preset.hex,
          name: preset.name,
          isCustom: false
        }
      }
    }));
    setCustomHexDraft(preset.hex);
    setCustomNameDraft("");
  }

  function applyCustomColor(hexValue, nameValue) {
    const normalizedHex = (hexValue || "").trim();
    if (!isHexColor(normalizedHex)) return;
    const trimmedName = (nameValue || "").trim();

    setCustomization((prev) => ({
      ...prev,
      partColors: {
        ...prev.partColors,
        [currentPart.id]: {
          hex: normalizedHex.toUpperCase(),
          name: trimmedName || normalizedHex.toUpperCase(),
          isCustom: true
        }
      }
    }));
  }

  async function handlePhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setIsUploading(true);

    try {
      const dataUrl = await readAndCompressImage(file);
      setCustomization((prev) => ({
        ...prev,
        partPhotos: {
          ...prev.partPhotos,
          [currentPart.id]: {
            dataUrl,
            fileName: file.name,
            placement:
              prev.partPhotos?.[currentPart.id]?.placement || "front-panel",
            caption: prev.partPhotos?.[currentPart.id]?.caption || ""
          }
        }
      }));
    } catch (err) {
      setUploadError(err.message || "Could not upload this photo.");
    } finally {
      setIsUploading(false);
      if (event.target) {
        event.target.value = "";
      }
    }
  }

  function updatePhotoMeta(partId, field, value) {
    setCustomization((prev) => {
      const existing = prev.partPhotos?.[partId];
      if (!existing) return prev;
      return {
        ...prev,
        partPhotos: {
          ...prev.partPhotos,
          [partId]: { ...existing, [field]: value }
        }
      };
    });
  }

  function removePartPhoto(partId) {
    setCustomization((prev) => {
      const updated = { ...(prev.partPhotos || {}) };
      delete updated[partId];
      return { ...prev, partPhotos: updated };
    });
  }

  function toggleAddon(addonId) {
    setCustomization((prev) => {
      const exists = prev.selectedAddons.includes(addonId);
      return {
        ...prev,
        selectedAddons: exists
          ? prev.selectedAddons.filter((id) => id !== addonId)
          : [...prev.selectedAddons, addonId]
      };
    });
  }

  function toggleIngredient(ingredientId) {
    setCustomization((prev) => {
      const current = prev.selectedIngredients || [];
      const exists = current.includes(ingredientId);
      return {
        ...prev,
        selectedIngredients: exists
          ? current.filter((id) => id !== ingredientId)
          : [...current, ingredientId]
      };
    });
  }

  function resetAll() {
    setCustomization(createDefaultCustomization(product));
    setUploadError("");
    setCustomNameDraft("");
  }

  const uploadedPhotoEntries = parts
    .map((part) => {
      const photo = customization.partPhotos?.[part.id];
      return photo?.dataUrl ? { part, photo } : null;
    })
    .filter(Boolean);

  const selectedFinish =
    FINISH_OPTIONS.find((f) => f.id === customization.finish) ||
    FINISH_OPTIONS[0];

  const priceRowSx = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 2
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "310px 1fr" },
        gap: 3,
        alignItems: "start"
      }}
    >
      {/* Left side: product image and summary */}
      <Box
        sx={{
          backgroundColor: "#F5F3ED",
          borderRadius: 2,
          p: 2,
          border: "1px solid #D1DAD5"
        }}
      >
        <Box
          component="img"
          src={getAsset(product.image)}
          alt={product.name}
          sx={{
            width: "100%",
            height: 220,
            objectFit: "cover",
            borderRadius: 2,
            mb: 1.5,
            backgroundColor: "#FFFFFF"
          }}
        />

        <Typography sx={{ fontSize: 12, color: "#71877B", fontWeight: "bold" }}>
          {category} • {profile.typeLabel}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: 20,
            fontWeight: "bold",
            color: "#202C39",
            mb: 0.5
          }}
        >
          {product.name}
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#46515A", mb: 2 }}>
          Finish: <strong>{selectedFinish.label}</strong>
        </Typography>

        <Typography
          sx={{
            fontSize: 12,
            fontWeight: "bold",
            color: "#202C39",
            mb: 1
          }}
        >
          Selected Colours
        </Typography>

        <Stack spacing={0.8}>
          {parts.map((part) => {
            const c = customization.partColors?.[part.id] || {
              hex: part.defaultHex,
              name: part.defaultName,
              isCustom: false
            };
            const hasPhoto = Boolean(customization.partPhotos?.[part.id]?.dataUrl);
            const isSelected = part.id === selectedPartId;

            return (
              <Box
                key={part.id}
                onClick={() => setSelectedPartId(part.id)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  px: 1.2,
                  py: 0.8,
                  borderRadius: 1.5,
                  cursor: "pointer",
                  backgroundColor: isSelected ? "#FFFFFF" : "transparent",
                  border: isSelected
                    ? "1.5px solid #C47A5A"
                    : "1px solid #D1DAD5"
                }}
              >
                <Box
                  sx={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    backgroundColor: c.hex,
                    border: "1px solid rgba(32,44,57,0.3)",
                    flexShrink: 0
                  }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{ fontSize: 12.5, fontWeight: "bold", color: "#202C39" }}
                  >
                    {part.label}
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: "#71877B" }}>
                    {c.name}
                    {hasPhoto ? " (photo added)" : ""}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Stack>

        {uploadedPhotoEntries.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: "bold",
                color: "#202C39",
                mb: 0.8
              }}
            >
              Added Photos ({uploadedPhotoEntries.length})
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {uploadedPhotoEntries.map(({ part, photo }) => (
                <Box
                  key={part.id}
                  sx={{
                    position: "relative",
                    width: 50,
                    height: 50,
                    borderRadius: 1.5,
                    overflow: "hidden",
                    border: "1px solid #C47A5A"
                  }}
                >
                  <Box
                    component="img"
                    src={photo.dataUrl}
                    alt={part.label}
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <IconButton
                    size="small"
                    onClick={() => removePartPhoto(part.id)}
                    sx={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      p: 0.25,
                      backgroundColor: "rgba(32,44,57,0.8)",
                      color: "#FFFFFF",
                      "&:hover": { backgroundColor: "#C0392B" }
                    }}
                  >
                    <DeleteIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        <Divider sx={{ my: 2, borderColor: "#D1DAD5" }} />

        <Stack spacing={1}>
          <Box sx={priceRowSx}>
            <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
              Base Price
            </Typography>
            <Typography sx={{ fontSize: 13.5, fontWeight: "bold", color: "#202C39" }}>
              ₹{breakdown.basePrice}
            </Typography>
          </Box>

          {breakdown.customColorFee > 0 && (
            <Box sx={priceRowSx}>
              <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
                Custom Colour
              </Typography>
              <Typography sx={{ fontSize: 13.5, color: "#C47A5A" }}>
                +₹{breakdown.customColorFee}
              </Typography>
            </Box>
          )}

          {breakdown.photoFee > 0 && (
            <Box sx={priceRowSx}>
              <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
                Photo Print ({breakdown.photoCount})
              </Typography>
              <Typography sx={{ fontSize: 13.5, color: "#C47A5A" }}>
                +₹{breakdown.photoFee}
              </Typography>
            </Box>
          )}

          {breakdown.finishFee > 0 && (
            <Box sx={priceRowSx}>
              <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
                Finish ({selectedFinish.label})
              </Typography>
              <Typography sx={{ fontSize: 13.5, color: "#C47A5A" }}>
                +₹{breakdown.finishFee}
              </Typography>
            </Box>
          )}

          {breakdown.ingredientsTotal > 0 && (
            <Box sx={priceRowSx}>
              <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
                {profile.ingredientsTabLabel} ({breakdown.ingredientCount})
              </Typography>
              <Typography sx={{ fontSize: 13.5, color: "#C47A5A" }}>
                +₹{breakdown.ingredientsTotal}
              </Typography>
            </Box>
          )}

          {breakdown.addonsTotal > 0 && (
            <Box sx={priceRowSx}>
              <Typography sx={{ fontSize: 13.5, color: "#46515A" }}>
                Extra Items ({customization.selectedAddons.length})
              </Typography>
              <Typography sx={{ fontSize: 13.5, color: "#C47A5A" }}>
                +₹{breakdown.addonsTotal}
              </Typography>
            </Box>
          )}

          <Divider sx={{ my: 0.5, borderColor: "#D1DAD5" }} />

          <Box sx={priceRowSx}>
            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                fontSize: 17,
                color: "#202C39"
              }}
            >
              Total
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 19,
                color: "#C47A5A"
              }}
            >
              ₹{breakdown.finalPrice}
            </Typography>
          </Box>
        </Stack>

        <Button
          size="small"
          onClick={resetAll}
          sx={{
            mt: 1.5,
            color: "#71877B",
            textTransform: "none",
            px: 0,
            "&:hover": { color: "#C47A5A" }
          }}
        >
          Reset choices
        </Button>
      </Box>

      {/* Right side: tabs and inputs */}
      <Box>
        <Tabs
          value={activeTab}
          onChange={(_, next) => setActiveTab(next)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 2.5,
            borderBottom: "2px solid #E2E9E2",
            "& .MuiTab-root": {
              fontFamily: "Georgia, serif",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: 15,
              color: "#46515A",
              mr: 1
            },
            "& .Mui-selected": {
              color: "#C47A5A !important"
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "#C47A5A",
              height: 3
            }
          }}
        >
          <Tab label="Colours" />
          <Tab label={`Photos (${uploadedPhotoEntries.length})`} />
          <Tab
            label={`${profile.ingredientsTabLabel} (${
              (customization.selectedIngredients || []).length
            })`}
          />
          <Tab label={`Extra Items (${customization.selectedAddons.length})`} />
        </Tabs>

        {/* Part buttons */}
        {activeTab < 2 && (
          <Box sx={{ mb: 2.5 }}>
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: "bold",
                color: "#202C39",
                mb: 1
              }}
            >
              Choose part:
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 1.2
              }}
            >
              {parts.map((part) => {
                const isSelected = part.id === selectedPartId;
                return (
                  <Button
                    key={part.id}
                    size="small"
                    variant={isSelected ? "contained" : "outlined"}
                    onClick={() => setSelectedPartId(part.id)}
                    sx={{
                      textTransform: "none",
                      fontWeight: isSelected ? "bold" : "normal",
                      backgroundColor: isSelected ? "#202C39" : "#FFFFFF",
                      color: isSelected ? "#FFFFFF" : "#202C39",
                      borderColor: isSelected ? "#202C39" : "#D1DAD5",
                      "&:hover": {
                        backgroundColor: isSelected ? "#202C39" : "#F5F3ED",
                        borderColor: "#71877B"
                      }
                    }}
                  >
                    {part.label}
                  </Button>
                );
              })}
            </Box>
            <Typography sx={{ fontSize: 12.5, color: "#71877B", mt: 0.8 }}>
              {currentPart.hint}
            </Typography>
          </Box>
        )}

        {/* Colours Tab */}
        {activeTab === 0 && (
          <Box>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 1.2
              }}
            >
              Colours for {currentPart.label}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(125px, 1fr))",
                gap: 1.2,
                mb: 3
              }}
            >
              {PRESET_COLORS.map((preset) => {
                const isActive =
                  !currentPartColor.isCustom &&
                  currentPartColor.hex.toLowerCase() ===
                    preset.hex.toLowerCase();

                return (
                  <Box
                    key={preset.hex}
                    onClick={() => selectPresetColor(preset)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      px: 1.2,
                      py: 1,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      backgroundColor: isActive ? "#F5F3ED" : "#FFFFFF",
                      border: isActive
                        ? "2px solid #C47A5A"
                        : "1px solid #D1DAD5",
                      "&:hover": { borderColor: "#71877B" }
                    }}
                  >
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        bgcolor: preset.hex,
                        border: "1px solid rgba(32,44,57,0.25)",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isDarkColor(preset.hex) ? "#FFFFFF" : "#202C39",
                        fontSize: 12,
                        fontWeight: "bold"
                      }}
                    >
                      {isActive ? "✓" : ""}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: isActive ? "bold" : "normal",
                        color: "#202C39",
                        lineHeight: 1.2
                      }}
                    >
                      {preset.name}
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            {/* Custom colour input */}
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                backgroundColor: "#F5F3ED",
                border: "1px solid #D1DAD5",
                mb: 3
              }}
            >
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: 14,
                  color: "#202C39",
                  mb: 0.5
                }}
              >
                Other colour (+₹{CUSTOM_COLOR_FEE})
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#46515A", mb: 1.5 }}>
                If the colour you want is not above, pick it or type the colour
                name here.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                alignItems={{ xs: "stretch", sm: "center" }}
              >
                <Box
                  component="label"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    cursor: "pointer",
                    px: 1.2,
                    py: 0.6,
                    borderRadius: 1,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D1DAD5"
                  }}
                >
                  <Box
                    component="input"
                    type="color"
                    value={
                      isHexColor(customHexDraft) ? customHexDraft : "#B76E79"
                    }
                    onChange={(e) => {
                      setCustomHexDraft(e.target.value);
                      applyCustomColor(e.target.value, customNameDraft);
                    }}
                    sx={{
                      width: 32,
                      height: 28,
                      border: "none",
                      p: 0,
                      background: "transparent",
                      cursor: "pointer"
                    }}
                  />
                  <Typography sx={{ fontSize: 12 }}>Pick</Typography>
                </Box>

                <TextField
                  size="small"
                  label="Hex"
                  value={customHexDraft}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCustomHexDraft(val);
                    if (isHexColor(val)) {
                      applyCustomColor(val, customNameDraft);
                    }
                  }}
                  placeholder="#B76E79"
                  sx={{
                    width: { xs: "100%", sm: 120 },
                    backgroundColor: "#FFFFFF"
                  }}
                />

                <TextField
                  size="small"
                  label="Colour name (optional)"
                  value={customNameDraft}
                  onChange={(e) => setCustomNameDraft(e.target.value)}
                  placeholder="e.g. Light lavender"
                  sx={{ flex: 1, backgroundColor: "#FFFFFF" }}
                />

                <Button
                  variant="contained"
                  onClick={() =>
                    applyCustomColor(customHexDraft, customNameDraft)
                  }
                  disabled={!isHexColor(customHexDraft)}
                  sx={{
                    backgroundColor: "#202C39",
                    color: "#FFFFFF",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "#C47A5A" }
                  }}
                >
                  Apply
                </Button>
              </Stack>

              {currentPartColor.isCustom && (
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#71877B",
                    fontWeight: "bold",
                    mt: 1.2
                  }}
                >
                  Selected: {currentPartColor.name} ({currentPartColor.hex})
                </Typography>
              )}
            </Box>

            {/* Finish selection */}
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 1.2
              }}
            >
              Finish
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(auto-fill, minmax(160px, 1fr))"
                },
                gap: 1.5
              }}
            >
              {FINISH_OPTIONS.map((finish) => {
                const selected = customization.finish === finish.id;
                return (
                  <Box
                    key={finish.id}
                    onClick={() =>
                      setCustomization((prev) => ({
                        ...prev,
                        finish: finish.id
                      }))
                    }
                    sx={{
                      p: 1.5,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      backgroundColor: selected ? "#202C39" : "#FFFFFF",
                      color: selected ? "#FFFFFF" : "#202C39",
                      border: selected
                        ? "1.5px solid #202C39"
                        : "1px solid #D1DAD5",
                      "&:hover": { borderColor: "#C47A5A" }
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 0.4
                      }}
                    >
                      <Typography sx={{ fontWeight: "bold", fontSize: 13.5 }}>
                        {finish.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: "bold",
                          color: selected ? "#E2E9E2" : "#C47A5A",
                          whiteSpace: "nowrap"
                        }}
                      >
                        {finish.price === 0 ? "Free" : `+₹${finish.price}`}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontSize: 11.5,
                        color: selected ? "#D1DAD5" : "#71877B"
                      }}
                    >
                      {finish.note}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {/* Photos Tab */}
        {activeTab === 1 && (
          <Box>
            <Typography sx={{ fontSize: 13.5, color: "#46515A", mb: 2 }}>
              Add a photo to <strong>{currentPart.label}</strong> (+₹
              {PHOTO_PRINT_FEE_PER_PART} per part).
            </Typography>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handlePhotoUpload}
            />

            {uploadError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {uploadError}
              </Alert>
            )}

            <Box
              sx={{
                p: 2.5,
                borderRadius: 2,
                border: "1px dashed #71877B",
                backgroundColor: "#F5F3ED",
                textAlign: currentPartPhoto ? "left" : "center"
              }}
            >
              {currentPartPhoto ? (
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  alignItems={{ xs: "center", sm: "flex-start" }}
                >
                  <Box
                    component="img"
                    src={currentPartPhoto.dataUrl}
                    alt={currentPart.label}
                    sx={{
                      width: 115,
                      height: 115,
                      borderRadius: 1.5,
                      objectFit: "cover",
                      border: "1px solid #D1DAD5"
                    }}
                  />
                  <Box sx={{ flex: 1, width: "100%" }}>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        color: "#202C39",
                        fontSize: 14.5
                      }}
                    >
                      {currentPart.label}
                    </Typography>
                    <Typography
                      sx={{ fontSize: 12, color: "#71877B", mb: 1.5 }}
                    >
                      {currentPartPhoto.fileName}
                    </Typography>

                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1.5}
                      sx={{ mb: 1.5 }}
                    >
                      <TextField
                        select
                        size="small"
                        label="Position"
                        value={currentPartPhoto.placement || "front-panel"}
                        onChange={(e) =>
                          updatePhotoMeta(
                            currentPart.id,
                            "placement",
                            e.target.value
                          )
                        }
                        sx={{ minWidth: 155, backgroundColor: "#FFFFFF" }}
                      >
                        {PHOTO_PLACEMENTS.map((p) => (
                          <MenuItem key={p.id} value={p.id}>
                            {p.label}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        size="small"
                        label="Short text (optional)"
                        value={currentPartPhoto.caption || ""}
                        onChange={(e) =>
                          updatePhotoMeta(
                            currentPart.id,
                            "caption",
                            e.target.value
                          )
                        }
                        placeholder="e.g. Happy Birthday"
                        sx={{ flex: 1, backgroundColor: "#FFFFFF" }}
                      />
                    </Stack>

                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: 1.5
                      }}
                    >
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        sx={{
                          backgroundColor: "#202C39",
                          "&:hover": { backgroundColor: "#71877B" }
                        }}
                      >
                        Change Photo
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => removePartPhoto(currentPart.id)}
                        sx={{
                          color: "#C0392B",
                          borderColor: "#C0392B"
                        }}
                      >
                        Remove
                      </Button>
                    </Box>
                  </Box>
                </Stack>
              ) : (
                <Box sx={{ py: 2 }}>
                  <Typography
                    sx={{
                      fontFamily: "Georgia, serif",
                      fontSize: 16,
                      fontWeight: "bold",
                      color: "#202C39",
                      mb: 0.6
                    }}
                  >
                    Add a photo for {currentPart.label}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 12.5, color: "#46515A", mb: 2 }}
                  >
                    PNG, JPG, or WEBP image
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    sx={{
                      backgroundColor: "#C47A5A",
                      color: "#FFFFFF",
                      fontWeight: "bold",
                      px: 3,
                      "&:hover": { backgroundColor: "#202C39" }
                    }}
                  >
                    {isUploading ? "Loading..." : "Upload Photo"}
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        )}

        {/* Ingredients / Chemical Mix Tab */}
        {activeTab === 2 && (
          <Box>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 0.5
              }}
            >
              {profile.ingredientsHeading}
            </Typography>
            <Typography sx={{ fontSize: 13, color: "#71877B", mb: 1.8 }}>
              {profile.ingredientsHint}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.5,
                mb: 2.5
              }}
            >
              {profile.ingredients.map((ing) => {
                const checked = (customization.selectedIngredients || []).includes(
                  ing.id
                );
                return (
                  <Box
                    key={ing.id}
                    onClick={() => toggleIngredient(ing.id)}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      p: 1.3,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      backgroundColor: checked ? "#F5F3ED" : "#FFFFFF",
                      border: checked
                        ? "1.5px solid #C47A5A"
                        : "1px solid #D1DAD5"
                    }}
                  >
                    <Checkbox
                      checked={checked}
                      size="small"
                      sx={{
                        p: 0.3,
                        color: "#71877B",
                        "&.Mui-checked": { color: "#C47A5A" }
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 1
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: "bold",
                            color: "#202C39"
                          }}
                        >
                          {ing.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 12.5,
                            fontWeight: "bold",
                            color: "#C47A5A",
                            whiteSpace: "nowrap"
                          }}
                        >
                          +₹{ing.price}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{ fontSize: 11.5, color: "#46515A", mt: 0.3 }}
                      >
                        {ing.description}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                backgroundColor: "#F5F3ED",
                border: "1px solid #D1DAD5"
              }}
            >
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: 13.5,
                  color: "#202C39",
                  mb: 0.5
                }}
              >
                Other ingredient or percentage combination
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#46515A", mb: 1.2 }}>
                If you want a rare chemical or specific percentage not listed
                above, type it here.
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={customization.customIngredient || ""}
                onChange={(e) =>
                  setCustomization((prev) => ({
                    ...prev,
                    customIngredient: e.target.value
                  }))
                }
                placeholder={profile.ingredientPlaceholder}
                sx={{ backgroundColor: "#FFFFFF" }}
              />
            </Box>
          </Box>
        )}

        {/* Extras Tab */}
        {activeTab === 3 && (
          <Box>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 0.5
              }}
            >
              Extra Items for {profile.typeLabel}
            </Typography>
            <Typography sx={{ fontSize: 13, color: "#71877B", mb: 1.8 }}>
              Pick any extra items to include with {product.name}.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.5,
                mb: 2.5
              }}
            >
              {profile.addons.map((addon) => {
                const checked = customization.selectedAddons.includes(addon.id);
                return (
                  <Box
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      p: 1.3,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      backgroundColor: checked ? "#F5F3ED" : "#FFFFFF",
                      border: checked
                        ? "1.5px solid #C47A5A"
                        : "1px solid #D1DAD5"
                    }}
                  >
                    <Checkbox
                      checked={checked}
                      size="small"
                      sx={{
                        p: 0.3,
                        color: "#71877B",
                        "&.Mui-checked": { color: "#C47A5A" }
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 1
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: "bold",
                            color: "#202C39"
                          }}
                        >
                          {addon.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 12.5,
                            fontWeight: "bold",
                            color: "#C47A5A",
                            whiteSpace: "nowrap"
                          }}
                        >
                          +₹{addon.price}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: 11.5, color: "#46515A", mt: 0.3 }}>
                        {addon.description}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 1.2
              }}
            >
              Name or Note
            </Typography>

            <Stack spacing={1.8}>
              <TextField
                fullWidth
                size="small"
                label="Name / initials on product"
                value={customization.engravingText}
                onChange={(e) =>
                  setCustomization((prev) => ({
                    ...prev,
                    engravingText: e.target.value.slice(0, 32)
                  }))
                }
                placeholder="e.g. Priya"
                helperText={`${customization.engravingText.length}/32`}
              />

              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Any other note"
                value={customization.notes}
                onChange={(e) =>
                  setCustomization((prev) => ({
                    ...prev,
                    notes: e.target.value
                  }))
                }
                placeholder="Write any colour, photo, or gift message here..."
              />
            </Stack>
          </Box>
        )}

        {/* Action buttons */}
        <Divider sx={{ my: 2.5, borderColor: "#E2E9E2" }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 1.5,
            justifyContent: "flex-end",
            flexWrap: "wrap"
          }}
        >
          {onCancel && (
            <Button
              variant="outlined"
              onClick={onCancel}
              sx={{
                borderColor: "#71877B",
                color: "#202C39",
                fontWeight: "bold"
              }}
            >
              Cancel
            </Button>
          )}

          {showFavouriteButton && onSaveToFavourites && (
            <Button
              variant="outlined"
              onClick={() => onSaveToFavourites(customization)}
              sx={{
                borderColor: "#C47A5A",
                color: "#C47A5A",
                fontWeight: "bold",
                "&:hover": {
                  borderColor: "#202C39",
                  backgroundColor: "#F5F3ED"
                }
              }}
            >
              Save to Favourites
            </Button>
          )}

          <Button
            variant="contained"
            onClick={() => onSaveToCart(customization, breakdown)}
            sx={{
              backgroundColor: "#C47A5A",
              color: "#FFFFFF",
              fontWeight: "bold",
              px: 3,
              py: 1.1,
              "&:hover": { backgroundColor: "#202C39" }
            }}
          >
            {saveLabel} (₹{breakdown.finalPrice})
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

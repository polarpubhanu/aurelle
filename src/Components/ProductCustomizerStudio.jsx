import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  TextField,
  Chip,
  Stack,
  Checkbox,
  Divider,
  Alert,
  IconButton,
  MenuItem,
  Tooltip
} from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import DeleteIcon from "@mui/icons-material/Delete";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import ColorizeIcon from "@mui/icons-material/Colorize";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import {
  CUSTOM_ADDONS,
  CUSTOM_COLOR_FEE,
  FINISH_OPTIONS,
  PHOTO_PLACEMENTS,
  PHOTO_PRINT_FEE_PER_PART,
  PRESET_COLORS,
  calculateCustomizationBreakdown,
  createDefaultCustomization,
  getAsset,
  getPartsForCategory,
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

function cloneCustomization(initial, category) {
  const base = createDefaultCustomization(category);
  if (!initial) return base;
  return {
    partColors: { ...base.partColors, ...(initial.partColors || {}) },
    partPhotos: { ...(initial.partPhotos || {}) },
    finish: initial.finish || base.finish,
    selectedAddons: [...(initial.selectedAddons || [])],
    engravingText: initial.engravingText || "",
    notes: initial.notes || ""
  };
}

// Live layered CSS mockup of the product updating with chosen part colours & photos
function LiveProductMockup({ product, category, customization, parts }) {
  const finishObj =
    FINISH_OPTIONS.find((f) => f.id === customization.finish) ||
    FINISH_OPTIONS[0];

  const getColor = (partId, fallback) =>
    customization.partColors?.[partId]?.hex || fallback;
  const getPhoto = (partId) => customization.partPhotos?.[partId]?.dataUrl || "";

  const isMakeup = category === "Makeup";
  const isFragrance = category === "Fragrance";

  const capColor = isMakeup
    ? getColor("collar", "#D4AF37")
    : getColor("cap", "#202C39");
  const bodyColor = isMakeup
    ? getColor("case", "#202C39")
    : isFragrance
    ? getColor("bottle", "#E2E9E2")
    : getColor("body", "#F5F3ED");
  const shadeColor = isMakeup ? getColor("shade", "#C47A5A") : null;
  const labelColor = getColor("label", "#E2E9E2");
  const boxColor = getColor("box", "#C47A5A");

  const labelPhoto = getPhoto("label");
  const bodyPhoto = getPhoto(isMakeup ? "case" : isFragrance ? "bottle" : "body");
  const boxPhoto = getPhoto(isMakeup ? "collar" : "box");
  const capPhoto = getPhoto("cap");

  const finishFilter =
    customization.finish === "glossy"
      ? "inset 6px 0 12px rgba(255,255,255,0.45), inset -6px 0 10px rgba(0,0,0,0.12)"
      : customization.finish === "frosted"
      ? "inset 0 0 18px rgba(255,255,255,0.65)"
      : customization.finish === "metallic"
      ? "inset 8px 0 14px rgba(255,255,255,0.5), inset -8px 0 16px rgba(0,0,0,0.28)"
      : customization.finish === "shimmer"
      ? "inset 0 0 16px rgba(255,255,255,0.7), 0 0 12px rgba(212,175,55,0.35)"
      : "inset 0 -8px 12px rgba(0,0,0,0.08)";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 2.5,
        py: 2.5,
        px: 2,
        borderRadius: 2.5,
        background:
          "radial-gradient(circle at 50% 25%, #FFFFFF 0%, #EFECE4 100%)",
        border: "1px solid #D1DAD5",
        position: "relative",
        minHeight: 195
      }}
    >
      <Chip
        size="small"
        label={`${finishObj.label} Preview`}
        sx={{
          position: "absolute",
          top: 8,
          left: 8,
          height: 20,
          fontSize: 10,
          fontWeight: "bold",
          backgroundColor: "#202C39",
          color: "#FFFFFF"
        }}
      />

      {/* Gift box / sleeve preview */}
      {!isMakeup && (
        <Box
          sx={{
            width: 56,
            height: 112,
            borderRadius: "6px",
            backgroundColor: boxColor,
            backgroundImage: boxPhoto ? `url(${boxPhoto})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            border: "1px solid rgba(32,44,57,0.2)",
            boxShadow: `0 6px 14px rgba(32,44,57,0.18), ${finishFilter}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            pb: 0.8,
            position: "relative",
            overflow: "hidden"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 18,
              backgroundColor: "rgba(0,0,0,0.12)",
              borderBottom: "1px solid rgba(255,255,255,0.35)"
            }}
          />
          {!boxPhoto && (
            <Typography
              sx={{
                fontSize: 7.5,
                fontWeight: "bold",
                letterSpacing: 1,
                color: isDarkColor(boxColor) ? "#FFFFFF" : "#202C39",
                textTransform: "uppercase"
              }}
            >
              BOX
            </Typography>
          )}
        </Box>
      )}

      {/* Main Bottle / Lipstick / Tube Mockup */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        {/* Shade bullet (for Makeup) or Cap/Atomizer */}
        {isMakeup ? (
          <>
            <Box
              sx={{
                width: 34,
                height: 36,
                borderRadius: "18px 18px 2px 2px",
                backgroundColor: shadeColor,
                boxShadow: `0 3px 10px rgba(0,0,0,0.2), ${finishFilter}`,
                transform: "skewY(-8deg)",
                mb: "-4px",
                zIndex: 2,
                border: "1px solid rgba(0,0,0,0.1)"
              }}
            />
            <Box
              sx={{
                width: 44,
                height: 18,
                backgroundColor: capColor,
                backgroundImage: boxPhoto ? `url(${boxPhoto})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "3px 3px 0 0",
                boxShadow: finishFilter,
                zIndex: 1
              }}
            />
          </>
        ) : (
          <Box
            sx={{
              width: isFragrance ? 36 : 42,
              height: isFragrance ? 32 : 28,
              backgroundColor: capColor,
              backgroundImage: capPhoto ? `url(${capPhoto})` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: isFragrance ? "4px" : "8px 8px 2px 2px",
              boxShadow: `0 3px 8px rgba(0,0,0,0.2), ${finishFilter}`,
              border: "1px solid rgba(32,44,57,0.18)"
            }}
          />
        )}

        {/* Body */}
        <Box
          sx={{
            width: isFragrance ? 88 : isMakeup ? 48 : 78,
            height: isFragrance ? 100 : isMakeup ? 92 : 112,
            borderRadius: isFragrance
              ? "10px"
              : isMakeup
              ? "4px 4px 8px 8px"
              : "14px 14px 10px 10px",
            backgroundColor: bodyColor,
            backgroundImage: bodyPhoto ? `url(${bodyPhoto})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            border: "1px solid rgba(32,44,57,0.22)",
            boxShadow: `0 8px 20px rgba(32,44,57,0.22), ${finishFilter}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Label Panel */}
          <Box
            sx={{
              width: isMakeup ? "86%" : "82%",
              height: isMakeup ? 54 : 58,
              borderRadius: isFragrance ? "4px" : "6px",
              backgroundColor: labelColor,
              backgroundImage: labelPhoto ? `url(${labelPhoto})` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
              border: "1px solid rgba(32,44,57,0.18)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 0.4,
              textAlign: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.08)"
            }}
          >
            {labelPhoto ? (
              customization.partPhotos?.label?.caption ? (
                <Typography
                  sx={{
                    fontSize: 7,
                    fontWeight: "bold",
                    color: "#FFFFFF",
                    backgroundColor: "rgba(32,44,57,0.7)",
                    px: 0.5,
                    borderRadius: 0.5,
                    maxWidth: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}
                >
                  {customization.partPhotos.label.caption}
                </Typography>
              ) : null
            ) : (
              <>
                <Typography
                  sx={{
                    fontFamily: "Georgia, serif",
                    fontSize: 7,
                    fontWeight: "bold",
                    letterSpacing: 1,
                    color: isDarkColor(labelColor) ? "#FFFFFF" : "#202C39"
                  }}
                >
                  AURELLE
                </Typography>
                <Typography
                  sx={{
                    fontSize: 6.2,
                    color: isDarkColor(labelColor) ? "#E2E9E2" : "#46515A",
                    maxWidth: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}
                >
                  {(customization.engravingText || "").trim() ||
                    product.name.split(" ")[0]}
                </Typography>
              </>
            )}
          </Box>

          {/* Subtle glass shine line */}
          <Box
            sx={{
              position: "absolute",
              top: 6,
              left: 7,
              bottom: 8,
              width: 5,
              borderRadius: 3,
              backgroundColor: "rgba(255,255,255,0.28)",
              pointerEvents: "none"
            }}
          />
        </Box>
      </Box>

      {/* Product Reference Thumbnail */}
      <Box sx={{ textAlign: "center" }}>
        <Box
          component="img"
          src={getAsset(product.image)}
          alt={product.name}
          sx={{
            width: 58,
            height: 76,
            borderRadius: 1.5,
            objectFit: "cover",
            border: "2px solid #FFFFFF",
            boxShadow: "0 4px 10px rgba(32,44,57,0.16)"
          }}
        />
        <Typography sx={{ fontSize: 9, color: "#71877B", mt: 0.4 }}>
          Original
        </Typography>
      </Box>
    </Box>
  );
}

export default function ProductCustomizerStudio({
  product,
  initialCustomization = null,
  onSaveToCart,
  onSaveToFavourites,
  saveLabel = "Add Customized to Cart",
  onCancel,
  showFavouriteButton = true
}) {
  const category = normalizeCategory(product?.category);
  const parts = useMemo(() => getPartsForCategory(category), [category]);
  const basePrice = Number(product?.basePrice ?? product?.price) || 0;

  const [activeTab, setActiveTab] = useState(0);
  const [selectedPartId, setSelectedPartId] = useState(parts[0]?.id || "body");
  const [customization, setCustomization] = useState(() =>
    cloneCustomization(initialCustomization, category)
  );
  const [customHexDraft, setCustomHexDraft] = useState("#B76E79");
  const [customNameDraft, setCustomNameDraft] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef(null);

  // Sync state when switching products in Customize page or reopening modal
  useEffect(() => {
    const newParts = getPartsForCategory(category);
    setCustomization(cloneCustomization(initialCustomization, category));
    setSelectedPartId(newParts[0]?.id || "body");
    setUploadError("");
    setCustomNameDraft("");
    setCustomHexDraft("#B76E79");
  }, [product?.name, category, initialCustomization]);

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
    () => calculateCustomizationBreakdown(basePrice, customization, category),
    [basePrice, customization, category]
  );

  // Keep draft inputs in sync when user changes selected part
  useEffect(() => {
    if (currentPartColor?.isCustom) {
      setCustomHexDraft(currentPartColor.hex);
      setCustomNameDraft(currentPartColor.name || "");
    } else if (currentPartColor?.hex) {
      setCustomHexDraft(currentPartColor.hex);
      setCustomNameDraft("");
    }
  }, [selectedPartId, currentPartColor?.hex, currentPartColor?.isCustom, currentPartColor?.name]);

  // Select a preset color for the current part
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

  // Apply an unlisted custom color (picker / hex / custom shade name)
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
          name: trimmedName || `Custom (${normalizedHex.toUpperCase()})`,
          isCustom: true
        }
      }
    }));
  }

  // Handle uploading a photo for the currently selected part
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

  function resetAll() {
    setCustomization(createDefaultCustomization(category));
    setUploadError("");
    setCustomNameDraft("");
  }

  const uploadedPhotoEntries = parts
    .map((part) => {
      const photo = customization.partPhotos?.[part.id];
      return photo?.dataUrl ? { part, photo } : null;
    })
    .filter(Boolean);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "330px 1fr" },
        gap: 3,
        alignItems: "start"
      }}
    >
      {/* LEFT: LIVE PREVIEW & PRICE SUMMARY */}
      <Box
        sx={{
          backgroundColor: "#F5F3ED",
          borderRadius: 3,
          p: 2,
          border: "1px solid #D1DAD5",
          position: { md: "sticky" },
          top: { md: 16 }
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{ mb: 1.2 }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 10.5,
                fontWeight: "bold",
                letterSpacing: 1,
                color: "#71877B",
                textTransform: "uppercase"
              }}
            >
              {category} • Live Studio
            </Typography>
            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: 19,
                fontWeight: "bold",
                color: "#202C39",
                lineHeight: 1.2
              }}
            >
              {product.name}
            </Typography>
          </Box>
          <Tooltip title="Reset all customizations">
            <IconButton
              size="small"
              onClick={resetAll}
              sx={{ color: "#71877B", "&:hover": { color: "#C47A5A" } }}
            >
              <RestartAltIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>

        <LiveProductMockup
          product={product}
          category={category}
          customization={customization}
          parts={parts}
        />

        {/* Selected Part Colour Swatches Summary */}
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: "bold",
            color: "#202C39",
            mt: 2,
            mb: 0.8,
            letterSpacing: 0.5
          }}
        >
          PARTS &amp; COLOURS
        </Typography>

        <Stack spacing={0.7}>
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
                  justifyContent: "space-between",
                  px: 1.2,
                  py: 0.7,
                  borderRadius: 1.5,
                  cursor: "pointer",
                  backgroundColor: isSelected ? "#FFFFFF" : "transparent",
                  border: isSelected
                    ? "1.5px solid #C47A5A"
                    : "1px solid #E2E9E2",
                  transition: "0.2s",
                  "&:hover": { backgroundColor: "#FFFFFF" }
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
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
                  <Box>
                    <Typography
                      sx={{ fontSize: 12, fontWeight: "bold", color: "#202C39" }}
                    >
                      {part.label}
                    </Typography>
                    <Typography sx={{ fontSize: 10.5, color: "#71877B" }}>
                      {c.name} {c.isCustom ? "• Custom" : ""}
                    </Typography>
                  </Box>
                </Stack>
                {hasPhoto && (
                  <PhotoCameraIcon sx={{ fontSize: 15, color: "#C47A5A" }} />
                )}
              </Box>
            );
          })}
        </Stack>

        {/* Uploaded Photos Mini Strip */}
        {uploadedPhotoEntries.length > 0 && (
          <Box sx={{ mt: 1.8 }}>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: "bold",
                color: "#202C39",
                mb: 0.7
              }}
            >
              ATTACHED PART PHOTOS ({uploadedPhotoEntries.length})
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {uploadedPhotoEntries.map(({ part, photo }) => (
                <Box
                  key={part.id}
                  sx={{
                    position: "relative",
                    width: 48,
                    height: 48,
                    borderRadius: 1.5,
                    overflow: "hidden",
                    border: "1.5px solid #C47A5A"
                  }}
                  title={`${part.label}: ${photo.fileName}`}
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
                      top: -2,
                      right: -2,
                      p: 0.2,
                      backgroundColor: "rgba(32,44,57,0.85)",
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

        <Divider sx={{ my: 1.8, borderColor: "#D1DAD5" }} />

        {/* Live Price Breakdown */}
        <Stack spacing={0.6}>
          <Stack direction="row" justifyContent="space-between">
            <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
              Base Product Price
            </Typography>
            <Typography sx={{ fontSize: 12.5, fontWeight: "bold" }}>
              ₹{breakdown.basePrice}
            </Typography>
          </Stack>
          {breakdown.customColorFee > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                Custom Unlisted Shade
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#C47A5A" }}>
                +₹{breakdown.customColorFee}
              </Typography>
            </Stack>
          )}
          {breakdown.photoFee > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                Photo Print ({breakdown.photoCount} part
                {breakdown.photoCount > 1 ? "s" : ""})
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#C47A5A" }}>
                +₹{breakdown.photoFee}
              </Typography>
            </Stack>
          )}
          {breakdown.finishFee > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                Special Finish Upgrade
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#C47A5A" }}>
                +₹{breakdown.finishFee}
              </Typography>
            </Stack>
          )}
          {breakdown.addonsTotal > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
                Extra Add-Ons ({customization.selectedAddons.length})
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#C47A5A" }}>
                +₹{breakdown.addonsTotal}
              </Typography>
            </Stack>
          )}
          <Divider sx={{ my: 0.6, borderColor: "#D1DAD5" }} />
          <Stack direction="row" justifyContent="space-between">
            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                fontSize: 16,
                color: "#202C39"
              }}
            >
              Total Price
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 18,
                color: "#C47A5A"
              }}
            >
              ₹{breakdown.finalPrice}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      {/* RIGHT: INTERACTIVE CUSTOMIZER TABS */}
      <Box>
        <Tabs
          value={activeTab}
          onChange={(_, next) => setActiveTab(next)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 2,
            borderBottom: "2px solid #E2E9E2",
            "& .MuiTab-root": {
              fontFamily: "Georgia, serif",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: 14,
              color: "#46515A"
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
          <Tab
            icon={<PaletteIcon fontSize="small" />}
            iconPosition="start"
            label="1. Colours & Parts"
          />
          <Tab
            icon={<PhotoCameraIcon fontSize="small" />}
            iconPosition="start"
            label={`2. Photos on Parts (${uploadedPhotoEntries.length})`}
          />
          <Tab
            icon={<CardGiftcardIcon fontSize="small" />}
            iconPosition="start"
            label={`3. Add-Ons & Extras (${customization.selectedAddons.length})`}
          />
        </Tabs>

        {/* PART SELECTOR PILLS (shared between Colours & Photos tabs) */}
        {activeTab < 2 && (
          <Box sx={{ mb: 2.2 }}>
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: "bold",
                color: "#71877B",
                textTransform: "uppercase",
                letterSpacing: 0.7,
                mb: 0.8
              }}
            >
              Select Part to Customize:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {parts.map((part) => {
                const isSelected = part.id === selectedPartId;
                const partColor = customization.partColors?.[part.id]?.hex;
                const hasPhoto = Boolean(
                  customization.partPhotos?.[part.id]?.dataUrl
                );

                return (
                  <Chip
                    key={part.id}
                    onClick={() => setSelectedPartId(part.id)}
                    label={
                      <Stack direction="row" spacing={0.7} alignItems="center">
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            bgcolor: partColor || part.defaultHex,
                            border: "1px solid rgba(32,44,57,0.35)"
                          }}
                        />
                        <span>{part.label}</span>
                        {hasPhoto && (
                          <PhotoCameraIcon
                            sx={{
                              fontSize: 13,
                              color: isSelected ? "#FFFFFF" : "#C47A5A"
                            }}
                          />
                        )}
                      </Stack>
                    }
                    sx={{
                      cursor: "pointer",
                      fontWeight: "bold",
                      py: 2,
                      backgroundColor: isSelected ? "#202C39" : "#F5F3ED",
                      color: isSelected ? "#FFFFFF" : "#202C39",
                      border: isSelected
                        ? "1.5px solid #202C39"
                        : "1px solid #D1DAD5",
                      "&:hover": {
                        backgroundColor: isSelected ? "#202C39" : "#E2E9E2"
                      }
                    }}
                  />
                );
              })}
            </Stack>
            <Typography sx={{ fontSize: 12.5, color: "#71877B", mt: 0.8 }}>
              {currentPart.hint}
            </Typography>
          </Box>
        )}

        {/* TAB 1: COLOURS & FINISH */}
        {activeTab === 0 && (
          <Box>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 1
              }}
            >
              Preset Palette for {currentPart.label}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))",
                gap: 1,
                mb: 2.5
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
                      gap: 0.9,
                      p: 0.9,
                      borderRadius: 2,
                      cursor: "pointer",
                      backgroundColor: isActive ? "#FDF2EC" : "#FFFFFF",
                      border: isActive
                        ? "2px solid #C47A5A"
                        : "1px solid #D1DAD5",
                      transition: "0.2s",
                      "&:hover": { borderColor: "#71877B" }
                    }}
                  >
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        bgcolor: preset.hex,
                        border: "1px solid rgba(32,44,57,0.25)",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      {isActive && (
                        <CheckCircleIcon
                          sx={{
                            fontSize: 15,
                            color: isDarkColor(preset.hex)
                              ? "#FFFFFF"
                              : "#202C39"
                          }}
                        />
                      )}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: 11.5,
                        fontWeight: isActive ? "bold" : 500,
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

            {/* Unlisted / Custom Color Picker */}
            <Box
              sx={{
                p: 2,
                borderRadius: 2.5,
                backgroundColor: "#F5F3ED",
                border: currentPartColor.isCustom
                  ? "2px solid #C47A5A"
                  : "1.5px dashed #71877B",
                mb: 2.5
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 1 }}
              >
                <ColorizeIcon sx={{ color: "#C47A5A", fontSize: 20 }} />
                <Typography
                  sx={{
                    fontFamily: "Georgia, serif",
                    fontWeight: "bold",
                    fontSize: 15,
                    color: "#202C39"
                  }}
                >
                  Want a Different Colour That&apos;s Not Listed?
                </Typography>
                <Chip
                  size="small"
                  label={`+₹${CUSTOM_COLOR_FEE} flat`}
                  sx={{
                    height: 20,
                    fontSize: 10.5,
                    backgroundColor: "#C47A5A",
                    color: "#FFFFFF",
                    fontWeight: "bold"
                  }}
                />
              </Stack>

              <Typography sx={{ fontSize: 12.5, color: "#46515A", mb: 1.5 }}>
                Pick <strong>any custom shade</strong> using the colour wheel,
                paste a hex code, or type the exact shade name you want for{" "}
                <strong>{currentPart.label}</strong>.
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
                    py: 0.7,
                    borderRadius: 1.5,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D1DAD5"
                  }}
                >
                  <Box
                    component="input"
                    type="color"
                    value={isHexColor(customHexDraft) ? customHexDraft : "#B76E79"}
                    onChange={(e) => {
                      setCustomHexDraft(e.target.value);
                      applyCustomColor(e.target.value, customNameDraft);
                    }}
                    sx={{
                      width: 34,
                      height: 30,
                      border: "none",
                      p: 0,
                      background: "transparent",
                      cursor: "pointer"
                    }}
                  />
                  <Typography sx={{ fontSize: 12, fontWeight: "bold" }}>
                    Pick Shade
                  </Typography>
                </Box>

                <TextField
                  size="small"
                  label="Hex Code"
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
                  label="Custom Colour Name (optional)"
                  value={customNameDraft}
                  onChange={(e) => setCustomNameDraft(e.target.value)}
                  placeholder="e.g., Sunset Lilac, Pastel Mint"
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
                    whiteSpace: "nowrap",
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
                    mt: 1
                  }}
                >
                  ✓ Custom shade applied: {currentPartColor.name} (
                  {currentPartColor.hex})
                </Typography>
              )}
            </Box>

            {/* Surface Finish Selector */}
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 1
              }}
            >
              Product Finish
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: 1.2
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
                      p: 1.2,
                      borderRadius: 2,
                      cursor: "pointer",
                      backgroundColor: selected ? "#202C39" : "#FFFFFF",
                      color: selected ? "#FFFFFF" : "#202C39",
                      border: selected
                        ? "1.5px solid #202C39"
                        : "1px solid #D1DAD5",
                      transition: "0.2s",
                      "&:hover": {
                        borderColor: "#C47A5A"
                      }
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography sx={{ fontWeight: "bold", fontSize: 13 }}>
                        {finish.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 11,
                          fontWeight: "bold",
                          color: selected ? "#E2E9E2" : "#C47A5A"
                        }}
                      >
                        {finish.price === 0 ? "Free" : `+₹${finish.price}`}
                      </Typography>
                    </Stack>
                    <Typography
                      sx={{
                        fontSize: 11,
                        mt: 0.3,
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

        {/* TAB 2: PHOTOS ON PARTS */}
        {activeTab === 1 && (
          <Box>
            <Alert
              severity="info"
              icon={<PhotoCameraIcon fontSize="small" />}
              sx={{
                mb: 2,
                backgroundColor: "#E2E9E2",
                color: "#202C39",
                border: "1px solid #71877B"
              }}
            >
              Add a personal photo, logo, or floral artwork directly onto{" "}
              <strong>{currentPart.label}</strong> (+₹{PHOTO_PRINT_FEE_PER_PART}{" "}
              per customized part). You can add different photos to multiple
              parts!
            </Alert>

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
                borderRadius: 2.5,
                border: currentPartPhoto
                  ? "2px solid #C47A5A"
                  : "2px dashed #71877B",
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
                      width: 120,
                      height: 120,
                      borderRadius: 2,
                      objectFit: "cover",
                      border: "2px solid #FFFFFF",
                      boxShadow: "0 4px 12px rgba(32,44,57,0.18)"
                    }}
                  />
                  <Box sx={{ flex: 1, width: "100%" }}>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        color: "#202C39",
                        fontSize: 15
                      }}
                    >
                      Photo Attached to {currentPart.label}
                    </Typography>
                    <Typography
                      sx={{ fontSize: 12, color: "#71877B", mb: 1.5 }}
                    >
                      File: {currentPartPhoto.fileName}
                    </Typography>

                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1.5}
                      sx={{ mb: 1.5 }}
                    >
                      <TextField
                        select
                        size="small"
                        label="Photo Placement"
                        value={currentPartPhoto.placement || "front-panel"}
                        onChange={(e) =>
                          updatePhotoMeta(
                            currentPart.id,
                            "placement",
                            e.target.value
                          )
                        }
                        sx={{ minWidth: 160, backgroundColor: "#FFFFFF" }}
                      >
                        {PHOTO_PLACEMENTS.map((p) => (
                          <MenuItem key={p.id} value={p.id}>
                            {p.label}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        size="small"
                        label="Short Caption on Photo (optional)"
                        value={currentPartPhoto.caption || ""}
                        onChange={(e) =>
                          updatePhotoMeta(
                            currentPart.id,
                            "caption",
                            e.target.value
                          )
                        }
                        placeholder="e.g., For Maya, Happy Birthday"
                        sx={{ flex: 1, backgroundColor: "#FFFFFF" }}
                      />
                    </Stack>

                    <Stack direction="row" spacing={1.2} flexWrap="wrap">
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<UploadFileIcon />}
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        sx={{
                          backgroundColor: "#202C39",
                          "&:hover": { backgroundColor: "#71877B" }
                        }}
                      >
                        Replace Photo
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<DeleteIcon />}
                        onClick={() => removePartPhoto(currentPart.id)}
                        sx={{
                          color: "#C0392B",
                          borderColor: "#C0392B",
                          "&:hover": { backgroundColor: "#FDF2EC" }
                        }}
                      >
                        Remove Photo
                      </Button>
                    </Stack>
                  </Box>
                </Stack>
              ) : (
                <Box sx={{ py: 2 }}>
                  <PhotoCameraIcon
                    sx={{ fontSize: 42, color: "#71877B", mb: 1 }}
                  />
                  <Typography
                    sx={{
                      fontFamily: "Georgia, serif",
                      fontSize: 16,
                      fontWeight: "bold",
                      color: "#202C39",
                      mb: 0.5
                    }}
                  >
                    Upload a Photo for {currentPart.label}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 12.5, color: "#46515A", mb: 2 }}
                  >
                    Supports PNG, JPG, or WEBP. Great for custom gifts, names,
                    event logos, or aesthetic prints.
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<UploadFileIcon />}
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
                    {isUploading ? "Processing..." : "Choose Photo"}
                  </Button>
                </Box>
              )}
            </Box>

            {/* Quick overview of all parts with photos */}
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 13,
                color: "#202C39",
                mt: 2.5,
                mb: 1
              }}
            >
              All Customizable Parts Status
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 1.2
              }}
            >
              {parts.map((part) => {
                const photo = customization.partPhotos?.[part.id];
                return (
                  <Box
                    key={part.id}
                    onClick={() => setSelectedPartId(part.id)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                      p: 1,
                      borderRadius: 2,
                      cursor: "pointer",
                      backgroundColor:
                        part.id === selectedPartId ? "#FDF2EC" : "#FFFFFF",
                      border: photo
                        ? "1.5px solid #C47A5A"
                        : "1px solid #D1DAD5"
                    }}
                  >
                    {photo ? (
                      <Box
                        component="img"
                        src={photo.dataUrl}
                        alt={part.label}
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: 1,
                          objectFit: "cover"
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: 1,
                          bgcolor: "#E2E9E2",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <PhotoCameraIcon
                          sx={{ fontSize: 18, color: "#71877B" }}
                        />
                      </Box>
                    )}
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        sx={{
                          fontSize: 12.5,
                          fontWeight: "bold",
                          color: "#202C39"
                        }}
                      >
                        {part.label}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#71877B" }}>
                        {photo ? "Photo attached" : "Click to add photo"}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {/* TAB 3: ADD-ONS, ENGRAVING & SPECIAL NOTES */}
        {activeTab === 2 && (
          <Box>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 14,
                color: "#202C39",
                mb: 0.6
              }}
            >
              Add Extra Things With Your Customized Product
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "#71877B", mb: 1.5 }}>
              Bundle gift packaging, engraved monograms, photo cards, or travel
              accessories with this item.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 1.2,
                mb: 2.5
              }}
            >
              {CUSTOM_ADDONS.map((addon) => {
                const checked = customization.selectedAddons.includes(addon.id);
                return (
                  <Box
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      p: 1.2,
                      borderRadius: 2,
                      cursor: "pointer",
                      backgroundColor: checked ? "#FDF2EC" : "#FFFFFF",
                      border: checked
                        ? "1.5px solid #C47A5A"
                        : "1px solid #D1DAD5",
                      transition: "0.2s",
                      "&:hover": { borderColor: "#71877B" }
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
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={0.5}
                      >
                        <Typography
                          sx={{
                            fontSize: 12.5,
                            fontWeight: "bold",
                            color: "#202C39"
                          }}
                        >
                          {addon.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 12,
                            fontWeight: "bold",
                            color: "#C47A5A",
                            whiteSpace: "nowrap"
                          }}
                        >
                          +₹{addon.price}
                        </Typography>
                      </Stack>
                      <Typography sx={{ fontSize: 11, color: "#46515A", mt: 0.3 }}>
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
                mb: 1
              }}
            >
              Personal Text &amp; Special Instructions
            </Typography>

            <Stack spacing={1.5}>
              <TextField
                fullWidth
                size="small"
                label="Engraved Name / Label Text / Initials"
                value={customization.engravingText}
                onChange={(e) =>
                  setCustomization((prev) => ({
                    ...prev,
                    engravingText: e.target.value.slice(0, 32)
                  }))
                }
                placeholder="e.g., A. Sharma • Happy Birthday!"
                helperText={`${customization.engravingText.length}/32 characters (shown live on the preview label!)`}
              />

              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Special Requests / Extra Details"
                value={customization.notes}
                onChange={(e) =>
                  setCustomization((prev) => ({
                    ...prev,
                    notes: e.target.value
                  }))
                }
                placeholder="Tell us if you need a specific colour mix, exact photo position, scent/tint preference, or gift message..."
              />
            </Stack>
          </Box>
        )}

        {/* ACTION BAR */}
        <Divider sx={{ my: 2.5, borderColor: "#E2E9E2" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.2}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <AutoAwesomeIcon sx={{ color: "#C47A5A", fontSize: 18 }} />
            <Typography sx={{ fontSize: 12.5, color: "#46515A" }}>
              Every part colour, photo &amp; extra saves with your order.
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.2}
            justifyContent="flex-end"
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
                startIcon={<FavoriteBorderIcon />}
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
                Save Design
              </Button>
            )}

            <Button
              variant="contained"
              startIcon={<ShoppingBagIcon />}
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
              {saveLabel} — ₹{breakdown.finalPrice}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

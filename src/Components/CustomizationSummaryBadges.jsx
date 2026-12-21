import React from "react";
import { Box, Typography, Chip, Stack, Avatar, Tooltip } from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import {
  FINISH_OPTIONS,
  PHOTO_PLACEMENTS,
  getAddonDetails,
  getPartsForCategory
} from "../data/customization";

function getPlacementLabel(id) {
  return PHOTO_PLACEMENTS.find((p) => p.id === id)?.label || "Front Panel";
}

function getFinishLabel(id) {
  return FINISH_OPTIONS.find((f) => f.id === id)?.label || "Matte";
}

export default function CustomizationSummaryBadges({
  customization,
  category,
  compact = false
}) {
  if (!customization) return null;

  const parts = getPartsForCategory(category);
  const changedColors = parts
    .map((part) => {
      const selected = customization.partColors?.[part.id];
      if (!selected) return null;
      const isModified =
        selected.isCustom ||
        selected.hex?.toLowerCase() !== part.defaultHex.toLowerCase();
      return isModified ? { ...part, ...selected } : null;
    })
    .filter(Boolean);

  const uploadedPhotos = parts
    .map((part) => {
      const photo = customization.partPhotos?.[part.id];
      return photo?.dataUrl ? { partLabel: part.label, ...photo } : null;
    })
    .filter(Boolean);

  const addons = getAddonDetails(customization.selectedAddons || []);
  const finishChanged = customization.finish && customization.finish !== "matte";
  const hasEngraving = Boolean((customization.engravingText || "").trim());
  const hasNotes = Boolean((customization.notes || "").trim());

  if (
    changedColors.length === 0 &&
    uploadedPhotos.length === 0 &&
    addons.length === 0 &&
    !finishChanged &&
    !hasEngraving &&
    !hasNotes
  ) {
    return null;
  }

  return (
    <Box
      sx={{
        mt: 1.2,
        p: compact ? 1 : 1.5,
        borderRadius: 2,
        backgroundColor: "#FFFFFF",
        border: "1px dashed #C47A5A"
      }}
    >
      <Stack direction="row" alignItems="center" spacing={0.6} sx={{ mb: 0.8 }}>
        <AutoAwesomeIcon sx={{ fontSize: 14, color: "#C47A5A" }} />
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: "bold",
            letterSpacing: 0.8,
            color: "#C47A5A",
            textTransform: "uppercase"
          }}
        >
          Customized Design
        </Typography>
        {finishChanged && (
          <Chip
            size="small"
            label={`${getFinishLabel(customization.finish)} Finish`}
            sx={{
              height: 18,
              fontSize: 10,
              backgroundColor: "#E2E9E2",
              color: "#202C39",
              fontWeight: "bold"
            }}
          />
        )}
      </Stack>

      {/* Custom Part Colours */}
      {changedColors.length > 0 && (
        <Box sx={{ mb: uploadedPhotos.length || addons.length ? 1 : 0 }}>
          <Stack
            direction="row"
            spacing={0.8}
            flexWrap="wrap"
            useFlexGap
            alignItems="center"
          >
            <PaletteIcon sx={{ fontSize: 14, color: "#71877B" }} />
            {changedColors.map((entry) => (
              <Tooltip
                key={entry.id}
                title={`${entry.label}: ${entry.name || entry.hex} (${entry.hex})${
                  entry.isCustom ? " • Custom Shade" : ""
                }`}
              >
                <Chip
                  size="small"
                  avatar={
                    <Avatar
                      sx={{
                        bgcolor: entry.hex,
                        border: "1px solid rgba(32,44,57,0.25)",
                        width: 14,
                        height: 14
                      }}
                    >
                      {" "}
                    </Avatar>
                  }
                  label={`${entry.label.split(" / ")[0]}: ${
                    entry.name || entry.hex
                  }${entry.isCustom ? " ★" : ""}`}
                  sx={{
                    height: 22,
                    fontSize: 11,
                    backgroundColor: entry.isCustom ? "#FDF2EC" : "#F5F3ED",
                    border: entry.isCustom
                      ? "1px solid #C47A5A"
                      : "1px solid #D1DAD5",
                    color: "#202C39"
                  }}
                />
              </Tooltip>
            ))}
          </Stack>
        </Box>
      )}

      {/* Uploaded Part Photos */}
      {uploadedPhotos.length > 0 && (
        <Box sx={{ mb: addons.length || hasEngraving || hasNotes ? 1 : 0 }}>
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            alignItems="center"
          >
            <PhotoCameraIcon sx={{ fontSize: 14, color: "#71877B" }} />
            {uploadedPhotos.map((photo, idx) => (
              <Box
                key={`${photo.partLabel}-${idx}`}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.7,
                  p: 0.4,
                  pr: 1,
                  borderRadius: 1.5,
                  backgroundColor: "#F5F3ED",
                  border: "1px solid #D1DAD5"
                }}
              >
                <Box
                  component="img"
                  src={photo.dataUrl}
                  alt={photo.partLabel}
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: 1,
                    objectFit: "cover",
                    border: "1px solid #C47A5A"
                  }}
                />
                <Box sx={{ lineHeight: 1.2 }}>
                  <Typography
                    sx={{ fontSize: 10.5, fontWeight: "bold", color: "#202C39" }}
                  >
                    {photo.partLabel.split(" / ")[0]}
                  </Typography>
                  {!compact && (
                    <Typography sx={{ fontSize: 9.5, color: "#71877B" }}>
                      {getPlacementLabel(photo.placement)}
                      {photo.caption ? ` • "${photo.caption}"` : ""}
                    </Typography>
                  )}
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Extra Add-Ons */}
      {addons.length > 0 && (
        <Box sx={{ mb: hasEngraving || hasNotes ? 0.8 : 0 }}>
          <Stack
            direction="row"
            spacing={0.6}
            flexWrap="wrap"
            useFlexGap
            alignItems="center"
          >
            <CardGiftcardIcon sx={{ fontSize: 14, color: "#71877B" }} />
            {addons.map((addon) => (
              <Chip
                key={addon.id}
                size="small"
                label={`${addon.label} (+₹${addon.price})`}
                sx={{
                  height: 20,
                  fontSize: 10.5,
                  backgroundColor: "#E2E9E2",
                  color: "#202C39"
                }}
              />
            ))}
          </Stack>
        </Box>
      )}

      {/* Engraving */}
      {hasEngraving && (
        <Typography
          sx={{
            fontSize: 11.5,
            color: "#202C39",
            mt: 0.4
          }}
        >
          <strong>Engraving:</strong> "{customization.engravingText.trim()}"
        </Typography>
      )}

      {/* Custom Notes */}
      {hasNotes && !compact && (
        <Typography
          sx={{
            fontSize: 11.5,
            color: "#46515A",
            fontStyle: "italic",
            mt: 0.3
          }}
        >
          <strong>Note:</strong> {customization.notes.trim()}
        </Typography>
      )}
    </Box>
  );
}

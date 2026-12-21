import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Stack,
  Box
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ProductCustomizerStudio from "./ProductCustomizerStudio";
import { useShop } from "../Context/ShopContext";

export default function ProductCustomizerModal({
  open,
  onClose,
  product,
  initialCustomization = null,
  mode = "create",
  onConfirm
}) {
  const { addToCart, toggleFavourite } = useShop();

  if (!product) return null;

  function handleSaveToCart(customization, breakdown) {
    if (onConfirm) {
      onConfirm(customization, breakdown);
    } else {
      addToCart(product, customization, 1);
    }
    onClose();
  }

  function handleSaveToFavourites(customization) {
    toggleFavourite(product, customization);
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      scroll="paper"
      PaperProps={{
        sx: {
          borderRadius: 2,
          overflow: "hidden",
          backgroundColor: "#FFFFFF"
        }
      }}
    >
      <DialogTitle
        sx={{
          backgroundColor: "#202C39",
          color: "#FFFFFF",
          py: 2,
          px: 3
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: { xs: 17, sm: 21 },
                fontWeight: "bold",
                lineHeight: 1.2
              }}
            >
              {mode === "edit" ? "Edit Custom Options" : "Customize Product"}
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "#D1DAD5" }}>
              Choose colours, add photos, and pick extra items
            </Typography>
          </Box>

          <IconButton onClick={onClose} sx={{ color: "#FFFFFF" }}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2, md: 3 }, mt: 1 }}>
        <ProductCustomizerStudio
          product={product}
          initialCustomization={initialCustomization}
          onSaveToCart={handleSaveToCart}
          onSaveToFavourites={handleSaveToFavourites}
          onCancel={onClose}
          saveLabel={mode === "edit" ? "Save Changes" : "Add to Cart"}
          showFavouriteButton={mode !== "edit"}
        />
      </DialogContent>
    </Dialog>
  );
}

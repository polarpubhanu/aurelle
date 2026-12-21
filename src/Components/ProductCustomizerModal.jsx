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
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ProductCustomizerStudio from "./ProductCustomizerStudio";
import { useShop } from "../Context/ShopContext";

export default function ProductCustomizerModal({
  open,
  onClose,
  product,
  initialCustomization = null,
  mode = "create", // "create" | "edit"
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
          borderRadius: 3,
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
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <AutoAwesomeIcon sx={{ color: "#C47A5A" }} />
            <Box>
              <Typography
                sx={{
                  fontFamily: "Georgia, serif",
                  fontSize: { xs: 17, sm: 21 },
                  fontWeight: "bold",
                  lineHeight: 1.2
                }}
              >
                {mode === "edit"
                  ? "Edit Product Customization"
                  : "Customize Your Product"}
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#D1DAD5" }}>
                Pick custom colours for each part, upload photos on parts, and
                add extras
              </Typography>
            </Box>
          </Stack>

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
          saveLabel={
            mode === "edit" ? "Save Changes" : "Add Customized to Cart"
          }
          showFavouriteButton={mode !== "edit"}
        />
      </DialogContent>
    </Dialog>
  );
}

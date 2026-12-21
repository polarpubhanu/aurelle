import React, { useState } from "react";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  IconButton,
  Stack
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { useShop } from "../Context/ShopContext";
import ProductCustomizerModal from "./ProductCustomizerModal";

function ProductCard({ product }) {
  const { addToCart, isFavourite, toggleFavourite } = useShop();
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const favActive = isFavourite(product);

  return (
    <>
      <Card
        sx={{
          height: "100%",
          borderRadius: 3,
          position: "relative",
          overflow: "hidden",
          boxShadow: 3,
          transition: "0.3s",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: 6
          }
        }}
      >
        <IconButton
          onClick={() => toggleFavourite(product)}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 1,
            backgroundColor: "white"
          }}
        >
          {favActive ? (
            <FavoriteIcon color="error" />
          ) : (
            <FavoriteBorderIcon />
          )}
        </IconButton>

        <CardMedia
          component="img"
          height="240"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: "cover" }}
        />

        <CardContent>
          <Typography variant="overline">{product.category}</Typography>

          <Typography variant="h6" fontWeight="bold">
            {product.name}
          </Typography>

          <Typography
            variant="h6"
            sx={{ color: "#C47A5A", fontWeight: "bold", my: 1 }}
          >
            ₹{product.price}
          </Typography>

          <Typography variant="body2" sx={{ mb: 2 }}>
            {product.description}
          </Typography>

          <Stack spacing={1}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => addToCart(product)}
              sx={{
                backgroundColor: "#202C39",
                "&:hover": {
                  backgroundColor: "#71877B"
                }
              }}
            >
              Add to Cart
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<AutoAwesomeIcon fontSize="small" />}
              onClick={() => setCustomizeOpen(true)}
              sx={{
                borderColor: "#C47A5A",
                color: "#C47A5A",
                fontWeight: "bold",
                "&:hover": {
                  borderColor: "#202C39",
                  backgroundColor: "#F5F3ED",
                  color: "#202C39"
                }
              }}
            >
              Customize
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <ProductCustomizerModal
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        product={product}
      />
    </>
  );
}

export default ProductCard;

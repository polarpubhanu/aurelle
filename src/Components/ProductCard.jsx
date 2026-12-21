
import React from "react";

import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    IconButton
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

import { useShop } from "../Context/ShopContext";

function ProductCard({ product }) {

    const { addToCart, favourites, toggleFavourite } = useShop();

    const isFavourite = favourites.some(
        (item) => item.id === product.id
    );

    return (

        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
                position: "relative",
                overflow: "hidden",
                boxShadow: 3,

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
                {isFavourite
                    ? <FavoriteIcon color="error" />
                    : <FavoriteBorderIcon />
                }
            </IconButton>

            <CardMedia
                component="img"
                height="240"
                image={product.image}
                alt={product.name}
                sx={{ objectFit: "cover" }}
            />

            <CardContent>

                <Typography variant="overline">
                    {product.category}
                </Typography>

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

                <Button
                    fullWidth
                    variant="contained"
                    onClick={() => addToCart(product)}
                    sx={{
                        backgroundColor: "#202C39",
                        "&:hover": {
                            backgroundColor: "#C47A5A"
                        }
                    }}
                >
                    Add to Cart
                </Button>

            </CardContent>

        </Card>

    );
}

export default ProductCard;

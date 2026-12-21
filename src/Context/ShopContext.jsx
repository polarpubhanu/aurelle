
import React, { createContext, useContext, useState } from "react";

const ShopContext = createContext();

export function ShopProvider({ children }) {

    const [cart, setCart] = useState([]);
    const [favourites, setFavourites] = useState([]);

    // Add product to cart
    function addToCart(product) {

        const existingProduct = cart.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {

            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );

        } else {

            setCart([
                ...cart,
                { ...product, quantity: 1 }
            ]);

        }
    }

    // Remove product from cart
    function removeFromCart(id) {

        setCart(cart.filter((item) => item.id !== id));

    }

    // Change quantity
    function changeQuantity(id, amount) {

        setCart(
            cart.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity + amount)
                    }
                    : item
            )
        );

    }

    // Add or remove favourites
    function toggleFavourite(product) {

        const exists = favourites.some(
            (item) => item.id === product.id
        );

        if (exists) {

            setFavourites(
                favourites.filter((item) => item.id !== product.id)
            );

        } else {

            setFavourites([...favourites, product]);

        }
    }

    return (

        <ShopContext.Provider
            value={{
                cart,
                favourites,
                addToCart,
                removeFromCart,
                changeQuantity,
                toggleFavourite
            }}
        >
            {children}
        </ShopContext.Provider>

    );
}

// Custom hook
export function useShop() {

    return useContext(ShopContext);

}

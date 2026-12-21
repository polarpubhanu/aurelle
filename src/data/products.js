
export const products = [
    {
        id: 1,
        name: "Vitamin C Face Serum",
        category: "Skin Care",
        price: 599,
        image: "faceserum'.png",
        description: "A brightening serum for healthy-looking skin."
    },
    {
        id: 2,
        name: "Hydrating Moisturizer",
        category: "Skin Care",
        price: 449,
        image: "moisture.png",
        description: "Daily hydration for soft and smooth skin."
    },
    {
        id: 3,
        name: "Rose Lip Balm",
        category: "Makeup",
        price: 199,
        image: "lipbalm.png",
        description: "A nourishing lip balm with a rosy touch."
    },
    {
        id: 4,
        name: "Glow Face Mask",
        category: "Skin Care",
        price: 399,
        image: "facemask.png",
        description: "A refreshing face mask for your skincare routine."
    },
    {
        id: 5,
        name: "Hydrating Lip Gloss",
        category: "Makeup",
        price: 299,
        image: "lipgloss.png",
        description: "A glossy finish for your everyday look."
    },
    {
        id: 6,
        name: "Daily Moisturizer",
        category: "Skin Care",
        price: 449,
        image: "dailymoist.png",
        description: "Lightweight moisture for everyday use."
    }
];

// Image location in your existing folder
export const getProductImage = (imageName) => {
    return require("../Assets/css/images/" + imageName);
};

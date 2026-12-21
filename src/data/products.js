import { CATALOG_PRODUCTS, getAsset } from "./customization";

export const products = CATALOG_PRODUCTS;

// Image location in your existing Assets folder
export const getProductImage = (imageName) => getAsset(imageName);

import { products } from "./products";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const getProducts = async () => {
  await wait(700);
  return products;
};

export const getProductsByCategory = async (categoryId) => {
  await wait(700);
  return products.filter((p) => p.category === categoryId);
};

export const getProductById = async (itemId) => {
  await wait(700);
  return products.find((p) => p.id === itemId);
};

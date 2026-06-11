const API_URL =
  "https://dummyjson.com/products?limit=200";

export const getProducts = async () => {
  const response = await fetch(API_URL);

  const data = await response.json();

  return data.products;
};

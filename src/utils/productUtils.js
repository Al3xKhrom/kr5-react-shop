import { unitPrice } from "./cartUtils.js";
export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLocaleLowerCase('ru-RU');
  if (!normalizedQuery) return products;

  return products.filter((product) =>
    product.title.toLocaleLowerCase('ru-RU').includes(normalizedQuery)
  );
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') return products;
  return products.filter((product) => product.category === category);
}

export function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => unitPrice(a) - unitPrice(b));
  }
  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => unitPrice(b) - unitPrice(a));
  }
  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
  return productsCopy;
}

export function getPreparedProducts(products, query, category, sortType) {
  let result = [...products];
  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProducts(result, sortType);
  return result;
}

export const categoryLabels = { audio: 'Аудио', console: 'Игровые консоли', accessory: 'Аксессуары' };

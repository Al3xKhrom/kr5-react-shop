const base = import.meta.env?.BASE_URL || '/';
export const PRODUCTS_URL = `${base}products.json`;
export const productImage = (image) => `${base}${image.replace(/^\/+/, '')}`;
export async function getProducts(options = {}) {
  const response = await fetch(PRODUCTS_URL, options);
  if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data) || data.some(p => !p || !Number.isInteger(p.id) || typeof p.title !== 'string' || typeof p.category !== 'string' || typeof p.price !== 'number' || !Number.isFinite(p.price) || p.price < 0 || typeof p.image !== 'string' || typeof p.description !== 'string' || typeof p.isAvailable !== 'boolean' || !Number.isFinite(p.rating) || !Number.isFinite(p.discountPercent) || p.discountPercent < 0 || p.discountPercent > 100) || new Set(data.map(p => p.id)).size !== data.length) {
    throw new Error('Некорректный формат данных каталога.');
  }
  return data;
}
export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  return products.find(product => String(product.id) === String(productId)) || null;
}

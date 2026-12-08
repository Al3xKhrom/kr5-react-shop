export const PROMO_CODE = 'STUDENT10';
export const money = (value) => `${value.toLocaleString('ru-RU')} руб.`;
export const unitPrice = (product) => Math.round(product.price * (100 - (product.discountPercent || 0)) / 100);
export function normalizeCart(value) {
  if (!Array.isArray(value)) return [];
  const unique = new Map();
  for (const item of value) {
    if (Number.isInteger(item?.id) && item.id > 0 && Number.isInteger(item.quantity) && item.quantity > 0) {
      unique.set(item.id, Math.min(99, (unique.get(item.id) || 0) + item.quantity));
    }
  }
  return Array.from(unique, ([id, quantity]) => ({ id, quantity }));
}
export function addItem(cart, product) {
  if (!product.isAvailable) return cart;
  const existing = cart.find(item => item.id === product.id);
  return existing ? cart.map(item => item.id === product.id ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item) : [...cart, { id: product.id, quantity: 1 }];
}
export function changeQuantity(cart, id, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return cart;
  return cart.map(item => item.id === id ? { ...item, quantity } : item);
}
export function getCartSummary(cart, products, promo) {
  const lines = cart.map(item => ({ ...item, product: products.find(p => p.id === item.id) }));
  const valid = lines.filter(line => line.product?.isAvailable);
  const original = valid.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const subtotal = valid.reduce((sum, line) => sum + unitPrice(line.product) * line.quantity, 0);
  const promoDiscount = promo === PROMO_CODE ? Math.round(subtotal * 0.1) : 0;
  return { lines, original, subtotal, itemDiscount: original - subtotal, promoDiscount, total: subtotal - promoDiscount, canOrder: lines.length > 0 && valid.length === lines.length };
}

import { useState, useEffect } from 'react';
import { addItem, changeQuantity, normalizeCart, PROMO_CODE } from '../utils/cartUtils.js';
import { readStorage, writeStorage } from '../utils/storage.js';
const prefix = 'kr5-react-shop-';
export function useShop() {
  const [cart, setCart] = useState(() => normalizeCart(readStorage(prefix + 'cart', [])));
  const [favorites, setFavorites] = useState(() => {
    const saved = readStorage(prefix + 'favorites', []);
    return Array.isArray(saved) ? [...new Set(saved.filter(id => Number.isInteger(id) && id > 0))] : [];
  });
  const [promo, setPromo] = useState(() => readStorage(prefix + 'promo', '') === PROMO_CODE ? PROMO_CODE : '');
  const [notice, setNotice] = useState('');
  useEffect(() => writeStorage(prefix + 'cart', cart), [cart]);
  useEffect(() => writeStorage(prefix + 'favorites', favorites), [favorites]);
  useEffect(() => writeStorage(prefix + 'promo', promo), [promo]);
  function addToCart(product) {
    if (!product.isAvailable) return;
    if (cart.find(item => item.id === product.id)?.quantity === 99) { setNotice('Максимум 99 единиц товара.'); return; }
    setCart(previous => addItem(previous, product));
    setNotice(`В корзину: ${product.title}`);
  }
  function toggleFavorite(id) { setFavorites(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id]); }
  function removeItem(id) { setCart(previous => previous.filter(item => item.id !== id)); }
  function updateQuantity(id, quantity) { setCart(previous => changeQuantity(previous, id, quantity)); }
  function clearCart() { setCart([]); setPromo(''); }
  return { cart, favorites, promo, setPromo, notice, setNotice, addToCart, toggleFavorite, removeItem, updateQuantity, clearCart, count: cart.reduce((sum, item) => sum + item.quantity, 0) };
}

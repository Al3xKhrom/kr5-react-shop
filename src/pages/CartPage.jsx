import { useState } from 'react';
import { Alert, Button, Divider, Paper, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { productImage } from '../api/productsApi.js';
import { getCartSummary, money, unitPrice, PROMO_CODE } from '../utils/cartUtils.js';
import LoadState from '../components/LoadState.jsx';
export default function CartPage({ shop }) {
  const resource = useProducts();
  const [code, setCode] = useState(shop.promo);
  const [message, setMessage] = useState(null);
  const summary = getCartSummary(shop.cart, resource.data || [], shop.promo);
  function applyPromo(event) {
    event.preventDefault();
    if (code.trim().toUpperCase() !== PROMO_CODE) { setMessage({ type: 'error', text: 'Промокод не найден. Попробуйте STUDENT10.' }); return; }
    shop.setPromo(PROMO_CODE); setCode(PROMO_CODE); setMessage({ type: 'success', text: 'Дополнительная скидка 10% применена.' });
  }
  return <main className="app-main" id="main" tabIndex={-1}><Typography variant="h4" component="h1" gutterBottom>Корзина ({shop.count})</Typography>
    {!shop.cart.length ? <Stack spacing={2}><Alert severity="info">Корзина пуста. Добавьте товары из каталога.</Alert><Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'start' }}>Перейти в каталог</Button></Stack> : resource.isLoading || resource.error ? <LoadState resource={resource} /> : <div className="cart-layout">
      <Stack spacing={2}>{summary.lines.map(({ id, product, quantity }) => <Paper key={id} sx={{ p: 2 }}><div className="cart-line">{product ? <img src={productImage(product.image)} alt={product.title} /> : <span>Нет фото</span>}<Stack spacing={1}>
        <Typography variant="h6" component={Link} to={`/catalog/${id}`} sx={{ color: 'text.primary', overflowWrap: 'anywhere' }}>{product?.title || `Товар №${id}`}</Typography>{!product?.isAvailable ? <Alert severity="warning">Товар недоступен. Удалите его для оформления.</Alert> : <Typography>Цена за единицу: {money(unitPrice(product))}</Typography>}
        <Stack direction="row" spacing={1} alignItems="center" useFlexGap flexWrap="wrap"><Button variant="outlined" disabled={quantity <= 1} aria-label={`Уменьшить количество ${product?.title || id}`} onClick={() => shop.updateQuantity(id, quantity - 1)}>−</Button><Typography aria-live="polite">{quantity}</Typography><Button variant="outlined" disabled={quantity >= 99 || !product?.isAvailable} aria-label={`Увеличить количество ${product?.title || id}`} onClick={() => shop.updateQuantity(id, quantity + 1)}>+</Button><Button color="error" onClick={() => shop.removeItem(id)} aria-label={`Удалить ${product?.title || id}`}>Удалить</Button></Stack>{product?.isAvailable && <Typography fontWeight={700}>Сумма: {money(unitPrice(product) * quantity)}</Typography>}
      </Stack></div></Paper>)}<Button color="error" variant="outlined" onClick={shop.clearCart} sx={{ alignSelf: 'start' }}>Очистить корзину</Button></Stack>
      <Paper sx={{ p: 2 }}><Stack spacing={2}><Typography variant="h6" component="h2">Итого</Typography><Typography>Без скидок: {money(summary.original)}</Typography><Typography color="success.main">Скидки товаров: −{money(summary.itemDiscount)}</Typography><Typography>Подытог: {money(summary.subtotal)}</Typography><Typography color="success.main">Промокод: −{money(summary.promoDiscount)}</Typography><Divider /><Typography variant="h5">{money(summary.total)}</Typography><Stack component="form" spacing={1} onSubmit={applyPromo}><TextField label="Промокод" value={code} onChange={event => { setCode(event.target.value); setMessage(null); }} size="small" placeholder="STUDENT10" /><Button type="submit" variant="outlined">Применить</Button>{shop.promo && <Button onClick={() => { shop.setPromo(''); setCode(''); setMessage(null); }}>Убрать промокод</Button>}</Stack>{message && <Alert severity={message.type}>{message.text}</Alert>}{summary.canOrder ? <Button component={Link} to="/order?topic=cart" variant="contained">Оформить заказ</Button> : <Button disabled variant="contained">Оформить заказ</Button>}<Button component={Link} to="/catalog">Продолжить покупки</Button></Stack></Paper>
    </div>}
  </main>;
}

import { useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, Checkbox, CircularProgress, FormControl, FormControlLabel, FormHelperText, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useSearchParams, Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { initialFormData, normalizeDraft, validateOrderForm } from '../utils/formValidation.js';
import { readStorage, writeStorage } from '../utils/storage.js';
import { useProducts } from '../hooks/useProducts.js';
import { getCartSummary, money } from '../utils/cartUtils.js';
import { submitOrder } from '../api/ordersApi.js';
const KEY = 'kr5-react-shop-order-draft';
export default function OrderPage({ shop }) {
  const [params] = useSearchParams();
  const requestedProduct = params.get('product');
  const requestedTopic = params.get('topic');
  const [formData, setFormData] = useState(() => {
    const draft = normalizeDraft(readStorage(KEY, null));
    if (requestedProduct && /^\d+$/.test(requestedProduct)) draft.topic = `product:${requestedProduct}`;
    else if (['cart', 'consultation'].includes(requestedTopic)) draft.topic = requestedTopic;
    return draft;
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState(null);
  const controllerRef = useRef(null);
  const resource = useProducts();
  const products = resource.data || [];
  const summary = getCartSummary(shop.cart, products, shop.promo);
  const options = [{ value: 'consultation', label: 'Консультация / вопрос о товаре' }, ...(shop.cart.length || formData.topic === 'cart' ? [{ value: 'cart', label: 'Заказ товаров из корзины' }] : []), ...products.map(p => ({ value: `product:${p.id}`, label: p.title }))];
  const selectedProduct = products.find(p => `product:${p.id}` === formData.topic);
  const errors = validateOrderForm(formData);
  if (formData.topic === 'cart' && !summary.canOrder) errors.topic = resource.isLoading ? 'Дождитесь загрузки корзины.' : 'Корзина пуста или содержит недоступный товар.';
  if (formData.topic.startsWith('product:') && !selectedProduct) errors.topic = resource.isLoading ? 'Дождитесь загрузки товаров.' : 'Товар не найден. Выберите другую тему.';
  if (formData.topic && !['cart', 'consultation'].includes(formData.topic) && !formData.topic.startsWith('product:')) errors.topic = 'Выберите тему из списка.';
  useEffect(() => {
    const { consent, ...draft } = formData;
    writeStorage(KEY, Object.values(draft).some(value => value.trim()) ? draft : null);
  }, [formData]);
  useEffect(() => () => controllerRef.current?.abort(), []);
  function handleFieldChange(event) {
    const { name, value, checked, type } = event.target;
    setFormData(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value })); setMessage(null);
  }
  async function handleSubmit(event) {
    event.preventDefault(); if (isSending || controllerRef.current) return;
    setIsSubmitted(true);
    if (Object.keys(errors).length) { setMessage({ type: 'warning', text: 'Проверьте поля формы.' }); return; }
    const controller = new AbortController(); controllerRef.current = controller;
    setIsSending(true); setMessage(null);
    try {
      const result = await submitOrder(formData, { signal: controller.signal });
      if (controller.signal.aborted) return;
      if (formData.topic === 'cart') shop.clearCart();
      setFormData({ ...initialFormData }); setIsSubmitted(false); writeStorage(KEY, null);
      setMessage({ type: 'success', text: `Заявка ${result.id} успешно подготовлена. Это учебная имитация; данные на сервер не отправлены.` });
    } catch (error) { if (!controller.signal.aborted) setMessage({ type: 'error', text: error.message || 'Не удалось подготовить заявку. Повторите попытку.' }); }
    finally { if (!controller.signal.aborted) { controllerRef.current = null; setIsSending(false); } }
  }
  function reset() { setFormData({ ...initialFormData }); setIsSubmitted(false); setMessage(null); writeStorage(KEY, null); }
  return <main className="app-main" id="main" tabIndex={-1}>
    <Typography variant="h4" component="h1" gutterBottom>Оформление заявки</Typography><Paper component="section" sx={{ maxWidth: 760, mx: 'auto', p: { xs: 2, sm: 3 } }}><Stack spacing={2}>
      <Typography color="text.secondary">Заполните обязательные поля. Черновик хранится только в этом браузере; согласие нужно подтвердить при отправке. Используйте тестовые данные.</Typography>
      {resource.error && <Alert severity="error" action={<Button onClick={resource.retry} color="inherit">Повторить</Button>}>Не удалось загрузить список товаров.</Alert>}
      {formData.topic === 'cart' && !resource.isLoading && !resource.error && <Alert severity={summary.canOrder ? 'info' : 'warning'}>{summary.canOrder ? `В корзине ${shop.count} шт. на сумму ${money(summary.total)}` : 'Проверьте корзину.'} <Link to="/cart">Открыть корзину</Link></Alert>}
      <Box component="form" noValidate onSubmit={handleSubmit}><Stack spacing={1.5}>
        <FormField label="Имя" name="name" value={formData.name} error={isSubmitted ? errors.name : ''} onChange={handleFieldChange} disabled={isSending} required autoComplete="given-name" />
        <FormField label="E-mail" name="email" type="email" value={formData.email} error={isSubmitted ? errors.email : ''} onChange={handleFieldChange} disabled={isSending} required autoComplete="email" />
        <FormField label="Телефон" name="phone" type="tel" value={formData.phone} error={isSubmitted ? errors.phone : ''} onChange={handleFieldChange} disabled={isSending} required autoComplete="tel" placeholder="+7 999 000-00-00" />
        <TextField select required fullWidth label="Товар или тема заявки" name="topic" value={formData.topic} onChange={handleFieldChange} disabled={isSending} error={isSubmitted && Boolean(errors.topic)} helperText={isSubmitted ? errors.topic || ' ' : ' '}>
          <MenuItem value="">Выберите тему</MenuItem>{formData.topic && !options.some(o => o.value === formData.topic) && <MenuItem value={formData.topic} disabled>{resource.isLoading ? 'Загрузка выбранного товара...' : 'Недоступный выбор'}</MenuItem>}{options.map(option => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
        </TextField>
        <FormField label="Комментарий" name="comment" value={formData.comment} error={isSubmitted ? errors.comment : ''} onChange={handleFieldChange} disabled={isSending} as="textarea" placeholder="Необязательно, до 500 символов" />
        <FormControl error={isSubmitted && Boolean(errors.consent)}><FormControlLabel control={<Checkbox name="consent" checked={formData.consent} onChange={handleFieldChange} disabled={isSending} required />} label="Я согласен на обработку данных" />{isSubmitted && errors.consent && <FormHelperText>{errors.consent}</FormHelperText>}</FormControl>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}><Button variant="contained" type="submit" disabled={isSending} startIcon={isSending ? <CircularProgress size={18} color="inherit" /> : null}>{isSending ? 'Подготовка заявки...' : 'Отправить заявку'}</Button><Button variant="outlined" onClick={reset} disabled={isSending}>Очистить черновик</Button></Stack>
        {message && <Alert severity={message.type} role="status">{message.text}</Alert>}
      </Stack></Box>
    </Stack></Paper>
  </main>;
}

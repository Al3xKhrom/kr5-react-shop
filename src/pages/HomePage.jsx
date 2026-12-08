import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { productImage } from '../api/productsApi.js';
import { useProducts } from '../hooks/useProducts.js';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
import { categoryLabels } from '../utils/productUtils.js';
export default function HomePage({ shop }) {
  const resource = useProducts();
  return <main className="app-main" id="main" tabIndex={-1}>
    <section className="hero" style={{ backgroundImage: `linear-gradient(135deg, rgba(30,33,41,.85), rgba(21,22,26,.9)), url('${productImage('/images/product-1.jpg')}')` }}>
      <Typography variant="h4" component="h1">Учебный интернет-магазин техники</Typography>
      <Typography sx={{ maxWidth: 700 }}>Аудиотехника, игровые консоли и аксессуары. Выбирайте товары, добавляйте их в корзину и оформляйте заявку в ShopProject.</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}><Button component={Link} to="/catalog" variant="contained">Перейти к товарам</Button><Button component={Link} to="/order" variant="outlined">Оставить заявку</Button></Stack>
    </section>
    <section className="section"><Typography variant="h5" component="h2" gutterBottom>Категории товаров</Typography><Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">{Object.entries(categoryLabels).map(([id, label]) => <Button key={id} component={Link} to={`/catalog/category/${id}`} variant="outlined">{label}</Button>)}</Stack></section>
    <section className="section" id="popular"><Typography variant="h5" component="h2" gutterBottom>Популярные товары</Typography>{resource.isLoading || resource.error ? <LoadState resource={resource} /> : <ProductList products={resource.data.slice(0, 3)} shop={shop} />}</section>
    <section className="section"><Typography variant="h5" component="h2" gutterBottom>Преимущества проекта</Typography><Paper sx={{ p: 2, borderLeft: '4px solid #3b82f6' }}><ul><li>Удобный поиск и фильтрация товаров.</li><li>Корзина со скидками и промокодом STUDENT10.</li><li>Избранное и сохранение корзины между посещениями.</li><li>Адаптивный интерфейс для компьютера и смартфона.</li></ul></Paper></section>
    <Paper component="aside" sx={{ p: 2, borderLeft: '4px solid #3b82f6' }}><Typography variant="h6" component="h2">Информация для студентов</Typography><Typography color="text.secondary">Учебная SPA-версия магазина из КР №4. Заявки моделируются локально, оплаты и реальных заказов нет.</Typography></Paper>
  </main>;
}

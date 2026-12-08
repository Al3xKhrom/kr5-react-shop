import { Alert, Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { productImage } from '../api/productsApi.js';
import { money, unitPrice } from '../utils/cartUtils.js';
import { categoryLabels } from '../utils/productUtils.js';
import LoadState from '../components/LoadState.jsx';
export default function ProductPage({ shop }) {
  const { productId } = useParams();
  const resource = useProducts(productId);
  const product = resource.data;
  return <main className="app-main" id="main" tabIndex={-1}><Stack spacing={2}>
    <Button component={Link} to="/catalog" sx={{ alignSelf: 'start' }}>← Назад в каталог</Button>
    {resource.isLoading || resource.error ? <LoadState resource={resource} single /> : !product ? <Alert severity="info">Товар не найден</Alert> : <Card sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, p: 2 }}>
      <CardMedia component="img" image={productImage(product.image)} alt={product.title} sx={{ height: { xs: 260, md: 420 }, objectFit: 'contain', background: '#fff', borderRadius: 1, p: 2 }} />
      <CardContent><Typography variant="h4" component="h1" gutterBottom>{product.title}</Typography><Typography color="text.secondary" sx={{ mb: 2 }}>{product.description}</Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}><Chip component={Link} clickable to={`/catalog/category/${product.category}`} label={categoryLabels[product.category] || product.category} variant="outlined" /><Chip label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} color={product.isAvailable ? 'success' : 'default'} /><Chip label={`Рейтинг ${product.rating}`} variant="outlined" /></Stack>
      {product.discountPercent > 0 && <Typography color="text.secondary" sx={{ textDecoration: 'line-through' }}>{money(product.price)}</Typography>}
      <Typography variant="h5" sx={{ mb: 2 }} color={product.discountPercent ? 'error.main' : 'text.primary'}>{money(unitPrice(product))}</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} useFlexGap flexWrap="wrap"><Button variant="contained" disabled={!product.isAvailable} onClick={() => shop.addToCart(product)}>В корзину</Button><Button variant="outlined" component={Link} to={`/order?product=${encodeURIComponent(product.id)}`}>Оставить заявку</Button><Button variant="outlined" aria-pressed={shop.favorites.includes(product.id)} onClick={() => shop.toggleFavorite(product.id)}>{shop.favorites.includes(product.id) ? 'Убрать из избранного' : 'В избранное'}</Button></Stack></CardContent></Card>}
  </Stack></main>;
}

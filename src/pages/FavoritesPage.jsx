import { Alert, Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
export default function FavoritesPage({ shop }) {
  const resource = useProducts();
  const favorites = (resource.data || []).filter(p => shop.favorites.includes(p.id));
  return <main className="app-main" id="main" tabIndex={-1}><Stack spacing={2}><Typography variant="h4" component="h1">Избранное</Typography>{resource.isLoading || resource.error ? <LoadState resource={resource} /> : favorites.length ? <ProductList products={favorites} shop={shop} /> : <Alert severity="info">В избранном пока нет товаров.</Alert>}<Button component={Link} to="/catalog" variant="outlined" sx={{ alignSelf: 'start' }}>Перейти в каталог</Button></Stack></main>;
}

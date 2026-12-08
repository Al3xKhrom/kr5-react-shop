import { Button, Card, CardActions, CardContent, CardMedia, Chip, IconButton, Stack, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Link } from 'react-router-dom';
import { money, unitPrice } from '../utils/cartUtils.js';
import { productImage } from '../api/productsApi.js';
import { categoryLabels } from '../utils/productUtils.js';
export default function ProductCard({ product, shop }) {
  const favorite = shop.favorites.includes(product.id);
  return <Card component="article" className="product-card" sx={{ height: '100%' }}>
    <CardMedia component="img" className="product-card__image" image={productImage(product.image)} alt={product.title} loading="lazy" sx={{ objectFit: 'contain', height: 200 }} />
    {product.discountPercent > 0 && <Chip className="product-card__badge" label={`−${product.discountPercent}%`} color="error" size="small" />}
    <IconButton aria-label={favorite ? `Убрать из избранного: ${product.title}` : `В избранное: ${product.title}`} aria-pressed={favorite} onClick={() => shop.toggleFavorite(product.id)} sx={{ position: 'absolute', top: 20, right: 20, color: favorite ? '#ef4444' : '#1a1a1d', background: '#fff', '&:hover': { background: '#eee' } }}>{favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}</IconButton>
    <CardContent sx={{ flexGrow: 1, px: 0, py: 1 }}>
      <Typography variant="h6" component="h3" gutterBottom>{product.title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{product.description}</Typography>
      <Stack direction="row" spacing={1} alignItems="baseline" useFlexGap flexWrap="wrap"><Typography variant="h6" color={product.discountPercent ? 'error.main' : 'text.primary'}>{money(unitPrice(product))}</Typography>{product.discountPercent > 0 && <Typography color="text.secondary" sx={{ textDecoration: 'line-through' }}>{money(product.price)}</Typography>}</Stack>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 1 }}><Chip label={categoryLabels[product.category] || product.category} size="small" variant="outlined" /><Chip label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} color={product.isAvailable ? 'success' : 'default'} size="small" /><Chip label={`★ ${product.rating}`} size="small" variant="outlined" /></Stack>
    </CardContent>
    <CardActions sx={{ px: 0, pb: 0, gap: 1, flexWrap: 'wrap', '& > :not(style) ~ :not(style)': { ml: 0 } }}>
      <Button variant="contained" size="small" disabled={!product.isAvailable} onClick={() => shop.addToCart(product)}>В корзину</Button><Button component={Link} to={`/catalog/${product.id}`} variant="outlined" size="small">Подробнее</Button>
    </CardActions>
  </Card>;
}

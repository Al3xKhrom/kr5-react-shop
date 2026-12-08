import { Alert, Box, Typography } from '@mui/material';
import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <Alert severity="info">По выбранным условиям товары не найдены.</Alert>;
  }

  return (
    <Box component="section" aria-labelledby="products-title">
      <Typography id="products-title" variant="h5" component="h2" gutterBottom>Товары</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 3 }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </Box>
    </Box>
  );
}

export default ProductList;

import { Alert } from '@mui/material';
import ProductCard from './ProductCard.jsx';
export default function ProductList({ products, shop }) {
  if (!products.length) return <Alert severity="info">По выбранным условиям товары не найдены.</Alert>;
  return <div className="products-grid">{products.map(product => <ProductCard key={product.id} product={product} shop={shop} />)}</div>;
}

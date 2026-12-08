import { useState } from 'react';
import { Button, Paper, Stack, Typography, Pagination, FormControlLabel, Checkbox } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { getPreparedProducts, categoryLabels } from '../utils/productUtils.js';
import NotFoundPage from './NotFoundPage.jsx';
const PAGE_SIZE = 6;
export default function CatalogPage({ shop }) {
  const { category } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState('default');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [page, setPage] = useState(1);
  const resource = useProducts();
  if (category && !Object.hasOwn(categoryLabels, category)) return <NotFoundPage />;
  const selectedCategory = category || 'all';
  const visibleProducts = getPreparedProducts(resource.data || [], searchQuery, selectedCategory, sortType).filter(product => !availableOnly || product.isAvailable);
  const pages = Math.ceil(visibleProducts.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(1, pages));
  function changeCategory(value) { setPage(1); navigate(value === 'all' ? '/catalog' : `/catalog/category/${value}`); }
  function reset() { setSearchQuery(''); setSortType('default'); setAvailableOnly(false); changeCategory('all'); }
  return <main className="app-main" id="main" tabIndex={-1}>
    <Typography variant="h4" component="h1" gutterBottom>{category ? categoryLabels[category] : 'Каталог товаров'}</Typography>
    <div className="catalog-layout"><Paper component="aside" className="catalog-filters" sx={{ p: 2, border: '1px solid #333338' }}><Typography variant="h6" component="h2" gutterBottom>Фильтры</Typography>
      <CatalogControls searchQuery={searchQuery} selectedCategory={selectedCategory} sortType={sortType} onSearchChange={value => { setSearchQuery(value); setPage(1); }} onCategoryChange={changeCategory} onSortChange={value => { setSortType(value); setPage(1); }} />
      <FormControlLabel control={<Checkbox checked={availableOnly} onChange={event => { setAvailableOnly(event.target.checked); setPage(1); }} />} label="Только в наличии" />
      <Button fullWidth variant="outlined" onClick={reset}>Сбросить фильтры</Button></Paper>
      <section aria-label="Результаты каталога">{resource.isLoading || resource.error ? <LoadState resource={resource} /> : <Stack spacing={2}><Typography color="text.secondary" role="status">Найдено товаров: <strong>{visibleProducts.length}</strong></Typography><ProductList products={visibleProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)} shop={shop} />{pages > 1 && <Pagination count={pages} page={currentPage} onChange={(_, value) => setPage(value)} color="primary" getItemAriaLabel={(type, number) => type === 'page' ? `Страница ${number}` : type === 'next' ? 'Следующая страница' : 'Предыдущая страница'} />}</Stack>}</section></div>
  </main>;
}

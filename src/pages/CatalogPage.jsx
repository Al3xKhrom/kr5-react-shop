import { useEffect, useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { products } from '../data/products.js';
import { getPreparedProducts } from '../utils/productUtils.js';

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count';

function readAddedCount() {
  const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);
  return Number(savedCount) || 0;
}

function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(readAddedCount);

  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType);

  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount));
  }, [addedCount]);

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`);
    setAddedCount((prevCount) => prevCount + 1);
  }

  return (
    <main className="app-main">
      <section className="catalog-page">
        <div className="catalog-page__header">
          <h2>Каталог товаров</h2>
          <p>Найдено товаров: <strong>{visibleProducts.length}</strong></p>
          <p>Добавлено товаров: <strong>{addedCount}</strong></p>
        </div>
        <CatalogControls searchQuery={searchQuery} selectedCategory={selectedCategory}
          sortType={sortType} onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory} onSortChange={setSortType} />
        <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
      </section>
    </main>
  );
}

export default CatalogPage;

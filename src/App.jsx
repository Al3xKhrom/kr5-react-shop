import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Alert, Snackbar } from '@mui/material';
import './App.css';
import Header from './components/Header.jsx';
import CartPage from './pages/CartPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import { useShop } from './hooks/useShop.js';
function App() {
  const shop = useShop();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <div className="app">
    <a className="skip-link" href="#main">Перейти к основному содержимому</a>
    <Header shop={shop} />
    <Routes>
      <Route path="/" element={<HomePage shop={shop} />} />
      <Route path="/catalog" element={<CatalogPage shop={shop} />} />
      <Route path="/catalog/category/:category" element={<CatalogPage shop={shop} />} />
      <Route path="/catalog/:productId" element={<ProductPage shop={shop} />} />
      <Route path="/order" element={<OrderPage shop={shop} />} />
      <Route path="/cart" element={<CartPage shop={shop} />} />
      <Route path="/favorites" element={<FavoritesPage shop={shop} />} />
      <Route path="/contacts" element={<ContactsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <footer className="site-footer"><p>© 2026 Учебный проект. Все права защищены.</p><p>Дисциплина: Фронтенд и бэкенд разработка</p></footer>
    <Snackbar key={shop.notice} open={Boolean(shop.notice)} autoHideDuration={3500} onClose={(_, reason) => { if (reason !== 'clickaway') shop.setNotice(''); }}><Alert severity="success" onClose={() => shop.setNotice('')} variant="filled">{shop.notice}</Alert></Snackbar>
  </div>;
}
export default App;

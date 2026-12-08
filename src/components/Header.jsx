import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { AppBar, Badge, Button, Toolbar } from '@mui/material';
import { NavLink, Link } from 'react-router-dom';
export default function Header({ shop }) {
  return <AppBar position="sticky" elevation={2} component="header"><Toolbar disableGutters sx={{ display: 'block' }}><div className="site-header__inner">
    <Link to="/" className="site-header__logo">ShopProject</Link>
    <nav className="site-nav" aria-label="Основная навигация">
      <Button component={NavLink} to="/" end color="inherit">Главная</Button>
      <Button component={NavLink} to="/catalog" color="inherit">Каталог</Button>
      <Button component={NavLink} to="/cart" color="inherit" startIcon={<Badge badgeContent={shop.count} color="primary" showZero><ShoppingCartIcon /></Badge>}>Корзина</Button>
      <Button component={NavLink} to="/order" color="inherit">Оформление</Button>
      <Button component={NavLink} to="/favorites" color="inherit" startIcon={<Badge badgeContent={shop.favorites.length} color="primary"><FavoriteBorderIcon /></Badge>}>Избранное</Button>
      <Button component={NavLink} to="/contacts" color="inherit">Контакты</Button>
    </nav></div></Toolbar></AppBar>;
}

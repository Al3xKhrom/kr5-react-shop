import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';

function Header() {
  const getLinkClassName = ({ isActive }) =>
    isActive ? 'app-nav-link app-nav-link--active' : 'app-nav-link';

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', py: 1 }}>
        <Box sx={{ flexGrow: 1, minWidth: 180 }}>
          <Typography variant="h6" component="h1">React Shop</Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>Учебный интернет-магазин на React</Typography>
        </Box>
        <Button component={NavLink} to="/" end color="inherit" variant="text" className={getLinkClassName}>Главная</Button>
        <Button component={NavLink} to="/catalog" color="inherit" variant="text" className={getLinkClassName}>Каталог</Button>
        <Button component={NavLink} to="/order" color="inherit" variant="text" className={getLinkClassName}>Заявка</Button>
        <Button component={NavLink} to="/cart" color="inherit" variant="text" className={getLinkClassName}
          startIcon={<Badge badgeContent={0} color="secondary"><ShoppingCartIcon /></Badge>}>
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;

import { Alert, Button, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <Paper elevation={2} sx={{ p: { xs: 2.5, sm: 4 }, display: 'grid', gap: 2 }}>
        <Typography variant="h4" component="h2">Корзина</Typography>
        <Alert severity="info">На данном этапе корзина является заготовкой. Счётчик добавлений в каталоге демонстрирует работу состояния React.</Alert>
        <Button component={Link} to="/catalog" variant="contained" sx={{ width: 'fit-content' }}>Вернуться в каталог</Button>
      </Paper>
    </main>
  );
}

export default CartPage;

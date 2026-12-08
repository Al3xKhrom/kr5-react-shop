import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
export default function ContactsPage() {
  return <main className="app-main" id="main" tabIndex={-1}><Paper sx={{ p: 3 }}><Stack spacing={2}><Typography variant="h4" component="h1">Контакты</Typography><Typography>Контактная информация учебного интернет-магазина ShopProject.</Typography><Typography>Телефон: +7 (900) 000-00-00</Typography><Typography>E-mail: info@example.com</Typography><Typography>Адрес: г. Москва, учебный проект</Typography><Typography color="text.secondary">Контакты демонстрационные. Для проверки формы обратной связи используйте учебную заявку.</Typography><Button component={Link} to="/order?topic=consultation" variant="contained" sx={{ alignSelf: 'start' }}>Написать вопрос</Button></Stack></Paper></main>;
}

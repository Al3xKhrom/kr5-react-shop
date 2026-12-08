import { Alert, Box, Button, Skeleton, Stack, Typography } from '@mui/material';
export default function LoadState({ resource, single = false }) {
  if (resource.error) return <Stack spacing={2}><Alert severity="error">Не удалось загрузить данные: {resource.error}</Alert><Button variant="contained" onClick={resource.retry} sx={{ alignSelf: 'start' }}>Попробовать снова</Button></Stack>;
  return <Box role="status" aria-live="polite" aria-busy="true"><Typography sx={{ mb: 2 }}>Загрузка {single ? 'товара' : 'товаров'}...</Typography><div className="products-grid">{Array.from({ length: single ? 1 : 3 }, (_, i) => <Skeleton key={i} variant="rounded" height={300} />)}</div></Box>;
}

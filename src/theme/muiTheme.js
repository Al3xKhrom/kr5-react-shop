import { createTheme } from '@mui/material/styles';
export const muiTheme = createTheme({
  palette: { mode: 'dark', primary: { main: '#3b82f6', dark: '#2563eb', light: '#93b9ff', contrastText: '#fff' }, secondary: { main: '#94a3b8' }, background: { default: '#1a1a1d', paper: '#26262a' }, text: { primary: '#e2e8f0', secondary: '#94a3b8' }, divider: '#333338', success: { main: '#10b981' }, error: { main: '#ef4444' } },
  shape: { borderRadius: 8 }, typography: { fontFamily: 'Arial, sans-serif', button: { textTransform: 'none', fontWeight: 600 }, h4: { fontWeight: 700 }, h5: { fontWeight: 700 }, h6: { fontWeight: 700 } },
  components: { MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } }, MuiCard: { styleOverrides: { root: { borderRadius: 12, border: '1px solid #333338' } } }, MuiButton: { styleOverrides: { root: { borderRadius: 8, padding: '9px 16px' }, containedPrimary: { backgroundColor: '#2563eb', '&:hover': { backgroundColor: '#1d4ed8' } } } }, MuiAppBar: { styleOverrides: { root: { backgroundColor: '#0f0f11', backgroundImage: 'none' } } } }
});

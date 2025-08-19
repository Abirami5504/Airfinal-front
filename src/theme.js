import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#1976d2" },
    secondary: { main: "#00bcd4" },
    background: {
      default: "#f6f9fc",
      paper: "#ffffff"
    },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h4: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 }
  },
  components: {
    MuiCard: { styleOverrides: { root: { boxShadow: "0 10px 30px rgba(0,0,0,0.06)" } } },
    MuiAppBar: { styleOverrides: { root: { boxShadow: "0 8px 20px rgba(0,0,0,0.08)" } } }
  }
});

export default theme;
import React from "react";
import { Button, Container, Typography, Box, Stack, Card, CardContent } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const heroStyle = {
  minHeight: "80vh",
  display: "flex",
  alignItems: "center",
  backgroundImage: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1526779259212-939e64788e80?q=80&w=1920&auto=format&fit=crop')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  borderBottomLeftRadius: 24,
  borderBottomRightRadius: 24
};

const Landing = () => {
  return (
    <Box>
      <Box sx={heroStyle}>
        <Container maxWidth="lg">
          <Stack spacing={3}>
            <Typography variant="h3" fontWeight={800}>
              Welcome to AeroFly
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Fly Smarter, Travel Better
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button component={RouterLink} to="/login" variant="contained" color="secondary" size="large">
                Login
              </Button>
              <Button component={RouterLink} to="/register" variant="outlined" color="inherit" size="large">
                Register
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Why choose AeroFly?</Typography>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
          {[
            { title: "Best Fares", desc: "Affordable prices with transparent fees." },
            { title: "Fast Booking", desc: "Book flights in a few clicks." },
            { title: "24/7 Support", desc: "We’ve got your back, day and night." },
          ].map((c) => (
            <Card key={c.title} sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700}>{c.title}</Typography>
                <Typography variant="body2" color="text.secondary">{c.desc}</Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>

      <Box sx={{ textAlign: "center", py: 3, bgcolor: "background.default" }}>
        <Typography variant="body2">© 2025 AeroFly. All Rights Reserved.</Typography>
      </Box>
    </Box>
  );
};

export default Landing;
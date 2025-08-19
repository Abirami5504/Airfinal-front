import React from "react";
import { Button, Container, Typography, Box, Stack, Card, CardContent } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const heroStyle = {
  minHeight: "80vh",
  display: "flex",
  alignItems: "center",
  backgroundColor: "#e3f2fd", // Light sky-blue background
  color: "#0d47a1", // Dark blue text
  borderBottomLeftRadius: 24,
  borderBottomRightRadius: 24,
};

const Landing = () => {
  return (
    <Box>
      {/* Hero Section */}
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
              <Button
                component={RouterLink}
                to="/login"
                variant="contained"
                color="primary"
                size="large"
              >
                Login
              </Button>
              <Button
                component={RouterLink}
                to="/register"
                variant="outlined"
                color="primary"
                size="large"
              >
                Register
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Why choose AeroFly?
        </Typography>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
          {[
            { title: "Best Fares", desc: "Affordable prices with transparent fees." },
            { title: "Fast Booking", desc: "Book flights in a few clicks." },
            { title: "24/7 Support", desc: "We’ve got your back, day and night." },
          ].map((c) => (
            <Card key={c.title} sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700}>
                  {c.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {c.desc}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>

      {/* Footer */}
      <Box sx={{ textAlign: "center", py: 3, bgcolor: "#bbdefb" }}>
        <Typography variant="body2" color="text.secondary">
          © 2025 AeroFly. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Landing;

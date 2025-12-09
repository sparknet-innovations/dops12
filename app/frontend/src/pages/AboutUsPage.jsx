import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent } from '@mui/material';

const AboutUsPage = () => {
  return (
    <Container>
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
          About Us
        </Typography>

        <Typography variant="body1" paragraph sx={{ mb: 4, fontSize: '1.1rem' }}>
          Welcome to Gaming Store, your premier destination for all gaming products and accessories.
          We are passionate about gaming and committed to providing the best products and service
          to our customers.
        </Typography>

        <Typography variant="body1" paragraph sx={{ mb: 4, fontSize: '1.1rem' }}>
          Founded in 2020, Gaming Store has grown to become one of the leading online retailers
          for gaming equipment. We offer a wide range of products including gaming laptops,
          desktops, monitors, keyboards, mice, headsets, and much more.
        </Typography>

        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', mt: 4, mb: 2 }}>
          Our Mission
        </Typography>
        <Typography variant="body1" paragraph sx={{ mb: 4, fontSize: '1.1rem' }}>
          Our mission is to provide gamers with high-quality products at competitive prices,
          backed by excellent customer service. We believe that everyone should have access to
          the best gaming equipment to enhance their gaming experience.
        </Typography>

        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', mt: 4, mb: 2 }}>
          Why Choose Us?
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Quality Products
                </Typography>
                <Typography variant="body2">
                  We only stock products from trusted manufacturers and brands.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Competitive Prices
                </Typography>
                <Typography variant="body2">
                  We offer the best prices in the market with regular discounts and promotions.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Customer Support
                </Typography>
                <Typography variant="body2">
                  Our dedicated support team is here to help you with any questions or concerns.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AboutUsPage;


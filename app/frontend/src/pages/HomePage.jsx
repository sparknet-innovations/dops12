import React from 'react';
import { Box, Button, Typography, Grid, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectFilteredAndSortedProducts } from '../features/products/productSelectors';
import ProductCard from '../components/ProductCard/ProductCard';

const HomePage = () => {
  const navigate = useNavigate();
  const allProducts = useSelector(selectFilteredAndSortedProducts);

  // Get top rated products (sorted by rating)
  const topRatedProducts = [...allProducts]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  // Get latest arrivals (first 4 products)
  const latestArrivals = allProducts.slice(0, 4);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: 'url(https://placehold.co/1200x600/2d3748/ffffff?text=Welcome+to+Gaming+Store)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '500px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center',
          mb: 6,
        }}
      >
        <Box>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
            Welcome to Gaming Store
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ mb: 4 }}>
            Your one-stop shop for all gaming products
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/shop')}
            sx={{ px: 4, py: 1.5 }}
          >
            Shop Now
          </Button>
        </Box>
      </Box>

      <Container>
        {/* Top Rated Products Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
            Top Rated Products
          </Typography>
          <Grid container spacing={3}>
            {topRatedProducts.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Latest Arrivals Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
            Latest Arrivals
          </Typography>
          <Grid container spacing={3}>
            {latestArrivals.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;


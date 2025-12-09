import React from 'react';
import { Grid, Box, TextField, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../features/products/productSlice';
import { selectFilteredAndSortedProducts } from '../features/products/productSelectors';
import ProductCard from '../components/ProductCard/ProductCard';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';
import SortDropdown from '../components/SortDropdown/SortDropdown';

const ShopNowPage = () => {
  const dispatch = useDispatch();
  const filteredProducts = useSelector(selectFilteredAndSortedProducts);
  const searchQuery = useSelector((state) => state.products.searchQuery);

  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        Shop All Products
      </Typography>

      <Grid container spacing={3}>
        {/* Left Column - Filters */}
        <Grid item xs={12} md={3}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              fullWidth
              label="Search Products"
              variant="outlined"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by name or description..."
            />
            <CategoryFilter />
          </Box>
        </Grid>

        {/* Right Column - Products */}
        <Grid item xs={12} md={9}>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <SortDropdown />
          </Box>

          {filteredProducts.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" color="text.secondary">
                No products found.
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {filteredProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default ShopNowPage;


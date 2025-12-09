import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setCategoryFilter } from '../../features/products/productSlice';
import { getCategories } from '../../data/products';

const CategoryFilter = () => {
  const dispatch = useDispatch();
  const categoryFilter = useSelector((state) => state.products.categoryFilter);
  const categories = ['All Products', ...getCategories()];

  const handleChange = (event) => {
    dispatch(setCategoryFilter(event.target.value));
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="category-filter-label">Category</InputLabel>
      <Select
        labelId="category-filter-label"
        id="category-filter"
        value={categoryFilter}
        label="Category"
        onChange={handleChange}
      >
        {categories.map((category) => (
          <MenuItem key={category} value={category}>
            {category}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CategoryFilter;


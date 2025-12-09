import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setSortOrder } from '../../features/products/productSlice';

const SortDropdown = () => {
  const dispatch = useDispatch();
  const sortOrder = useSelector((state) => state.products.sortOrder);

  const handleChange = (event) => {
    dispatch(setSortOrder(event.target.value));
  };

  return (
    <FormControl fullWidth sx={{ minWidth: 200 }}>
      <InputLabel id="sort-dropdown-label">Sort By</InputLabel>
      <Select
        labelId="sort-dropdown-label"
        id="sort-dropdown"
        value={sortOrder}
        label="Sort By"
        onChange={handleChange}
      >
        <MenuItem value="default">Default</MenuItem>
        <MenuItem value="price-asc">Price: Low to High</MenuItem>
        <MenuItem value="price-desc">Price: High to Low</MenuItem>
        <MenuItem value="rating-desc">Rating: High to Low</MenuItem>
        <MenuItem value="name-asc">Name: A to Z</MenuItem>
      </Select>
    </FormControl>
  );
};

export default SortDropdown;


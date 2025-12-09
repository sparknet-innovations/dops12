import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Button,
  Rating,
  Chip,
  Card,
  CardMedia,
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { formatPrice } from '../utils/helpers';
import QuantitySelector from '../components/QuantitySelector/QuantitySelector';
import MessageDialog from '../components/MessageDialog/MessageDialog';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const product = products.find((p) => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [showMessage, setShowMessage] = useState(false);

  if (!product) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5">Product not found</Typography>
        <Button variant="contained" onClick={() => navigate('/shop')} sx={{ mt: 2 }}>
          Back to Shop
        </Button>
      </Box>
    );
  }

  const isOutOfStock = product.stock === 0;
  const maxQuantity = Math.min(product.stock, 99);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(
        addItem({
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
        })
      );
    }
    setShowMessage(true);
  };

  return (
    <Box>
      <Grid container spacing={4}>
        {/* Left Column - Image */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              image={product.imageUrl}
              alt={product.name}
              sx={{ width: '100%', height: 'auto' }}
            />
          </Card>
        </Grid>

        {/* Right Column - Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            {product.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={product.rating} readOnly precision={0.5} />
            <Typography variant="body1" sx={{ ml: 2 }}>
              ({product.rating}) • {product.category}
            </Typography>
          </Box>

          <Typography variant="h4" color="primary" sx={{ mb: 3, fontWeight: 'bold' }}>
            {formatPrice(product.price)}
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Chip
              label={isOutOfStock ? 'Out of Stock' : `In Stock (${product.stock} available)`}
              color={isOutOfStock ? 'error' : 'success'}
              sx={{ mb: 2 }}
            />
          </Box>

          <Typography variant="body1" paragraph sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          {!isOutOfStock && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" gutterBottom>
                Quantity:
              </Typography>
              <QuantitySelector
                quantity={quantity}
                onQuantityChange={setQuantity}
                max={maxQuantity}
                min={1}
              />
            </Box>
          )}

          <Button
            variant="contained"
            size="large"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            sx={{ px: 4, py: 1.5 }}
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </Grid>
      </Grid>

      <MessageDialog
        open={showMessage}
        message="Item added to cart!"
        severity="success"
        onClose={() => setShowMessage(false)}
      />
    </Box>
  );
};

export default ProductDetailPage;


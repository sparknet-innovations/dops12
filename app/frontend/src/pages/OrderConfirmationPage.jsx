import React from 'react';
import { Box, Typography, Button, Card, CardContent, Divider } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectOrder } from '../features/order/orderSelectors';
import { formatPrice } from '../utils/helpers';

const OrderConfirmationPage = () => {
  const navigate = useNavigate();
  const order = useSelector(selectOrder);

  // Redirect if no order
  if (!order.orderId) {
    navigate('/');
    return null;
  }

  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
        Thank You For Your Order!
      </Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom sx={{ mb: 4 }}>
        Your order has been placed successfully.
      </Typography>

      <Card sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Order Details
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ textAlign: 'left', mb: 2 }}>
            <Typography variant="body1" gutterBottom>
              <strong>Order ID:</strong> {order.orderId}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Customer:</strong> {order.orderDetails?.customer?.name}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Email:</strong> {order.orderDetails?.customer?.email}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Shipping Address:</strong> {order.orderDetails?.customer?.address}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Total:</strong> {formatPrice(order.orderTotal)}
            </Typography>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', mb: 1 }}>
            Ordered Items:
          </Typography>
          {order.orderDetails?.items?.map((item, index) => (
            <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">
                {item.name} x{item.quantity}
              </Typography>
              <Typography variant="body2">
                {formatPrice(item.price * item.quantity)}
              </Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      <Button variant="contained" size="large" onClick={() => navigate('/')}>
        Continue Shopping
      </Button>
    </Box>
  );
};

export default OrderConfirmationPage;


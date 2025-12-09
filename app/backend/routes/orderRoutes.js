const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders - Create a new order
router.post('/',  (req, res) => {
  try {
    const { items, customer, total } = req.body;

    // Validation: Ensure all required fields exist
    if (!items || !customer || total === undefined) {
      return res.status(400).json({
        message: 'Missing required fields: items, customer, and total are required',
      });
    }

    // Validate customer object
    if (!customer.name || !customer.email || !customer.address) {
      return res.status(400).json({
        message: 'Customer object must contain name, email, and address',
      });
    }

    // Create new order
    const order = new Order({
      items,
      customer,
      total,
    });

    // Save order to database
    const savedOrder = await order.save();

    // Send the complete saved order object back to frontend (required by Redux logic)
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Error creating order:', error.message);
    res.status(500).json({
      message: 'Failed to place order',
      error: error.message,
    });
  }
});

// GET /api/orders - Fetch all orders (for debugging and future order history)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // Sort by newest first
    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error.message);
    res.status(500).json({
      message: 'Failed to fetch orders',
      error: error.message,
    });
  }
});

module.exports = router;


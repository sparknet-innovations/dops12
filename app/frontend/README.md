# Gaming Store - Frontend

A modern React e-commerce frontend application for a gaming store.

## Technology Stack

- React 18
- React Router DOM
- Redux Toolkit
- Material-UI (MUI) v5
- MUI Icons

## Features

- Product browsing and filtering
- Shopping cart management
- Product search
- Category filtering
- Sort products by price, rating, name
- Product detail pages
- Checkout process
- Order confirmation

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. The app will open at `http://localhost:3000`

## Project Structure

- `src/components/` - Reusable React components
- `src/pages/` - Page components
- `src/features/` - Redux slices and selectors
- `src/data/` - Local product data
- `src/layouts/` - Layout components
- `src/styles/` - Theme and global styles
- `src/utils/` - Utility functions

## Backend Integration

The frontend integrates with the backend API at `http://localhost:5000/api/orders` for order processing.

Make sure the backend server is running before placing orders.


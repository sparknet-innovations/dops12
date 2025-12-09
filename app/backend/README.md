# Gaming Store - Backend API

A Node.js/Express backend API for processing and storing customer orders.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

## Features

- Create new orders (POST /api/orders)
- Fetch all orders (GET /api/orders)
- MongoDB integration for data persistence

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the backend directory with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/gaming-store
   ```
   
   For MongoDB Atlas (cloud), use:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/gaming-store
   ```

3. Make sure MongoDB is running (locally or on Atlas)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. The server will run on `http://localhost:5000`

## API Endpoints

### POST /api/orders
Create a new order.

**Request Body:**
```json
{
  "items": [
    {
      "id": "1",
      "name": "Product Name",
      "price": 99.99,
      "quantity": 2
    }
  ],
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St, City, State 12345"
  },
  "total": 199.98
}
```

**Response:** 201 Created with the saved order object

### GET /api/orders
Fetch all orders.

**Response:** 200 OK with array of all orders

## Project Structure

- `models/Order.js` - Mongoose schema for orders
- `routes/orderRoutes.js` - API route handlers
- `server.js` - Main server entry point


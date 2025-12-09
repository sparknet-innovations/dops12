# Gaming Store - Full-Stack MERN E-Commerce Application

A complete e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) for a gaming products store.

## Project Structure

```
gaming-store-app/
├── backend/          # Node.js/Express API
├── frontend/         # React frontend application
└── prompt.md         # Project requirements and specifications
```

## Technology Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Frontend
- React 18
- React Router DOM
- Redux Toolkit
- Material-UI (MUI) v5
- MUI Icons

## Prerequisites

Before running the application, make sure you have the following installed:

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (running locally or MongoDB Atlas account)

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/gaming-store
   ```
   
   For MongoDB Atlas (cloud), use:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/gaming-store
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   
   The server will run on `http://localhost:5000`

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```
   
   The app will automatically open at `http://localhost:3000`

## Running the Application

You need to run both the backend and frontend simultaneously:

1. **Terminal 1** - Backend:
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2** - Frontend:
   ```bash
   cd frontend
   npm start
   ```

## Features

### Frontend Features
- Product browsing and catalog
- Product search and filtering
- Category filtering
- Sort products by price, rating, name
- Shopping cart management
- Product detail pages
- Checkout process
- Order confirmation
- Responsive design with Material-UI

### Backend Features
- RESTful API for order processing
- MongoDB integration for data persistence
- CORS enabled for frontend communication
- Order creation and retrieval endpoints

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

### GET /api/orders
Fetch all orders (for debugging and order history).

## Project Architecture

- **Backend**: Lightweight API focused solely on order processing. Product data is managed locally in the frontend.
- **Frontend**: Self-contained React application with local product catalog. Communicates with backend only for order submission.

## Development

- Backend uses `nodemon` for automatic server restarts during development
- Frontend uses `react-scripts` with hot-reloading
- Both projects have their own `package.json` and can be developed independently




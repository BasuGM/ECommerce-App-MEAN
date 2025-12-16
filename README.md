# MEAN Stack E-commerce Application

A full-stack e-commerce application built with MongoDB, Express.js, Angular, and Node.js.

## Project Structure

```
ecommerce/
├── backend/              # Node.js/Express API
│   ├── controllers/      # Route controllers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── .env             # Environment variables
│   ├── package.json     # Backend dependencies
│   └── server.js        # Express server
├── frontend/            # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Angular components
│   │   │   ├── models/      # TypeScript interfaces
│   │   │   ├── services/    # API services
│   │   │   ├── app.component.ts
│   │   │   └── app.routes.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── tsconfig.json
│   └── package.json     # Frontend dependencies
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

## Setup Instructions

### 1. Install MongoDB

Make sure MongoDB is installed and running on your system:
- Download from: https://www.mongodb.com/try/download/community
- Start MongoDB service: `mongod` or use MongoDB Compass

### 2. Backend Setup

```bash
cd backend
npm install
```

Configure environment variables in `backend/.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
NODE_ENV=development
```

Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the Angular development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Features

- RESTful API with Express.js
- MongoDB database integration with Mongoose
- Angular standalone components
- Product management (CRUD operations)
- Responsive design
- HTTP client for API communication
- Routing with Angular Router

## Development

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # Runs Angular dev server
```

## Testing the Application

1. Ensure MongoDB is running
2. Start the backend server (port 3000)
3. Start the frontend dev server (port 4200)
4. Open browser to `http://localhost:4200`
5. Use API endpoints to add products via Postman or similar tool

### Sample Product Data

Create a product via POST to `http://localhost:3000/api/products`:

```json
{
  "name": "Sample Product",
  "description": "This is a sample product",
  "price": 29.99,
  "category": "Electronics",
  "stock": 10,
  "imageUrl": "https://via.placeholder.com/200"
}
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Frontend
- Angular 17+
- TypeScript
- RxJS
- Angular Router
- HttpClient

## License

ISC

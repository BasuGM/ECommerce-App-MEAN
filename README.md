# 🛒 MEAN Stack E-Commerce Application

A full-featured e-commerce platform built with MongoDB, Express.js, Angular, and Node.js (MEAN Stack).

![MEAN Stack](https://img.shields.io/badge/Stack-MEAN-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

### 🔐 Authentication & Authorization
- **JWT-based Authentication** - Secure user authentication with JSON Web Tokens
- **Role-Based Access Control** - Separate interfaces for Users and Admins
- **User Registration & Login** - Easy onboarding with email validation
- **Password Security** - Bcrypt hashing for secure password storage

### 👥 User Features
- **Product Browsing** - View all available products with detailed information
- **Shopping Cart** - Add, update, and remove products from cart
- **Order Placement** - Secure checkout with shipping address
- **Order History** - Track all previous orders with status updates
- **Real-time Stock Updates** - Product availability reflected in real-time

### 🛠️ Admin Features
- **Product Management** 
  - ➕ Add new products with categories
  - ✏️ Edit existing product details
  - 🗑️ Delete products
  - 📊 View all products in a table format
- **User Management**
  - 👀 View all registered users
  - ✏️ Edit user details and roles
  - 🗑️ Remove users from the system
- **Order Management**
  - 📦 View all customer orders
  - 🔄 Update order status (Pending, Processing, Shipped, Delivered, Cancelled)
  - 📋 Detailed order information in modal view
  - 👤 Customer and shipping details

### 🎨 UI/UX Features
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Active Navigation Highlighting** - Visual feedback for current page
- **Sticky Header** - Easy navigation throughout the site
- **Modal Interfaces** - Clean popup forms for CRUD operations
- **Status Badges** - Color-coded order and product statuses
- **Loading States** - User-friendly loading indicators

---

## 🏗️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database (MongoDB Atlas)
- **Mongoose** - ODM for MongoDB
- **JWT** - Token-based authentication
- **Bcrypt** - Password hashing

### Frontend
- **Angular 21** - Frontend framework with standalone components
- **TypeScript** - Type-safe JavaScript
- **RxJS** - Reactive programming
- **Angular Router** - Client-side routing with guards
- **FormsModule** - Template-driven forms

---

## 📂 Project Structure

```
ecommerce/
├── backend/
│   ├── models/
│   │   ├── product.model.js
│   │   ├── user.model.js
│   │   └── order.model.js
│   ├── controllers/
│   │   ├── product.controller.js
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   └── order.controller.js
│   ├── routes/
│   │   ├── product.routes.js
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   └── order.routes.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── admin.middleware.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   └── src/
│       └── app/
│           ├── components/
│           │   ├── home/
│           │   ├── product-list/
│           │   ├── cart/
│           │   ├── checkout/
│           │   ├── my-orders/
│           │   ├── login/
│           │   ├── register/
│           │   ├── manage-products/
│           │   ├── manage-users/
│           │   ├── manage-orders/
│           │   └── modals/
│           ├── services/
│           │   ├── auth.service.ts
│           │   ├── product.service.ts
│           │   ├── cart.service.ts
│           │   ├── order.service.ts
│           │   └── user.service.ts
│           ├── guards/
│           │   ├── auth.guard.ts
│           │   ├── admin.guard.ts
│           │   └── non-admin.guard.ts
│           ├── interceptors/
│           │   └── auth.interceptor.ts
│           └── models/
│               ├── product.model.ts
│               └── auth.model.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** (or local MongoDB installation) - [Sign Up](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

### Installation & Setup

#### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd ecommerce
```

#### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the following content and replace with your values:
```

Create a `.env` file in the `backend` directory:

```env
PORT=3000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/ecommerce
JWT_SECRET=your-secret-key-change-in-production-123456789
NODE_ENV=development
```

```bash
# Start the backend server
npm run dev
```

The backend server will run on **http://localhost:3000**

#### 3️⃣ Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Start the Angular development server
npm start
```

The frontend will run on **http://localhost:4200**

---

## 🎮 Usage

### For Users

1. **Register** - Create a new account with role "user"
2. **Login** - Access your account
3. **Browse Products** - View all available products
4. **Add to Cart** - Select products and add them to your cart
5. **Checkout** - Enter shipping information and place your order
6. **Track Orders** - View your order history and status

### For Admins

1. **Register** - Create account with role "admin"
2. **Login** - Access admin dashboard
3. **Manage Products** - Add, edit, or delete products
4. **Manage Users** - View and edit user information
5. **Manage Orders** - View all orders and update their status

---

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders` - Get user's orders (authenticated)
- `GET /api/orders/all` - Get all orders (admin only)
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get single user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

---

## 🛡️ Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes with guards
- ✅ HTTP interceptor for automatic token attachment
- ✅ Role-based middleware on backend
- ✅ Input validation on both frontend and backend

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ using the MEAN Stack

---

## 📧 Support

For support, email support@ecommerce.com or create an issue in the repository.

---

## 🔮 Future Enhancements

- 💳 Payment gateway integration (Stripe/PayPal)
- 🔍 Advanced product search and filtering
- ⭐ Product reviews and ratings
- 📸 Image upload functionality
- 📧 Email notifications for orders
- 📊 Admin analytics dashboard
- 🎁 Discount codes and coupons
- 📱 Mobile app version
- 🌐 Multi-language support
- 📦 Inventory management system

---

**Happy Shopping! 🛍️**

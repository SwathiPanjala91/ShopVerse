# 🛍️ ShopVerse - Full-Stack E-Commerce Web Application

ShopVerse is a modern full-stack E-Commerce web application that enables users to browse products, manage their shopping cart, securely place orders, and track purchases. It also provides an administrative dashboard for managing products, categories, users, and customer orders.

Built using the **MERN Stack (MongoDB, Express.js, React, Node.js)** with secure JWT authentication, role-based authorization, and responsive design, ShopVerse delivers a complete online shopping experience.

---

# 🚀 Features

## 🔐 Authentication & Authorization

- User Registration
- Secure Login & Logout
- JWT Authentication
- Password Encryption using bcrypt
- Protected Routes
- Role-Based Access Control (Admin & User)
- User Profile Management

---

## 🛒 Product Catalog

- Browse Products
- View Product Details
- Search Products
- Filter by Category
- Filter by Brand
- Filter by Price Range
- Sort Products
- Pagination Support
- Product Ratings
- Stock Availability

---

## 🛍️ Shopping Cart

- Add Products to Cart
- Update Quantity
- Remove Items
- Clear Cart
- Automatic Price Calculation
- Tax & Shipping Calculation
- Grand Total Calculation

---

## 💳 Checkout

- Shipping Address
- Billing Address
- Order Summary
- Place Order
- Order Confirmation
- Unique Order Number Generation

---

## 📦 Order Management

### User

- View Order History
- View Order Details
- Track Order Status

### Admin

- View All Orders
- Update Order Status
- Cancel Orders
- Search Orders

Order Status

- Pending
- Processing
- Shipped
- Delivered
- Cancelled

---

## 🛠️ Product Management (Admin)

- Create Product
- Update Product
- Delete Product
- Manage Inventory
- Upload Product Images
- Product Categories

---

## 📂 Category Management

- Create Categories
- Update Categories
- Delete Categories
- View Categories

---

## 👥 User Management (Admin)

- View Users
- Manage User Roles
- Disable/Enable Users
- View User Activity

---

## 📊 Dashboard

### User Dashboard

- Profile
- My Orders
- Shopping Cart
- Account Settings

### Admin Dashboard

- Total Users
- Total Products
- Total Orders
- Revenue Statistics
- Recent Orders
- Low Stock Alerts

---

## 📱 Responsive Design

- Mobile Friendly
- Tablet Friendly
- Desktop Friendly

---

## ✨ Additional Features

- Responsive UI
- Toast Notifications
- Loading Spinners
- Confirmation Dialogs
- Empty State Screens
- Centralized Error Handling
- RESTful APIs
- Clean UI with Tailwind CSS

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- React Router DOM
- Tailwind CSS
- Axios
- React Hook Form
- Context API
- React Icons

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- dotenv
- CORS

---

# 📂 Folder Structure

```
shopverse/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# 📡 REST API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get logged-in user |

---

## Products

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/products` | Create product (Admin) |
| PUT | `/api/products/:id` | Update product (Admin) |
| DELETE | `/api/products/:id` | Delete product (Admin) |

---

## Categories

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/categories` | Get categories |
| POST | `/api/categories` | Create category |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |

---

## Cart

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/cart` | View cart |
| POST | `/api/cart` | Add product to cart |
| PUT | `/api/cart/:id` | Update cart item |
| DELETE | `/api/cart/:id` | Remove cart item |

---

## Orders

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/orders` | Get user orders |
| GET | `/api/orders/:id` | Get order details |
| POST | `/api/orders` | Place new order |
| PUT | `/api/orders/:id` | Update order status (Admin) |
| DELETE | `/api/orders/:id` | Cancel/Delete order |

---

# 🗄️ Database Models

## User

- Name
- Email
- Password
- Role
- Phone
- Address

## Category

- Name
- Description

## Product

- Name
- Description
- Category
- Price
- Discount
- Stock
- Brand
- SKU
- Images
- Rating

## Cart

- User
- Products
- Quantity

## Order

- User
- Products
- Shipping Address
- Billing Address
- Payment Method
- Total Amount
- Order Status

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/SwathiPanjala91/shopverse.git
cd shopverse
```

---

## Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Run the backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

# 🌐 Environment Variables

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173
```

---

# 📷 Screenshots

Add screenshots after completing the project.

- Home Page
- Product Catalog
- Product Details
- Shopping Cart
- Checkout
- User Dashboard
- Admin Dashboard
- Orders Page

---

# 🔒 Security Features

- JWT Authentication
- Password Hashing with bcrypt
- Protected Routes
- Role-Based Authorization
- Input Validation
- Secure REST APIs
- Centralized Error Handling

---

# 🎯 Learning Outcomes

- Full-Stack MERN Development
- REST API Design
- Authentication & Authorization
- MongoDB Integration
- Shopping Cart Implementation
- Order Processing
- Admin Dashboard Development
- Responsive UI Design

---

# 🚀 Future Enhancements

- Payment Gateway Integration (Stripe/Razorpay)
- Wishlist
- Product Reviews & Ratings
- Coupon & Discount System
- Email Notifications
- Inventory Alerts
- Sales Analytics Dashboard
- Cloudinary Image Upload
- Invoice Generation (PDF)
- Multi-Vendor Support
- Progressive Web App (PWA)
- Docker Deployment

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👩‍💻 Author

**Swathi Panjala**

- GitHub: https://github.com/SwathiPanjala91

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub!

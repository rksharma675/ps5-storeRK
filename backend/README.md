# PS5 Store Backend API

Backend REST API for PS5 DualSense Controllers E-commerce platform built with **Node.js**, **Express.js**, and **MongoDB**.

## 🎓 Academic Project

This backend demonstrates:
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT Authentication** - Secure user authentication
- **REST API Design** - RESTful endpoint architecture
- **MVC Pattern** - Model-View-Controller structure

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── productController.js  # Product CRUD operations
│   ├── orderController.js    # Order management
│   └── cartController.js     # Cart operations
├── models/
│   ├── User.js              # User schema
│   ├── Product.js           # Product schema
│   ├── Order.js             # Order schema
│   └── Cart.js              # Cart schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── productRoutes.js     # Product endpoints
│   ├── orderRoutes.js       # Order endpoints
│   └── cartRoutes.js        # Cart endpoints
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── errorHandler.js      # Error handling
├── seed/
│   └── seedDatabase.js      # Database seeding
├── .env.example             # Environment variables template
├── package.json             # Dependencies
└── server.js                # Entry point
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use **MongoDB Atlas** (cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)

### Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure `.env` file:**
   ```env
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/ps5-store
   
   # For MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ps5-store
   
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_super_secret_jwt_key_change_this
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start MongoDB** (if using local):
   ```bash
   # macOS/Linux
   mongod
   
   # Windows
   "C:\Program Files\MongoDB\Server\5.0\bin\mongod.exe"
   ```

6. **Seed the database with sample data:**
   ```bash
   npm run seed
   ```

7. **Start the server:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

8. **Verify API is running:**
   - Open browser: `http://localhost:5000`
   - Health check: `http://localhost:5000/api/health`

## 📡 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| PUT | `/api/auth/profile` | Update profile | Private |

### Products (`/api/products`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products` | Get all products (with filters) | Public |
| GET | `/api/products/featured` | Get featured products | Public |
| GET | `/api/products/:id` | Get single product | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |

**Query Parameters for GET /api/products:**
- `color` - Filter by color (e.g., `Midnight Black`)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `sortBy` - Sort: `price-asc`, `price-desc`, `name`, `newest`
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)
- `search` - Search by name

### Cart (`/api/cart`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/cart` | Get user's cart | Private |
| POST | `/api/cart/items` | Add item to cart | Private |
| PUT | `/api/cart/items/:productId` | Update item quantity | Private |
| DELETE | `/api/cart/items/:productId` | Remove item | Private |
| DELETE | `/api/cart` | Clear cart | Private |

### Orders (`/api/orders`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/orders` | Create order | Public* |
| GET | `/api/orders` | Get user's orders | Private |
| GET | `/api/orders/:id` | Get single order | Public* |
| PUT | `/api/orders/:id/status` | Update order status | Admin |

*Guest checkout allowed

## 🔐 Authentication

The API uses **JWT (JSON Web Tokens)** for authentication.

### How to authenticate requests:

1. **Register or login** to get a token
2. **Include token** in request headers:
   ```
   Authorization: Bearer YOUR_JWT_TOKEN
   ```

### Example using fetch:

```javascript
const response = await fetch('http://localhost:5000/api/cart', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

## 📦 Sample Data

After running `npm run seed`, you'll have:

- **6 PS5 DualSense Controllers** (various colors)
- **1 Admin user:**
  - Email: `admin@ps5store.com`
  - Password: `admin123`

## 🧪 Testing API with Postman/Thunder Client

### 1. Register User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Get Products
```http
GET http://localhost:5000/api/products?color=Midnight Black&sortBy=price-asc
```

### 4. Add to Cart (requires auth)
```http
POST http://localhost:5000/api/cart/items
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "productId": "PRODUCT_ID_HERE",
  "quantity": 1
}
```

### 5. Create Order
```http
POST http://localhost:5000/api/orders
Content-Type: application/json

{
  "items": [...],
  "shippingInfo": {...},
  "paymentMethod": "credit-card",
  "pricing": {...}
}
```

## 🔧 Troubleshooting

### MongoDB Connection Issues

**Error:** `MongooseServerSelectionError`
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- For Atlas: Whitelist your IP address

### Port Already in Use

**Error:** `EADDRINUSE`
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 PID
```

### JWT Secret

- Never commit your JWT secret to version control
- Generate secure secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## 🎯 Next Steps for Academic Project

1. **Test all endpoints** using Postman/Thunder Client
2. **Connect frontend** to this backend (see Frontend Integration guide)
3. **Add validation** - Enhance input validation
4. **Error handling** - Implement comprehensive error handling
5. **Security** - Add rate limiting, helmet.js, etc.
6. **Documentation** - Generate API docs with Swagger
7. **Testing** - Write unit tests with Jest/Mocha

## 📚 Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **morgan** - HTTP logger

## 📝 License

MIT License - Academic Project

---

**Built for demonstrating Node.js, Express.js, and MongoDB concepts**

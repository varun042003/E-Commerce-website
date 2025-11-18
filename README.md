# 🛍️ VarunStore - Full Stack E-commerce Application

A modern, production-ready e-commerce platform built with **Node.js/Express/MongoDB** backend and **Angular 16 + Tailwind CSS** frontend, featuring JWT authentication, shopping cart, and checkout functionality with Indian localization.

![Tech Stack](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## ✨ Features

### 🎨 Frontend
- **Modern UI/UX** with glassmorphism effects and smooth animations
- **Responsive Design** optimized for desktop, tablet, and mobile
- **Blue/Cyan gradient theme** throughout the application
- **Product catalog** with 12 production-ready items with real images
- **Shopping cart** with real-time badge counter
- **User authentication** (register/login) with JWT tokens
- **Indian checkout** with all states, PIN code validation, and phone number

### 🔧 Backend
- **RESTful API** with Express.js
- **JWT Authentication** for secure routes
- **MongoDB** with in-memory fallback for easy setup
- **Cart management** embedded in User model
- **Order processing** with shipping address capture
- **Product seeding** endpoint for quick setup

### 💰 Indian Localization
- **Indian Rupee (₹)** pricing throughout
- **All 36 Indian States & UTs** in checkout dropdown
- **6-digit PIN code** validation
- **Indian phone number** format (+91)
- **Indian address format** (Flat/Apartment style)
- **Payment options** mentioning UPI, Cards, Net Banking, Wallets, COD

---

## 🚀 Quick Start

### One-Click Launch (macOS)

1. Double-click **`start.command`** in the project root
2. Wait for ~15 seconds for servers to start
3. Browser will open automatically at `http://localhost:4200`

That's it! 🎉

### Manual Start

If you prefer to run manually:

```bash
# Terminal 1 - Start Backend
cd server
node server.js

# Terminal 2 - Start Frontend
cd client
npm start
```

Then open `http://localhost:4200` in your browser.

---

## 📋 Prerequisites

- **Node.js** v16+ ([Download](https://nodejs.org/))
- **npm** v7+ (comes with Node.js)
- **Modern browser** (Chrome, Firefox, Safari, Edge)

---

## 📦 Installation

### First Time Setup

```bash
# Clone or download the project
cd "Varun T"

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

---

## 🏗️ Project Structure

```
Varun T/
├── start.command          # One-click launcher script (macOS)
├── README.md             # This file
├── server/               # Backend (Node.js + Express + MongoDB)
│   ├── server.js         # Main server entry point
│   ├── .env              # Environment variables (JWT secret)
│   ├── package.json      # Backend dependencies
│   ├── controllers/      # Business logic
│   │   ├── auth.controller.js
│   │   ├── product.controller.js
│   │   ├── cart.controller.js
│   │   └── order.controller.js
│   ├── models/           # MongoDB schemas
│   │   ├── user.model.js
│   │   ├── product.model.js
│   │   └── order.model.js
│   ├── routes/           # API endpoints
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   ├── cart.routes.js
│   │   └── order.routes.js
│   └── middleware/       # JWT verification
│       └── auth.middleware.js
└── client/               # Frontend (Angular 16 + Tailwind)
    ├── angular.json      # Angular configuration
    ├── tailwind.config.js
    ├── package.json      # Frontend dependencies
    └── src/
        ├── index.html
        ├── main.ts
        ├── styles.css    # Global styles + Tailwind
        └── app/
            ├── app.component.ts
            ├── app.config.ts
            ├── app.routes.ts
            ├── components/   # UI components
            ├── services/     # API services
            ├── guards/       # Route guards
            └── models/       # TypeScript interfaces
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products/seed` - Seed database with sample products

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/remove/:productId` - Remove item from cart

### Orders (Protected)
- `POST /api/orders/checkout` - Create order with shipping address

---

## 🎮 Usage Guide

### 1. Register Account
- Click **"Login"** in header → **"Sign up"**
- Enter name, email, and password
- Automatically logged in after registration

### 2. Browse Products
- View 12 products on home page
- Click product card to see details
- See price in Indian Rupees (₹)

### 3. Add to Cart
- Click **"Add to cart"** button
- Must be logged in (redirects to login if not)
- Cart badge shows total item count

### 4. View Cart
- Click **"Cart"** in header
- Update quantities with +/- buttons
- Remove items with "Remove" button
- See total in ₹

### 5. Checkout
- Click **"Proceed to Checkout"** in cart
- Fill Indian address form:
  - Full name
  - Address (Flat/Apartment style)
  - City
  - Select State from dropdown (36 options)
  - 6-digit PIN code
  - Phone number
- Click **"Place Order (Cash on Delivery)"**
- Order confirmation shown

---

## 🛠️ Configuration

### Backend (.env)
Located at `server/.env`:

```env
JWT_SECRET=your-secret-key-here-change-in-production-12345
PORT=5001
MONGO_URI=mongodb://localhost:27017/ecommerce-memory
```

### Frontend
API URL configured in `client/src/index.html`:

```html
<script>
  window.API_URL = 'http://localhost:5001/api';
</script>
```

---

## 📱 Ports

- **Backend API**: `http://localhost:5001`
- **Frontend UI**: `http://localhost:4200`

---

## 🗄️ Database

The application uses **in-memory MongoDB** by default for easy setup (no MongoDB installation required). Data is reset when server restarts.

### Seed Products
Products are automatically seeded when you first call:
```bash
curl -X POST http://localhost:5001/api/products/seed
```

Or visit the app and products will load (seed endpoint called internally).

---

## 🎨 UI Features

### Design Elements
- **Glassmorphism** - Backdrop blur effects on cards
- **Gradient text** - Blue to cyan gradients
- **Smooth animations** - Fade-in, scale, and hover effects
- **Shadow layers** - Multiple shadow depths for depth
- **Rounded corners** - Rounded-2xl and rounded-3xl throughout

### Color Palette
- Primary: Blue (#2563EB) to Cyan (#06B6D4)
- Success: Green (#10B981) to Emerald (#059669)
- Error: Red (#EF4444) to Pink (#EC4899)
- Neutral: Gray scales

---

## 🔒 Security

- **JWT tokens** for authentication (stored in localStorage)
- **Password hashing** with bcryptjs
- **Protected routes** require valid JWT
- **CORS enabled** for cross-origin requests
- **Input validation** on forms

---

## 🧪 Testing

### Test User Account
Already created in database:
```
Email: test@example.com
Password: password123
```

### API Testing
```bash
# Health check
curl http://localhost:5001/api/ping

# Get products
curl http://localhost:5001/api/products

# Register user
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"user@test.com","password":"pass123"}'
```

---

## 🐛 Troubleshooting

### Server won't start
- Check if port 5001 is already in use: `lsof -i :5001`
- Kill existing process: `kill -9 <PID>`
- Check `server.log` for error details

### Frontend won't start
- Check if port 4200 is in use: `lsof -i :4200`
- Delete `node_modules` and run `npm install` again
- Check `client.log` for error details

### Cart not working
- Ensure you're logged in (check for token in localStorage)
- Check browser console for errors
- Verify backend is running on port 5001

### Compilation errors
- Clear Angular cache: `rm -rf .angular`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be v16+)

---

## 📝 Product Catalog

The app includes 12 real products with Unsplash images:

1. **Sony WH-1000XM5 Headphones** - ₹33,199
2. **Apple MacBook Pro 14"** - ₹1,65,999
3. **Nike Air Max 270** - ₹12,449
4. **Canon EOS R6 Mark II** - ₹2,07,499
5. **Minimalist Leather Watch** - ₹16,599
6. **Samsung Galaxy S24 Ultra** - ₹99,599
7. **Herman Miller Aeron Chair** - ₹1,15,785
8. **Bose SoundLink Revolve+** - ₹24,899
9. **Patagonia Better Sweater** - ₹11,619
10. **Dyson V15 Detect** - ₹53,949
11. **Ray-Ban Aviator Sunglasses** - ₹14,109
12. **Kindle Paperwhite** - ₹11,619

---

## 🚧 Development

### Adding New Products
Edit `server/controllers/product.controller.js` and restart server.

### Modifying Styles
Global styles: `client/src/styles.css`
Component styles: Inline in component files

### Adding Routes
1. Create route in `client/src/app/app.routes.ts`
2. Create component in `client/src/app/components/`
3. Update navigation in `header.component.ts`

---

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- mongodb-memory-server - In-memory database
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- cors - Cross-origin requests
- dotenv - Environment variables

### Frontend
- @angular/core - Angular framework
- @angular/router - Routing
- rxjs - Reactive programming
- tailwindcss - Utility CSS framework

---

## 🌟 Features in Detail

### Cart Badge Counter
- Shows total number of items (not unique products)
- Updates in real-time when adding/removing items
- Red gradient badge on cart icon
- Hides when cart is empty
- Syncs across login/logout

### Authentication Flow
1. User registers/logs in
2. JWT token stored in localStorage
3. Token sent with all protected API requests
4. Token verified by auth middleware
5. Expired tokens redirect to login

### Responsive Design
- Mobile: Single column, touch-friendly
- Tablet: 2-column grid
- Desktop: 4-column grid
- All images maintain aspect ratio
- Text scales appropriately

---

## 📄 License

This project is created for educational purposes.

---

## 👨‍💻 Author

**Varun T**

---

## 🎯 Future Enhancements

- [ ] Product search and filters
- [ ] Product categories
- [ ] User profile page
- [ ] Order history
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Payment gateway integration (Razorpay/PayTM)
- [ ] Admin dashboard
- [ ] Product inventory management
- [ ] Dark mode
- [ ] Multi-language support

---

## 💡 Tips

- **Clear cart**: Login and remove items manually or clear localStorage
- **Reset database**: Restart server (in-memory DB clears)
- **Check logs**: `server.log` and `client.log` for debugging
- **Development mode**: Frontend auto-reloads on code changes
- **Production build**: Run `ng build` in client folder

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review logs in `server.log` and `client.log`
3. Ensure all dependencies are installed
4. Verify ports 4200 and 5001 are available

---

**Happy Shopping! 🛒✨**


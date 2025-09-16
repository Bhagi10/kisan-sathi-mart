# Kisan Sathi Mart

## 🚀 Project Overview
Kisan Sathi Mart is a platform connecting farmers, sellers, and customers for trading agricultural products. It features product listings, order management, forums, weather and mandi price integrations, and more.

## ⚡️ Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd kisan-sathi-mart-main
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the applications
#### Start the backend server
```bash
node backend/server.cjs
```
#### Start the frontend development server
```bash
npm run dev
```

- The frontend will typically run at [http://localhost:8080](http://localhost:8080)
- The backend will typically run at [http://localhost:5001](http://localhost:5001)

---

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- TypeScript
- Tailwind CSS
- React Router
- Context API

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- Axios

**Integrations:**
- WeatherStack API (weather)
- Data.gov.in Mandi API (market prices)
- Groq/OpenAI API (chatbot, placeholder)
- (Planned) Razorpay/Stripe (payments, placeholder)

---

## 🔑 API Keys Used

- **WeatherStack API Key:**  
  `224789b18a63f9079d4eb7ea2a501a36`
- **Mandi API Key (data.gov.in):**  
  `579b464db66ec23bdd00000189fd708b3b584fb950d1c5adec725094`

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signin` — Sign in a user (buyer, seller, or farmer)

### User Registration
- `POST /api/buyers` — Register a new buyer
- `POST /api/sellers` — Register a new seller
- `POST /api/farmers` — Register a new farmer

### User Data
- `GET /api/buyers` — Get all buyers
- `GET /api/sellers` — Get all sellers
- `GET /api/sellers/:id` — Get seller by ID
- `GET /api/sellers/email/:email` — Get seller by email
- `GET /api/farmers` — Get all farmers
- `GET /api/farmers/:id` — Get farmer by ID

### Products
- `POST /api/products` — Create a new product (by seller)
- `POST /api/farmer/products` — Create a new product (by farmer)
- `GET /api/products` — Get all available products (with filters)
- `GET /api/products/farmer/:farmerId` — Get products by farmer ID
- `GET /api/products/seller/:sellerId` — Get products by seller ID
- `GET /api/farmer/products/:farmerId` — Get all products for a farmer

### Orders
- `POST /api/orders` — Create a new order
- `GET /api/orders` — Get all orders
- `GET /api/seller/orders/:sellerId` — Get all orders for a seller

### Cart
- `POST /api/cart/add` — Add a product to the user's cart
- `GET /api/cart/:userId` — Get the cart for a user

### Customer Purchase
- `POST /api/customer/purchase` — Customer purchases a product

### Forum
- `POST /api/forum/posts` — Create a new forum post
- `GET /api/forum/posts` — Get all forum posts

### External APIs
- **Weather:**  
  `GET https://api.weatherstack.com/current?access_key=WEATHER_API_KEY&query=LOCATION`
- **Mandi Prices:**  
  `GET https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=MANDI_API_KEY&format=json&limit=100&filters[state]=STATE&filters[commodity]=COMMODITY`

### Chatbot & AI (Planned/Placeholder)
- `POST /api/chatbot/ask` — Placeholder for chatbot integration
- `POST /api/chat` — Uses Groq API for AI assistant

### Payment & Delivery (Planned/Placeholder)
- `POST /api/payment/checkout` — Placeholder for payment gateway integration
- `POST /api/delivery/track` — Placeholder for delivery tracking integration

---

## 📝 Notes
- All endpoints are prefixed with `/api`.
- Some endpoints require authentication (to be implemented with JWT or session).
- API keys are for development/testing; do not expose them in production.
- Payment and chatbot features are placeholders and need real integration for production.

# QuickCart - Next.js E-Commerce Demo App

A comprehensive e-commerce application built with Next.js 14, demonstrating multiple rendering strategies (SSG, ISR, SSR, CSR) with MongoDB integration.

## 🎯 Features

### Pages & Rendering Strategies

1. **Home Page (/)** - Static Site Generation (SSG)
   - Displays all products from MongoDB
   - Client-side search and filter functionality
   - Products fetched at build time

2. **Product Detail (/products/[slug])** - Incremental Static Regeneration (ISR)
   - Pre-generated product pages
   - Revalidates every 60 seconds
   - Dynamic price and inventory updates

3. **Inventory Dashboard (/dashboard)** - Server-Side Rendering (SSR)
   - Real-time data on every request
   - Shows total products and low stock alerts
   - Live inventory monitoring

4. **Admin Panel (/admin)** - Client-Side Rendering (CSR)
   - Add, edit products via API
   - Protected with API key authentication
   - Real-time form validation and feedback

5. **Recommendations (/recommendations)** - Server Components (Bonus)
   - Top 3 recommended products
   - Server-side rendering with client-side wishlist button

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: MongoDB + Mongoose
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: lucide-react

## 📦 Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=quickcart
ADMIN_API_KEY=Arpita123@#
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. Seed the database (optional):
```bash
curl -X POST http://localhost:3000/api/seed
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

### MongoDB Connection
- The app uses MongoDB with Mongoose ODM
- Global connection caching prevents connection pool issues
- Database name: `quickcart`

### Product Schema
```javascript
{
  id: String (UUID),
  name: String,
  slug: String,
  description: String,
  price: Number,
  category: String,
  inventory: Number,
  image: String,
  lastUpdated: Date
}
```

## 🔌 API Routes

### Public Endpoints
- `GET /api/products` - Fetch all products
- `GET /api/products/[slug]` - Fetch single product by slug

### Protected Endpoints (Require x-api-key header)
- `POST /api/products` - Create new product
- `PUT /api/products/update/[id]` - Update product

### Utility
- `POST /api/seed` - Seed database with sample data

## 🎨 Design System

### Color Palette
- Primary: Orange (orange-500, orange-600)
- Secondary: Purple (purple-500, purple-600)
- Accent: Pink (pink-500)
- Success: Green
- Danger: Red

### Components
- ProductCard: Reusable product display
- SearchBar: Client-side filtering
- ProductForm: Admin CRUD operations
- WishlistButton: Client-side interactivity

## 🧪 Testing API Endpoints

### Fetch All Products
```bash
curl http://localhost:3000/api/products
```

### Create Product (Protected)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "x-api-key: Arpita123@#" \
  -d '{
    "name": "Test Product",
    "description": "A test product",
    "price": 29.99,
    "category": "Test",
    "inventory": 10
  }'
```

### Update Product (Protected)
```bash
curl -X PUT http://localhost:3000/api/products/update/[product-id] \
  -H "Content-Type: application/json" \
  -H "x-api-key: Arpita123@#" \
  -d '{"price": 39.99, "inventory": 5}'
```

## 📁 Project Structure

```
/app
  /api
    /products
      route.js (GET, POST)
      /[slug]/route.js (GET)
      /update/[id]/route.js (PUT)
    /seed/route.js
  /dashboard/page.js (SSR)
  /admin/page.js (CSR)
  /products/[slug]/page.js (ISR)
  /recommendations/page.js (Server Components)
  page.js (SSG)
  layout.js
/components
  ProductCard.jsx
  SearchBar.jsx
  ProductForm.jsx
  WishlistButton.jsx
/lib
  db.js
  /models/Product.js
/data
  sampleData.js
```

## 🔑 Key Features

### Rendering Strategies Explained

1. **SSG (Static Site Generation)**
   - Home page pre-rendered at build time
   - Fast performance, cached content
   - Client-side filtering for interactivity

2. **ISR (Incremental Static Regeneration)**
   - Product pages regenerated every 60 seconds
   - Balance between static and dynamic
   - Updates prices/inventory automatically

3. **SSR (Server-Side Rendering)**
   - Dashboard fetches fresh data on every request
   - Always up-to-date inventory information
   - Perfect for real-time dashboards

4. **CSR (Client-Side Rendering)**
   - Admin panel fetches data after page load
   - Interactive forms and immediate feedback
   - Protected API routes with key validation

5. **Server Components**
   - Recommendations rendered server-side
   - Client components for interactive features
   - Best of both worlds

## 🛡️ Security

- API key authentication for protected routes
- Environment variable for sensitive data
- Input validation on forms
- Error handling for all database operations

## 🚢 Deployment

This app is ready to deploy on Vercel:

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy!

## 📝 Notes

- Uses UUID instead of MongoDB ObjectID for easier JSON serialization
- Global MongoDB connection caching prevents connection issues
- Vibrant color scheme with orange and purple gradients
- Responsive design with Tailwind CSS
- All routes include proper error handling

## 🎓 Learning Outcomes

This project demonstrates:
- Next.js 14 App Router patterns
- Multiple rendering strategies in one app
- MongoDB integration with Mongoose
- API route protection
- Modern UI with shadcn/ui
- Full-stack TypeScript/JavaScript patterns
- RESTful API design

---

Built with ❤️ using Next.js 14
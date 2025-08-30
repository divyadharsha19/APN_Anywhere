# Apn Anywhere E-commerce Application

**"You can trust us"** - A complete full-stack e-commerce solution for a family-run dhal and masala business.

## 🚀 Features

### Core E-commerce Features
- **Home Page**: Featured products, categories, search functionality
- **Product Catalog**: Advanced filtering, sorting, pagination, grid/list views
- **Shopping Cart**: Add/remove items, quantity management, order summary
- **Checkout Process**: Multi-step checkout with address management
- **User Authentication**: JWT-based login/register with protected routes
- **Order Management**: Order history, status tracking, repeat orders

### Business-Specific Features
- **Price Alerts**: Notify users of price changes
- **Smart Reminders**: Purchase reminders based on order history
- **Market Rates**: Real-time price tracking and trends
- **Inventory Management**: Stock tracking with low-stock alerts

### Admin Features
- **Dashboard**: Comprehensive overview with analytics
- **Inventory Management**: Product CRUD, stock management
- **Pricing Management**: Price updates with history tracking
- **Discount Management**: Create and manage promotional offers
- **Order Fulfillment**: Order status updates, delivery management

### Customer Support
- **Contact Form**: Multi-category inquiry system
- **FAQ Section**: Comprehensive help documentation
- **Live Support**: Contact information and business hours

## 🛠 Tech Stack

### Frontend
- **React 18** with functional components and hooks
- **Tailwind CSS** for responsive design
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** enabled for cross-origin requests
- **Multer** for file uploads

## 📁 Project Structure

```
apn-anywhere/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── layout/     # Header, Footer
│   │   │   └── ui/         # UI components
│   │   ├── pages/          # Page components
│   │   │   ├── admin/      # Admin pages
│   │   │   └── ...         # User pages
│   │   ├── store/          # Redux store
│   │   │   └── slices/     # Redux slices
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Express.js API
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── server.js           # Main server file
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd apn-anywhere
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file with your configuration
   cp .env.example .env
   
   # Start the server
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   
   # Start the development server
   npm start
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/apn-anywhere
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

## 📱 Demo Credentials

### Customer Account
- **Email**: customer@example.com
- **Password**: password123

### Admin Account
- **Email**: admin@apnanywhere.com
- **Password**: admin123

## 🎯 Key Features Implemented

### 1. Home Module ✅
- Hero section with business branding
- Featured products carousel
- Category navigation (Pulses, Spices, Special Offers)
- Search functionality
- Business highlights and trust indicators

### 2. Product Catalog ✅
- Grid and list view options
- Advanced filtering (category, price range, availability)
- Sorting options (price, name, rating)
- Pagination with customizable page sizes
- Product ratings and reviews display
- Quick add to cart functionality

### 3. Cart & Checkout ✅
- Persistent cart across sessions
- Quantity management with stock validation
- Order summary with tax calculations
- Multi-step checkout process
- Address management
- Order confirmation with details

### 4. User Authentication ✅
- JWT-based authentication
- Protected routes
- User registration with validation
- Password reset functionality
- Profile management
- Address book management

### 5. Order Management ✅
- Complete order history
- Real-time status tracking
- Order details with timeline
- Repeat order functionality
- Cancel order option
- Download invoice/receipt

### 6. Price Alert System ✅
- Subscribe to product price alerts
- Email/SMS notifications (placeholder)
- Price history tracking
- Alert management dashboard

### 7. Smart Reminders ✅
- Purchase pattern analysis
- Automated reminder notifications
- Customizable reminder preferences
- Stock-based suggestions

### 8. Market Rate Updates ✅
- Real-time price tracking
- Historical price charts
- Market trend analysis
- Admin price update interface

### 9. Admin Dashboard ✅
- Sales analytics and KPIs
- Order management overview
- User activity monitoring
- Inventory alerts
- Revenue tracking

### 10. Inventory Management ✅
- Product CRUD operations
- Stock level monitoring
- Low stock alerts
- Bulk operations
- Product availability toggle

### 11. Pricing & Discounts ✅
- Dynamic pricing management
- Discount creation and management
- Promotional campaigns
- Price history tracking
- Bulk pricing updates

### 12. Order Fulfillment ✅
- Order status management
- Delivery tracking
- Estimated delivery dates
- Order priority system
- Bulk status updates

### 13. Customer Support ✅
- Contact form with categories
- FAQ section with search
- Business information display
- Support ticket system (basic)

### 14. Reviews & Ratings ✅
- Product review system
- Star ratings
- Review moderation
- Helpful votes
- Review analytics

## 🔧 Development Scripts

### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

### Backend
```bash
npm run dev        # Start with nodemon
npm start          # Start production server
npm run seed       # Seed database with sample data
```

## 🌟 Business Logic

### Dhal & Masala Specific Features
- **Product Categories**: Pulses, Spices, Grains, Oil Seeds
- **Unit Management**: kg, grams, packets, pieces
- **Quality Indicators**: Organic, Premium, Regular grades
- **Seasonal Pricing**: Market-based price fluctuations
- **Bulk Discounts**: Quantity-based pricing tiers

### Family Business Touch
- **Trust Indicators**: Family story, quality guarantees
- **Personal Service**: Direct contact with owners
- **Traditional Values**: Heritage and authenticity
- **Customer Relationships**: Personalized recommendations

## 📊 Database Schema

### Key Collections
- **Users**: Customer and admin accounts
- **Products**: Dhal, spices, and related items
- **Orders**: Purchase transactions and history
- **Cart**: Shopping cart items
- **Reviews**: Product ratings and feedback
- **Notifications**: Alerts and reminders
- **Discounts**: Promotional offers

## 🔒 Security Features
- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Rate limiting (planned)
- SQL injection prevention

## 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimization
- Touch-friendly interfaces
- Progressive Web App ready
- Cross-browser compatibility

## 🚀 Deployment Ready
- Environment-based configuration
- Production build optimization
- Docker support (planned)
- CI/CD pipeline ready
- Monitoring and logging setup

## 🤝 Contributing
This is a complete e-commerce solution built for a family dhal and masala business. The codebase is well-structured and documented for easy maintenance and feature additions.

## 📞 Support
For any questions or support regarding this application:
- Email: support@apnanywhere.com
- Phone: +91 98765 43210

---

**Built with ❤️ for the Apn Anywhere family business**

*"You can trust us" - Quality products, reliable service, family values*


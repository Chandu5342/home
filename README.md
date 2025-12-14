# HomeMadeConnect - Food Delivery Platform

A comprehensive, multi-role food delivery platform connecting customers with home chefs (HomeMakers) and drivers. Built with React, Vite, and modern web technologies.

## Features

### 🍳 For HomeMakers (Sellers)
- **Dashboard**: Real-time overview of orders, earnings, and kitchen activity
- **Menu Management**: Create, edit, and manage your dishes with detailed information
- **Order Management**: Accept, track, and manage customer orders with real-time updates
- **Kitchen Schedule**: Set availability and working hours
- **Reviews & Ratings**: View and respond to customer feedback
- **Earnings Tracking**: Monitor income and request payouts
- **Profile Management**: Manage kitchen information and chef profile

### 🛒 For Customers (Buyers)
- **Marketplace**: Browse dishes and HomeMakers with advanced filtering
- **Dish Details**: View detailed information including ingredients, allergens, and reviews
- **Shopping Cart**: Add items, manage quantities, and proceed to checkout
- **Order Tracking**: Real-time order status updates with interactive timeline
- **Order History**: View past orders and reorder favorites
- **Profile & Addresses**: Manage delivery addresses and food preferences
- **Favorites**: Save preferred HomeMakers for quick access

### 🚗 For Drivers
- **Dashboard**: View available deliveries and earnings overview
- **Delivery Management**: Accept and manage delivery requests
- **Real-time Navigation**: Turn-by-turn delivery tracking
- **Status Updates**: Update delivery progress at each step
- **Proof of Delivery**: Photo and signature capture
- **Earnings Tracking**: Monitor daily, weekly, and monthly income
- **Vehicle Management**: Manage vehicle information and service area

### 🌐 Platform Features
- **Multilingual Support**: English, Spanish, and French
- **Real-time Notifications**: Order updates and delivery alerts
- **Chat System**: Communication between customers, HomeMakers, and drivers
- **Responsive Design**: Mobile-first approach with tablet and desktop support
- **Beautiful UI**: Modern, warm design with smooth animations
- **Role-based Authentication**: Secure login and role management

## Tech Stack

- **Frontend**: React 18 with Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS v4
- **State Management**: React Context API
- **Icons**: Lucide React
- **Animations**: CSS animations with Tailwind

## Project Structure

\`\`\`
src/
├── components/          # Shared components
│   ├── DashboardLayout.jsx
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   └── NotificationPanel.jsx
├── contexts/           # React Context providers
│   ├── AuthContext.jsx
│   ├── LanguageContext.jsx
│   ├── NotificationContext.jsx
│   └── CartContext.jsx
├── data/              # Sample data and translations
│   ├── sampleData.js
│   └── translations.js
├── modals/            # Modal components
│   ├── SignupModal.jsx
│   ├── LoginModal.jsx
│   ├── AddDishModal.jsx
│   └── ChatModal.jsx
├── pages/             # Page components organized by role
│   ├── Landing.jsx
│   ├── customer/
│   │   ├── CustomerDashboard.jsx
│   │   ├── Marketplace.jsx
│   │   ├── DishDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── CustomerOrders.jsx
│   │   ├── OrderTracking.jsx
│   │   └── CustomerProfile.jsx
│   ├── homemaker/
│   │   ├── HomeMakerDashboard.jsx
│   │   ├── MyMenu.jsx
│   │   ├── OrdersManagement.jsx
│   │   ├── KitchenSchedule.jsx
│   │   ├── HomeMakerReviews.jsx
│   │   ├── Earnings.jsx
│   │   └── HomeMakerProfile.jsx
│   └── driver/
│       ├── DriverDashboard.jsx
│       ├── DeliveriesList.jsx
│       ├── DeliveryDetail.jsx
│       ├── DriverEarnings.jsx
│       └── DriverProfile.jsx
├── App.jsx            # Main app component with routing
├── main.jsx          # Application entry point
├── index.css         # Global styles and design tokens
└── App.css           # App-specific styles
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd homemade-connect
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open your browser and navigate to `http://localhost:5173`

### Default Login Credentials

You can sign up with any email and password combination. The app will create a mock user based on your selected role:
- **Customer**: Browse marketplace, order food, track deliveries
- **HomeMaker**: Manage menu, accept orders, track earnings
- **Driver**: Accept deliveries, manage routes, track earnings

## Design System

### Color Palette
- **Primary**: `#ff6b35` - Main brand color for primary actions
- **Secondary**: `#f7931e` - Accent color for highlights
- **Success**: `#06d6a0` - Success states and confirmations
- **Warning**: `#ffd93d` - Warnings and alerts
- **Danger**: `#ef476f` - Errors and destructive actions
- **Info**: `#118ab2` - Informational messages

### Typography
- System font stack with optimized fallbacks
- Consistent heading hierarchy
- Readable line heights (1.4-1.6 for body text)

### Layout Principles
- Mobile-first responsive design
- Flexbox for most layouts
- CSS Grid for complex 2D layouts
- Consistent spacing scale using Tailwind

## Key Features Implementation

### State Management
All application state is managed using React Context API:
- **AuthContext**: User authentication and profile management
- **LanguageContext**: Internationalization and translations
- **NotificationContext**: Real-time notifications
- **CartContext**: Shopping cart with persistent storage

### Routing
Protected routes based on user roles:
\`\`\`javascript
// Example: Customer-only route
<Route 
  path="/customer/dashboard" 
  element={user?.role === "customer" ? <CustomerDashboard /> : <Navigate to="/" />} 
/>
\`\`\`

### Multilingual Support
Easy language switching with translation keys:
\`\`\`javascript
const { t, changeLanguage } = useLanguage()
<h1>{t("app.name")}</h1>
\`\`\`

### Animations
Smooth, performant animations using CSS:
- `animate-fade-in`: Fade in effect
- `animate-slide-up`: Slide up with fade
- `animate-slide-down`: Slide down with fade
- `animate-scale-in`: Scale in with fade

## Sample Data

The app includes comprehensive sample data for demonstration:
- 3 HomeMakers with different cuisines
- 6+ dishes with detailed information
- Sample orders with various statuses
- Delivery requests for drivers
- Reviews and ratings

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size with Vite
- Lazy loading for route-based code splitting
- Optimized images and assets
- Smooth 60fps animations

## Future Enhancements

- Real-time updates with WebSockets
- Live map integration for delivery tracking
- Payment gateway integration
- Advanced search and recommendation engine
- Analytics dashboard
- Admin panel for platform management
- Push notifications
- Progressive Web App (PWA) support

## Contributing

This is a demonstration project. For production use, consider:
- Implementing a real backend API
- Adding proper authentication (JWT, OAuth)
- Integrating payment processing (Stripe, PayPal)
- Adding database (PostgreSQL, MongoDB)
- Implementing real-time features (Socket.io)
- Adding comprehensive testing (Jest, React Testing Library)
- Setting up CI/CD pipeline
- Implementing proper error handling and logging

## License

MIT License - feel free to use this project for learning and inspiration.

## Acknowledgments

- Design inspiration from modern food delivery platforms
- Icons by Lucide React
- Built with Vite and React for optimal developer experience
\`\`\`

```json file="" isHidden

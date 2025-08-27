# Mini E-commerce Application

A modern, responsive e-commerce web application built with React, Redux Toolkit, and Vite. Features a clean design with product browsing, shopping cart, favorites system, and contact form.

## 🚀 Features

- **Product Catalog**: Browse products with search and category filtering
- **Product Details**: Detailed product view with ratings and descriptions
- **Shopping Cart**: Add/remove items with quantity management
- **Favorites System**: Save and manage favorite products
- **Contact Form**: Customer support contact form
- **Responsive Design**: Mobile-first responsive design
- **State Management**: Redux Toolkit for global state management
- **Modern UI**: Clean, intuitive user interface

## 🛠️ Tech Stack

- **Frontend**: React 18, JSX
- **State Management**: Redux Toolkit, React Redux
- **Routing**: React Router DOM v6
- **Build Tool**: Vite
- **Styling**: CSS3 with modern layouts
- **API**: External product API integration

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CategoryFilter.jsx
│   ├── EmptyState.jsx
│   ├── ErrorState.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Loader.jsx
│   ├── ProductCard.jsx
│   ├── QuantitySelector.jsx
│   ├── RatingStars.jsx
│   └── SearchBar.jsx
├── hooks/              # Custom React hooks
│   └── useCachedFetch.js
├── pages/              # Page components
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Contact.jsx
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   └── ProductDetail.jsx
├── store/              # Redux store and slices
│   ├── cartSlice.js
│   ├── favoritesSlice.js
│   ├── productsSlice.js
│   └── store.js
├── utils/              # Utility functions
│   ├── constants.js
│   ├── currency.js
│   └── storage.js
├── App.jsx             # Main app component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mini-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` (or the port shown in terminal)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design Decisions

### Architecture
- **Component-Based Structure**: Modular, reusable components for maintainability
- **Redux Toolkit**: Centralized state management for cart, favorites, and products
- **Custom Hooks**: Encapsulated logic for data fetching and caching
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

### State Management
- **Products Slice**: Manages product data, loading states, and API calls
- **Cart Slice**: Handles shopping cart operations and persistence
- **Favorites Slice**: Manages user's favorite products
- **Local Storage**: Cart and favorites persist across browser sessions

### User Experience
- **Loading States**: Skeleton loaders and spinners for better perceived performance
- **Error Handling**: Graceful error states with retry functionality
- **Empty States**: Helpful messages when no data is available
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation

## ⚖️ Trade-offs & Considerations

### Performance
- **Bundle Size**: Using Vite for faster development and optimized builds
- **Image Loading**: Product images loaded on-demand for better performance
- **State Persistence**: Local storage for offline functionality vs. server-side storage

### Scalability
- **API Integration**: External product API for demo purposes vs. custom backend
- **State Structure**: Redux for complex state vs. simpler alternatives like Context API
- **Component Design**: Reusable components vs. page-specific implementations

### User Experience
- **Form Validation**: Client-side validation for immediate feedback
- **Navigation**: Single-page application for smooth transitions vs. traditional page loads
- **Mobile Experience**: Responsive design prioritizing mobile users

## 🎯 Bonus Enhancements

### Advanced Features
- **Favorites System**: Save and manage favorite products with Redux state
- **Contact Form**: Customer support form with validation
- **Responsive Footer**: Multi-section footer with navigation links
- **Product Ratings**: Visual star rating system
- **Quantity Management**: Smart quantity controls in cart and product details

### Performance Optimizations
- **Custom Hooks**: `useCachedFetch` for efficient data fetching
- **Lazy Loading**: Components loaded only when needed
- **State Persistence**: Cart and favorites saved to local storage
- **Error Boundaries**: Graceful error handling throughout the app

### Developer Experience
- **ESLint Configuration**: Code quality and consistency
- **Vite Configuration**: Fast development and optimized builds
- **TypeScript Ready**: Easy migration path to TypeScript
- **Component Library**: Reusable UI components for rapid development

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

### Hosting Options
- **Vercel**: Easy deployment with automatic builds
- **Netlify**: Drag-and-drop deployment
- **GitHub Pages**: Free hosting for public repositories
- **AWS S3 + CloudFront**: Scalable static hosting

### Environment Variables
Create a `.env` file for production configurations:
```env
VITE_API_BASE_URL=your-api-url
VITE_APP_TITLE=Your App Title
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Redux Toolkit for simplified state management
- Vite for the fast build tool
- The e-commerce API providers for demo data


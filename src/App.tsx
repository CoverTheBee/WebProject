import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import PCBuilderPage from './pages/PCBuilderPage';
import PromotionsPage from './pages/PromotionsPage';
import XSearisPage from './pages/XSearisPage';
import ContactPage from './pages/ContactPage';
import ConfigsPage from './pages/ConfigsPage';
import ConfigDetailPage from './pages/ConfigDetailPage';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  badge?: string;
  badgeColor?: string;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Add Inter font
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          category: product.category
        }];
      }
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handlePageTransition = (newPage: string) => {
    if (newPage === currentPage) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 300);
  };

  const renderCurrentPage = () => {
    // Vérifier si c'est une page de détail de produit
    if (currentPage.startsWith('product-')) {
      const productId = parseInt(currentPage.replace('product-', ''));
      return <ProductDetailPage onAddToCart={handleAddToCart} productId={productId} onNavigate={handlePageTransition} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handlePageTransition} />;
      case 'products':
        return <ProductsPage onAddToCart={handleAddToCart} onNavigate={handlePageTransition} />;
      case 'pc-builder':
        return <PCBuilderPage onAddToCart={handleAddToCart} />;
      case 'configs':
        return <ConfigsPage />;
      case 'config-detail':
        return <ConfigDetailPage />;
      case 'promotions':
        return <PromotionsPage onAddToCart={handleAddToCart} />;
      case 'xsearis':
        return <XSearisPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E121C] to-[#252C3F] text-white font-['Inter'] overflow-x-hidden">
      <Navbar 
        onCartClick={() => setIsCartOpen(true)}
        cartCount={cartCount}
        currentPage={currentPage}
        onNavigate={handlePageTransition}
      />
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
      <main className={`transition-all duration-500 ease-in-out ${
        isTransitioning 
          ? 'opacity-0 transform translate-y-4 scale-98' 
          : 'opacity-100 transform translate-y-0 scale-100'
      }`}>
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
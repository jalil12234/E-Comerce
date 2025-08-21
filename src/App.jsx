import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import TopBanner from './components/Banner/TopBanner';
import Navbar from './components/Navbar/Navbar';
import CategorySidebar from './components/CategorySidebar/CategorySidebar';
import ProductSlider from './components/FlashSales/ProductSlider';
import Category from './components/Category/Category';
import BestSelling from './components/BestSelling/BestSelling';
import MusicPromo from './components/MusicPromo/MusicPromo';
import FeaturedSection from './components/FeaturedSection/FeaturedSection';
import Footer from './components/Footer/Footer';
import InfoSection from './components/InfoSection/InfoSection';
import BackToTopButton from './components/BackToTopButton/BackToTopButton';
import Wishlist from './components/Wishlist/Wishlist';
import { WishlistProvider } from './components/Wishlist/WishlistContext';
import Cart from './components/Cart/Cart';
import { CartProvider } from './components/Cart/CartContext';
import Checkout from './components/Checkout/Checkout';
// Optional pages
import About from './pages/About';
import Contact from './pages/Contact';
import Signup from './pages/Signup';
import Login from './pages/login';

function Home() {
  return (
    <>
      <CategorySidebar />
      <ProductSlider />
      <Category />
      <BestSelling />
      <MusicPromo />
      <FeaturedSection />
      <InfoSection />
      <Footer />
      <BackToTopButton />
    </>
  );
}

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
      <Router>
        <TopBanner />
        <Navbar />
        <hr className="navbar-divider" />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Navigate to="/" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
             <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>
      </CartProvider>
    </WishlistProvider>
    
  );
}

export default App;

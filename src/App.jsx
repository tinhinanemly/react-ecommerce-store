import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import ProductSection from "./components/ProductsSection";
import Home from "./components/Home";
import Footer from "./components/Footer";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import ContextProvider, { CartContextProvider } from "./components/context/context";
import HeaderNavigation from "./components/HeaderNavigation";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ContextProvider>
      <CartContextProvider>
        <ScrollToTop />
        <HeaderNavigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductSection />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
        <Footer />
      </CartContextProvider>
    </ContextProvider>
  );
}

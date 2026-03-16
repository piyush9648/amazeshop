import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { CartProvider } from './CartContext';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
          <Navbar />
          <main className="max-w-7xl mx-auto py-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          
          <footer className="bg-white border-t border-zinc-100 py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">A</span>
                  </div>
                  <span className="text-xl font-bold tracking-tight">AmazeShop</span>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Your premier destination for high-quality lifestyle products. We curate the best so you can live your best.
                </p>
              </div>
              
              <div>
                <h4 className="font-bold mb-4">Shop</h4>
                <ul className="space-y-2 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">All Products</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">New Arrivals</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">Best Sellers</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">Deals</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">Shipping Info</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition-colors">Contact Us</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Newsletter</h4>
                <p className="text-sm text-zinc-500 mb-4">Get the latest updates and special offers.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="flex-1 bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                  <button className="bg-zinc-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-zinc-100 text-center text-xs text-zinc-400">
              © 2026 AmazeShop. All rights reserved. Built with React & Node.js.
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

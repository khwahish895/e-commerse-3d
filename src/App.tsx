import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, Github, Menu, Search, User, ArrowRight } from 'lucide-react';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { Scene } from './components/Scene';
import { getProductRecommendation } from './services/geminiService';
import confetti from 'canvas-confetti';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<{ recommendation: string; reason: string } | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#ec4899', '#f59e0b']
    });
    alert('Thank you for your order! (Demo only)');
    setCart([]);
    setIsCartOpen(false);
  };

  useEffect(() => {
    if (cart.length > 0 && !aiRecommendation) {
      const fetchRecommendation = async () => {
        setIsLoadingAi(true);
        const rec = await getProductRecommendation(cart.map(i => i.name));
        setAiRecommendation(rec);
        setIsLoadingAi(false);
      };
      fetchRecommendation();
    } else if (cart.length === 0) {
      setAiRecommendation(null);
    }
  }, [cart.length]);

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-black font-sans selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-black tracking-tighter">LUMINA</h1>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
              <a href="#" className="hover:text-black transition-colors">Shop</a>
              <a href="#" className="hover:text-black transition-colors">Collections</a>
              <a href="#" className="hover:text-black transition-colors">About</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-black text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold mb-6">
              <Sparkles className="w-3 h-3" />
              NEW ARRIVAL 2026
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8">
              FUTURE OF <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-600">
                SHOPPING.
              </span>
            </h2>
            <p className="text-xl text-gray-500 max-w-md mb-10 leading-relaxed">
              Experience products in immersive 3D before you buy. Crafted for the modern digital lifestyle.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-black text-white rounded-2xl font-bold hover:bg-gray-800 transition-all active:scale-95">
                Shop Collection
              </button>
              <button className="px-8 py-4 bg-white border border-black/10 rounded-2xl font-bold hover:bg-gray-50 transition-all active:scale-95">
                View Lookbook
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-[4rem] blur-3xl" />
            <Scene shape="torus" color="#6366f1" autoRotate />
          </motion.div>
        </div>
      </section>

      {/* AI Recommendation Banner */}
      {aiRecommendation && (
        <section className="px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto bg-gradient-to-r from-indigo-600 to-violet-700 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-indigo-200"
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-indigo-200 text-sm font-bold mb-4">
                  <Sparkles className="w-4 h-4" />
                  AI POWERED SUGGESTION
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Complete your set with a <span className="underline decoration-pink-400">{aiRecommendation.recommendation}</span>
                </h3>
                <p className="text-indigo-100 text-lg opacity-90">
                  "{aiRecommendation.reason}"
                </p>
              </div>
              <button className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all whitespace-nowrap">
                Explore Now
              </button>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </motion.div>
        </section>
      )}

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-black tracking-tight mb-2">Featured Products</h2>
            <p className="text-gray-500">Discover our curated selection of premium goods.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm font-bold group cursor-pointer">
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-black/5 py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h1 className="text-2xl font-black tracking-tighter mb-6">LUMINA</h1>
            <p className="text-gray-500 max-w-sm mb-8">
              Redefining the digital shopping experience through immersive technology and thoughtful design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Audio</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Tech</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium uppercase tracking-widest">
          <p>© 2026 LUMINA DIGITAL. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

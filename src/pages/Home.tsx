import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden rounded-3xl mx-4 mt-4">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-8 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-xl space-y-6"
            >
              <span className="inline-block bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Summer Collection 2026
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Elevate Your <span className="text-emerald-400">Lifestyle</span>
              </h1>
              <p className="text-zinc-300 text-lg">
                Discover our curated selection of premium products designed for the modern individual. Quality meets style in every piece.
              </p>
              <div className="flex gap-4">
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20">
                  Shop Now <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold transition-all">
                  View Lookbook
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Truck, title: "Free Shipping", desc: "On all orders over $100" },
          { icon: Shield, title: "Secure Payment", desc: "100% secure checkout process" },
          { icon: Zap, title: "Fast Delivery", desc: "24-hour dispatch on most items" }
        ].map((feature, i) => (
          <div key={i} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <feature.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900">{feature.title}</h3>
              <p className="text-sm text-zinc-500">{feature.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Featured Products</h2>
            <p className="text-zinc-500 mt-1">Our most popular items this week</p>
          </div>
          <button className="text-emerald-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            See All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-zinc-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

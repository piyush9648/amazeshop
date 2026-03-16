import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, RefreshCcw, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Loading...</div>;
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-square rounded-3xl overflow-hidden bg-zinc-100"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="text-4xl font-bold text-zinc-900 tracking-tight">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-lg">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-bold text-amber-700">{product.rating}</span>
              </div>
              <span className="text-zinc-400 text-sm">128 Reviews</span>
            </div>
            <p className="text-3xl font-bold text-zinc-900">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-zinc-600 text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="flex gap-4">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-zinc-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all shadow-lg shadow-zinc-900/10"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            <button className="flex-1 bg-white border border-zinc-200 text-zinc-900 py-4 rounded-2xl font-bold hover:bg-zinc-50 transition-all">
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-zinc-100">
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <Truck className="w-5 h-5 text-emerald-600" />
              <span>Free Delivery</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <RefreshCcw className="w-5 h-5 text-emerald-600" />
              <span>30-Day Returns</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>2-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

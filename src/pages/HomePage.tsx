import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap, Star } from 'lucide-react';
import { Product, Category } from '../types';
import API from '../services/api';
import { ProductCard } from '../components/products/ProductCard';

export const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          API.get('/products?limit=8'),
          API.get('/categories'),
        ]);
        setFeaturedProducts(prodRes.data.products || []);
        setCategories(catRes.data || []);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 p-8 sm:p-12 lg:p-16">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Premier Commerce</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
            Designed For Exceptional <br />
            <span className="text-indigo-400">Everyday Living</span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Discover precision-engineered audio, artisan leathercraft, trendsetting apparel, and intelligent home gear crafted to elevate your daily routine.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-indigo-600/25 transition-all hover:scale-[1.02]"
            >
              <ShoppingBag className="w-4 h-4" />
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/categories"
              className="inline-flex items-center gap-2 bg-zinc-800/80 hover:bg-zinc-800 text-zinc-200 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl border border-zinc-700 transition-all"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Browse Categories</h2>
            <p className="text-xs text-zinc-400">Explore hand-picked catalog collections</p>
          </div>
          <Link to="/categories" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-4 hover:border-zinc-700 transition-all hover:-translate-y-1"
            >
              <div className="aspect-video w-full rounded-xl overflow-hidden mb-3 bg-zinc-950">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-zinc-100 text-sm group-hover:text-indigo-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Seasonal Special Promotion */}
      <section className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2 text-center md:text-left z-10">
          <span className="bg-amber-500/10 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20 uppercase tracking-wider inline-block">
            ⚡ Special Offer
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Save 20% On Premium Tech & Essentials</h2>
          <p className="text-xs sm:text-sm text-zinc-300">Use promo code <span className="font-mono bg-zinc-950 px-2.5 py-1 rounded text-amber-300 font-bold border border-zinc-800">SHOPVERSE20</span> during checkout.</p>
        </div>
        <Link
          to="/products?sortBy=price-low"
          className="bg-white text-zinc-950 hover:bg-zinc-100 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shrink-0 transition-all hover:scale-105 z-10"
        >
          Shop Discount Deals
        </Link>
      </section>

      {/* Featured Products Catalog */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>Trending Drops</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Featured Arrivals</h2>
          </div>
          <Link to="/products" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            Browse All ({featuredProducts.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-zinc-900 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Customer Reviews */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Loved By Discriminating Shoppers</h2>
          <p className="text-xs text-zinc-400">Real customer feedback from verified Shopverse purchases</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed">
              "The AcousticPro headphones arrived within 2 days! Sound fidelity is sublime and active noise cancellation is standard-setting."
            </p>
            <div className="text-xs font-semibold text-white">Alex Rivera — Verified Customer</div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed">
              "Ordered the artisan leather backpack. Outstanding craftsmanship and rich finish! The seamless checkout and tracking was a breeze."
            </p>
            <div className="text-xs font-semibold text-white">Sarah Jenkins — Verified Customer</div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed">
              "The real-time order tracking timeline kept me updated from processing to doorstep delivery. Shopverse is my top store choice."
            </p>
            <div className="text-xs font-semibold text-white">Marcus Vance — Verified Customer</div>
          </div>
        </div>
      </section>
    </div>
  );
};

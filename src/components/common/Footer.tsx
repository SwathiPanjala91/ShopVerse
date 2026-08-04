import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, ShieldCheck, Truck, RefreshCw, Headset, Github, Twitter, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 pt-12 pb-8">
      {/* Service Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-950/60 text-indigo-400 rounded-xl border border-indigo-800/60">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Free Global Shipping</h4>
              <p className="text-xs text-zinc-400">On all orders over $100</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-950/60 text-emerald-400 rounded-xl border border-emerald-800/60">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Secure Checkout</h4>
              <p className="text-xs text-zinc-400">256-Bit SSL JWT Encryption</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-950/60 text-amber-400 rounded-xl border border-amber-800/60">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">30-Day Money Back</h4>
              <p className="text-xs text-zinc-400">Hassle-free return policy</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-sky-950/60 text-sky-400 rounded-xl border border-sky-800/60">
              <Headset className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">24/7 Priority Support</h4>
              <p className="text-xs text-zinc-400">Dedicated concierge service</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 text-sm">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="font-extrabold tracking-tight">Shop<span className="text-indigo-400">verse</span></span>
          </Link>
          <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
            Shopverse is a premier e-commerce destination bringing together curated fashion, high-tech electronics, designer home decor, and luxury accessories with frictionless shopping.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider text-[11px]">Explore</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/products" className="hover:text-indigo-400 transition-colors">All Products</Link></li>
            <li><Link to="/categories" className="hover:text-indigo-400 transition-colors">Categories</Link></li>
            <li><Link to="/cart" className="hover:text-indigo-400 transition-colors">Shopping Cart</Link></li>
            <li><Link to="/profile" className="hover:text-indigo-400 transition-colors">My Account</Link></li>
            <li><Link to="/admin" className="hover:text-indigo-400 transition-colors">Admin Portal</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider text-[11px]">Categories</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/products?category=Electronics" className="hover:text-indigo-400 transition-colors">Electronics</Link></li>
            <li><Link to="/products?category=Fashion" className="hover:text-indigo-400 transition-colors">Fashion</Link></li>
            <li><Link to="/products?category=Home%20%26%20Living" className="hover:text-indigo-400 transition-colors">Home & Living</Link></li>
            <li><Link to="/products?category=Fitness%20%26%20Sports" className="hover:text-indigo-400 transition-colors">Fitness & Sports</Link></li>
            <li><Link to="/products?category=Accessories" className="hover:text-indigo-400 transition-colors">Accessories</Link></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider text-[11px]">Newsletter</h4>
          <p className="text-xs text-zinc-400 mb-3 leading-normal">Subscribe to receive exclusive deals and new seasonal drop notifications.</p>
          <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Shopverse newsletter!'); }} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs rounded-xl px-3 py-2 pl-9 focus:outline-none focus:border-indigo-500"
              />
              <Mail className="w-4 h-4 text-zinc-500 absolute left-2.5 top-2.5" />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 rounded-xl shadow-md transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <p>© {new Date().getFullYear()} Shopverse Inc. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Security</a>
        </div>
      </div>
    </footer>
  );
};

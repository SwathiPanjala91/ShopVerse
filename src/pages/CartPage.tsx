import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, applyCoupon, removeCoupon, couponCode, couponDiscount } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [applying, setApplying] = useState(false);
  const navigate = useNavigate();

  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setApplying(true);
    await applyCoupon(couponInput);
    setApplying(false);
  };

  const discountAmount = cart ? (cart.subtotal * (couponDiscount / 100)) : 0;
  const finalGrandTotal = cart ? Math.max(0, cart.grandTotal - discountAmount) : 0;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 space-y-6">
        <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center mx-auto text-indigo-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-white">Your Shopping Cart is Empty</h2>
        <p className="text-xs text-zinc-400 leading-relaxed">
          Looks like you haven't added any items to your shopping cart yet. Explore our catalog and discover amazing deals!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 transition-transform hover:scale-105"
        >
          Start Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Shopping Cart</h1>
          <p className="text-xs text-zinc-400 mt-1">Review your items and proceed to secure checkout</p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1.5 p-2 rounded-xl bg-rose-950/30 border border-rose-900/50 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Cart
        </button>
      </div>

      {/* Main Cart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 justify-between"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover bg-zinc-950 shrink-0"
                />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase">{item.product.category}</span>
                  <Link to={`/products/${item.product._id}`} className="font-semibold text-white text-sm hover:text-indigo-400 line-clamp-1 block">
                    {item.product.name}
                  </Link>
                  <div className="text-xs text-zinc-400">
                    Unit Price: <span className="text-white font-medium">${item.priceAtAddition.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Quantity Controls & Line Price */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                <div className="flex items-center bg-zinc-950 rounded-xl border border-zinc-800">
                  <button
                    onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                    className="p-1.5 text-zinc-300 hover:text-white"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-white">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                    className="p-1.5 text-zinc-300 hover:text-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-sm font-bold text-white">
                    ${(item.priceAtAddition * item.quantity).toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.product._id)}
                  className="p-2 text-zinc-400 hover:text-rose-400 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 pt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary Side Card */}
        <div className="space-y-6">
          {/* Coupon Code Section */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
              <Tag className="w-4 h-4 text-indigo-400" />
              Apply Coupon Code
            </h4>

            {couponCode ? (
              <div className="flex items-center justify-between bg-emerald-950/80 border border-emerald-800 p-3 rounded-xl text-xs text-emerald-300 font-semibold">
                <span>Code '{couponCode}' Applied (-{couponDiscount}%)</span>
                <button onClick={removeCoupon} className="text-rose-400 hover:underline text-[11px]">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleCouponSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. SHOPVERSE20"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-xl px-3 py-2 uppercase focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={applying}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
                >
                  {applying ? 'Applying...' : 'Apply'}
                </button>
              </form>
            )}
          </div>

          {/* Price Breakdown Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-3">Order Summary</h3>

            <div className="space-y-2 text-xs text-zinc-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-white">${cart.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-semibold text-white">${cart.tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="font-semibold text-white">
                  {cart.shippingCharge === 0 ? <span className="text-emerald-400">FREE</span> : `$${cart.shippingCharge.toFixed(2)}`}
                </span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Coupon Discount ({couponDiscount}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-800 pt-3 flex justify-between items-baseline">
              <span className="font-bold text-white text-sm">Grand Total</span>
              <span className="text-2xl font-extrabold text-indigo-400">${finalGrandTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Encrypted 256-bit Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

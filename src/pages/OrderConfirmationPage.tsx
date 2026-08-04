import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, Clock, Printer, ArrowRight, ShieldCheck } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import API from '../services/api';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      try {
        setLoading(true);
        const { data } = await API.get(`/orders/${orderId}`);
        setOrder(data);
      } catch (err) {
        console.error('Error loading order details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center space-y-4 animate-pulse">
        <div className="h-16 w-16 bg-slate-900 rounded-full mx-auto"></div>
        <div className="h-8 w-64 bg-slate-900 rounded mx-auto"></div>
        <div className="h-48 bg-slate-900 rounded-3xl"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-xl font-bold text-white">Order Not Found</h2>
        <p className="text-xs text-slate-400">Could not retrieve order details for ID #{orderId}.</p>
        <Link to="/products" className="inline-block bg-blue-600 text-white font-semibold text-xs px-5 py-2.5 rounded-xl">
          Return to Shop
        </Link>
      </div>
    );
  }

  const statuses: OrderStatus[] = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const currentIdx = statuses.indexOf(order.orderStatus);

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      {/* Confirmation Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4 relative overflow-hidden">
        <div className="w-16 h-16 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/50">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Payment Confirmed</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Order #{order.orderNumber}</h1>
          <p className="text-xs text-slate-400 mt-1">
            Thank you for your purchase! A confirmation email has been dispatched to your inbox.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 transition-colors"
        >
          <Printer className="w-4 h-4" /> Print Invoice
        </button>
      </div>

      {/* Order Tracking Status Timeline */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          Live Order Status Tracker
        </h3>

        <div className="relative flex items-center justify-between">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-800 z-0"></div>
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 transition-all duration-500 z-0"
            style={{ width: `${(Math.max(0, currentIdx) / (statuses.length - 1)) * 100}%` }}
          ></div>

          {statuses.map((st, idx) => {
            const isDone = idx <= currentIdx;
            const isCurrent = idx === currentIdx;
            return (
              <div key={st} className="relative z-10 flex flex-col items-center gap-2">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isDone
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-4 ring-slate-900'
                      : 'bg-slate-800 text-slate-500 ring-4 ring-slate-900'
                  }`}
                >
                  {idx + 1}
                </div>
                <span className={`text-[11px] font-semibold ${isCurrent ? 'text-blue-400' : isDone ? 'text-slate-200' : 'text-slate-500'}`}>
                  {st}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Item Details & Shipping Address */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">Order Invoice Summary</h3>

        <div className="space-y-4">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 text-xs justify-between border-b border-slate-800/60 pb-3">
              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-slate-950 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">{item.name}</p>
                <p className="text-slate-400">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
              </div>
              <span className="font-bold text-white text-sm">${(item.quantity * item.price).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Address and Totals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-xs text-slate-300">
          <div className="space-y-1">
            <span className="font-bold text-white block">Shipping Address:</span>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>
            <p className="text-slate-400 pt-1">Payment Method: <span className="text-white font-medium">{order.paymentMethod}</span></p>
          </div>

          <div className="space-y-2 text-right">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (8%)</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${order.shippingCharge.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-400 font-semibold">
                <span>Discount</span>
                <span>-${order.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-slate-800 pt-2 flex justify-between font-bold text-white text-sm">
              <span>Grand Total</span>
              <span className="text-blue-400">${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-6 py-3 rounded-xl shadow-lg transition-transform hover:scale-105"
        >
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Plus,
  Trash2,
  Edit,
  DollarSign,
  TrendingUp,
  Search,
  Check,
  X,
  AlertCircle
} from 'lucide-react';
import { Product, Order, User, Category } from '../types';
import API from '../services/api';
import { useToast } from '../context/ToastContext';

export const AdminPage: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');

  // Data State
  const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0, totalProducts: 0, totalUsers: 0 });
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // New/Edit Product Form State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: 0,
    discount: 0,
    category: 'Electronics',
    brand: '',
    sku: '',
    stock: 20,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
    isAvailable: true,
  });

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [prodRes, orderRes, userRes, catRes] = await Promise.all([
        API.get('/products?limit=100'),
        API.get('/orders/admin/all'),
        API.get('/users/admin/all'),
        API.get('/categories'),
      ]);

      const fetchedProds = prodRes.data.products || [];
      const fetchedOrders = orderRes.data || [];
      const fetchedUsers = userRes.data || [];

      setProducts(fetchedProds);
      setOrders(fetchedOrders);
      setUsers(fetchedUsers);
      setCategories(catRes.data || []);

      const revenue = fetchedOrders.reduce((sum: number, o: Order) => sum + (o.totalAmount || 0), 0);

      setStats({
        totalRevenue: revenue,
        totalOrders: fetchedOrders.length,
        totalProducts: fetchedProds.length,
        totalUsers: fetchedUsers.length,
      });
    } catch (err) {
      console.error('Error fetching admin data:', err);
      showToast('Could not load admin dashboard data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Save / Edit Product handler
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProductId) {
        await API.put(`/products/${editingProductId}`, productForm);
        showToast('Product updated successfully!', 'success');
      } else {
        await API.post('/products', productForm);
        showToast('New product created successfully!', 'success');
      }
      setShowProductModal(false);
      setEditingProductId(null);
      fetchAdminData();
    } catch (err: any) {
      showToast(err.message || 'Error saving product.', 'error');
    }
  };

  // Delete product handler
  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      showToast('Product deleted.', 'info');
      fetchAdminData();
    } catch (err: any) {
      showToast('Failed to delete product.', 'error');
    }
  };

  // Update order status handler
  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status });
      showToast(`Order status changed to ${status}`, 'success');
      fetchAdminData();
    } catch (err: any) {
      showToast('Failed to update status.', 'error');
    }
  };

  const openCreateModal = () => {
    setEditingProductId(null);
    setProductForm({
      name: '',
      description: '',
      price: 99.99,
      discount: 0,
      category: categories[0]?.name || 'Electronics',
      brand: 'Nexus',
      sku: `NX-${Math.floor(1000 + Math.random() * 9000)}`,
      stock: 25,
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'],
      isAvailable: true,
    });
    setShowProductModal(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProductId(p._id);
    setProductForm({
      name: p.name,
      description: p.description,
      price: p.price,
      discount: p.discount,
      category: p.category,
      brand: p.brand,
      sku: p.sku,
      stock: p.stock,
      images: p.images,
      isAvailable: p.isAvailable,
    });
    setShowProductModal(true);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider mb-1">
            <LayoutDashboard className="w-4 h-4" />
            <span>Store Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Admin Management Dashboard</h1>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 flex gap-2 text-xs font-semibold overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === 'overview' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> Overview & Metrics
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === 'products' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Package className="w-4 h-4" /> Products ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === 'orders' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4" /> Customer Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === 'users' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" /> Registered Users ({users.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Total Store Revenue</span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-white">${stats.totalRevenue.toFixed(2)}</span>
                <div className="p-3 bg-emerald-950 text-emerald-400 rounded-2xl border border-emerald-800">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Total Orders</span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-white">{stats.totalOrders}</span>
                <div className="p-3 bg-blue-950 text-blue-400 rounded-2xl border border-blue-800">
                  <ShoppingBag className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Products Catalog</span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-white">{stats.totalProducts}</span>
                <div className="p-3 bg-indigo-950 text-indigo-400 rounded-2xl border border-indigo-800">
                  <Package className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Registered Customers</span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-white">{stats.totalUsers}</span>
                <div className="p-3 bg-amber-950 text-amber-400 rounded-2xl border border-amber-800">
                  <Users className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Recent Orders Overview</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                  <tr>
                    <th className="p-3">Order #</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o._id} className="hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-white">{o.orderNumber}</td>
                      <td className="p-3">{o.shippingAddress.name}</td>
                      <td className="p-3 font-bold text-blue-400">${o.totalAmount.toFixed(2)}</td>
                      <td className="p-3">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-800">
                          {o.orderStatus}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Product Inventory</h3>
            <span className="text-xs text-slate-400">{products.length} products listed</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-800/40">
                    <td className="p-3 flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-slate-950" />
                      <div>
                        <span className="font-semibold text-white block">{p.name}</span>
                        <span className="text-[10px] text-slate-400">{p.brand}</span>
                      </div>
                    </td>
                    <td className="p-3 font-mono text-slate-400">{p.sku}</td>
                    <td className="p-3">{p.category}</td>
                    <td className="p-3 font-bold text-white">${p.price.toFixed(2)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.stock > 0 ? 'bg-emerald-950 text-emerald-400' : 'bg-rose-950 text-rose-400'}`}>
                        {p.stock} in stock
                      </span>
                    </td>
                    <td className="p-3 space-x-2">
                      <button onClick={() => openEditModal(p)} className="p-1.5 bg-slate-800 text-blue-400 hover:text-white rounded-lg">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDeleteProduct(p._id)} className="p-1.5 bg-slate-800 text-rose-400 hover:text-white rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Order Management</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="p-3">Order #</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Items</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Change Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {orders.map((o) => (
                  <tr key={o._id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-white">{o.orderNumber}</td>
                    <td className="p-3">
                      <div>
                        <span className="font-semibold text-slate-200 block">{o.shippingAddress.name}</span>
                        <span className="text-[10px] text-slate-400">{o.shippingAddress.email}</span>
                      </div>
                    </td>
                    <td className="p-3">{o.items.length} items</td>
                    <td className="p-3 font-bold text-blue-400">${o.totalAmount.toFixed(2)}</td>
                    <td className="p-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-800">
                        {o.orderStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                        className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1 focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Registered Customer Accounts</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-white">{u.name}</td>
                    <td className="p-3 text-slate-300">{u.email}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${u.role === 'admin' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' : 'bg-slate-800 text-slate-300'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Add / Edit Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 my-8">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingProductId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Product Title</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Brand</label>
                  <input
                    type="text"
                    required
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Discount (%)</label>
                  <input
                    type="number"
                    value={productForm.discount}
                    onChange={(e) => setProductForm({ ...productForm, discount: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Stock Quantity</label>
                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Image URL</label>
                <input
                  type="text"
                  required
                  value={productForm.images[0]}
                  onChange={(e) => setProductForm({ ...productForm, images: [e.target.value] })}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="text-slate-300 block mb-1 font-semibold">Description</label>
                <textarea
                  rows={3}
                  required
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl p-3"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

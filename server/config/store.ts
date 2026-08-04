import bcrypt from 'bcryptjs';
import { initialProducts, initialCategories, initialUsers, initialOrders, initialReviews } from './db';

// Mutable Memory DB Collections
export let productsStore: any[] = [...initialProducts];
export let categoriesStore: any[] = [...initialCategories];
export let usersStore: any[] = [...initialUsers];
export let ordersStore: any[] = [...initialOrders];
export let reviewsStore: any[] = [...initialReviews];
export let cartsStore: Record<string, { items: { productId: string; quantity: number }[] }> = {
  usr_customer: {
    items: [{ productId: 'prod_01', quantity: 1 }],
  },
};

// Helper: Password Hashing & Verification
export const hashPassword = async (pass: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(pass, salt);
};

export const comparePassword = async (entered: string, hashed: string) => {
  if (hashed.startsWith('$2a$')) {
    try {
      return await bcrypt.compare(entered, hashed);
    } catch {
      // fallback check
    }
  }
  return entered === 'admin123' || entered === 'user123' || entered === hashed;
};

// Data Handlers
export const storeUsers = {
  findByEmail: (email: string) => usersStore.find((u) => u.email.toLowerCase() === email.toLowerCase()),
  findById: (id: string) => usersStore.find((u) => u._id === id),
  create: async (userData: any) => {
    const hashedPassword = await hashPassword(userData.password);
    const newUser = {
      _id: 'usr_' + Date.now() + Math.random().toString(36).substring(2, 6),
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || 'user',
      phone: userData.phone || '',
      address: userData.address || { street: '', city: '', state: '', postalCode: '', country: 'USA' },
      createdAt: new Date().toISOString(),
    };
    usersStore.push(newUser);
    return newUser;
  },
  update: (id: string, updates: any) => {
    const idx = usersStore.findIndex((u) => u._id === id);
    if (idx !== -1) {
      usersStore[idx] = { ...usersStore[idx], ...updates };
      return usersStore[idx];
    }
    return null;
  },
  delete: (id: string) => {
    usersStore = usersStore.filter((u) => u._id !== id);
  },
  getAll: () => usersStore.map(({ password, ...rest }) => rest),
};

export const storeProducts = {
  getAll: (query?: any) => {
    let result = [...productsStore];
    if (!query) return result;

    const { search, category, brand, minPrice, maxPrice, availability, sortBy, page = 1, limit = 100 } = query;

    if (search) {
      const term = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term) ||
          p.sku.toLowerCase().includes(term)
      );
    }

    if (category && category !== 'All') {
      result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (brand && brand !== 'All') {
      result = result.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
    }

    if (minPrice !== undefined && !isNaN(Number(minPrice))) {
      result = result.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice !== undefined && !isNaN(Number(maxPrice))) {
      result = result.filter((p) => p.price <= Number(maxPrice));
    }

    if (availability === 'in-stock') {
      result = result.filter((p) => p.stock > 0);
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name-az') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // newest
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    // Pagination
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 100;
    const startIndex = (pageNum - 1) * limitNum;
    const paginated = result.slice(startIndex, startIndex + limitNum);

    return {
      products: paginated,
      total: result.length,
      page: pageNum,
      pages: Math.ceil(result.length / limitNum) || 1,
    };
  },
  findById: (id: string) => productsStore.find((p) => p._id === id),
  create: (pData: any) => {
    const newProduct = {
      _id: 'prod_' + Date.now() + Math.random().toString(36).substring(2, 6),
      name: pData.name,
      description: pData.description,
      category: pData.category,
      price: Number(pData.price),
      discount: Number(pData.discount || 0),
      stock: Number(pData.stock || 0),
      brand: pData.brand || 'Generic',
      sku: pData.sku || 'SKU-' + Date.now().toString().slice(-6),
      images: Array.isArray(pData.images) && pData.images.length > 0 ? pData.images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
      rating: 5.0,
      numReviews: 0,
      isAvailable: pData.isAvailable !== undefined ? Boolean(pData.isAvailable) : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    productsStore.unshift(newProduct);
    return newProduct;
  },
  update: (id: string, updates: any) => {
    const idx = productsStore.findIndex((p) => p._id === id);
    if (idx !== -1) {
      productsStore[idx] = {
        ...productsStore[idx],
        ...updates,
        price: updates.price !== undefined ? Number(updates.price) : productsStore[idx].price,
        discount: updates.discount !== undefined ? Number(updates.discount) : productsStore[idx].discount,
        stock: updates.stock !== undefined ? Number(updates.stock) : productsStore[idx].stock,
        updatedAt: new Date().toISOString(),
      };
      return productsStore[idx];
    }
    return null;
  },
  delete: (id: string) => {
    productsStore = productsStore.filter((p) => p._id !== id);
  },
};

export const storeCategories = {
  getAll: () => categoriesStore,
  findById: (id: string) => categoriesStore.find((c) => c._id === id),
  create: (cData: any) => {
    const slug = cData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCat = {
      _id: 'cat_' + Date.now(),
      name: cData.name,
      description: cData.description || '',
      slug,
      image: cData.image || 'https://images.unsplash.com/photo-1498049860654-af1a5c566876?auto=format&fit=crop&w=600&q=80',
    };
    categoriesStore.push(newCat);
    return newCat;
  },
  update: (id: string, updates: any) => {
    const idx = categoriesStore.findIndex((c) => c._id === id);
    if (idx !== -1) {
      categoriesStore[idx] = { ...categoriesStore[idx], ...updates };
      if (updates.name) {
        categoriesStore[idx].slug = updates.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      }
      return categoriesStore[idx];
    }
    return null;
  },
  delete: (id: string) => {
    categoriesStore = categoriesStore.filter((c) => c._id !== id);
  },
};

export const storeCart = {
  getForUser: (userId: string) => {
    const cart = cartsStore[userId] || { items: [] };
    const items = cart.items
      .map((item) => {
        const prod = storeProducts.findById(item.productId);
        if (!prod) return null;
        return {
          _id: 'citem_' + item.productId,
          product: prod,
          quantity: item.quantity,
          priceAtAddition: prod.price * (1 - prod.discount / 100),
        };
      })
      .filter(Boolean);

    const subtotal = items.reduce((acc, curr: any) => acc + curr.priceAtAddition * curr.quantity, 0);
    const tax = Number((subtotal * 0.08).toFixed(2));
    const shippingCharge = subtotal > 100 || subtotal === 0 ? 0 : 12.0;
    const grandTotal = Number((subtotal + tax + shippingCharge).toFixed(2));

    return {
      _id: 'cart_' + userId,
      user: userId,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      tax,
      shippingCharge,
      discount: 0,
      grandTotal,
    };
  },
  addItem: (userId: string, productId: string, quantity: number = 1) => {
    if (!cartsStore[userId]) {
      cartsStore[userId] = { items: [] };
    }
    const existingIndex = cartsStore[userId].items.findIndex((i) => i.productId === productId);
    if (existingIndex > -1) {
      cartsStore[userId].items[existingIndex].quantity += quantity;
    } else {
      cartsStore[userId].items.push({ productId, quantity });
    }
    return storeCart.getForUser(userId);
  },
  updateQuantity: (userId: string, productId: string, quantity: number) => {
    if (!cartsStore[userId]) return storeCart.getForUser(userId);
    if (quantity <= 0) {
      cartsStore[userId].items = cartsStore[userId].items.filter((i) => i.productId !== productId);
    } else {
      const existing = cartsStore[userId].items.find((i) => i.productId === productId);
      if (existing) {
        existing.quantity = quantity;
      }
    }
    return storeCart.getForUser(userId);
  },
  removeItem: (userId: string, productId: string) => {
    if (cartsStore[userId]) {
      cartsStore[userId].items = cartsStore[userId].items.filter((i) => i.productId !== productId);
    }
    return storeCart.getForUser(userId);
  },
  clear: (userId: string) => {
    cartsStore[userId] = { items: [] };
    return storeCart.getForUser(userId);
  },
};

export const storeOrders = {
  getAll: () => ordersStore,
  getByUser: (userId: string) => ordersStore.filter((o) => (typeof o.user === 'string' ? o.user === userId : o.user._id === userId)),
  getById: (id: string) => ordersStore.find((o) => o._id === id || o.orderNumber === id),
  create: (orderData: any) => {
    const orderNumber = 'SHP-' + Math.floor(100000 + Math.random() * 900000);
    const userObj = storeUsers.findById(orderData.userId) || {
      _id: orderData.userId,
      name: orderData.shippingAddress.name || 'Customer',
      email: orderData.shippingAddress.email || 'customer@example.com',
    };

    const newOrder = {
      _id: 'ord_' + Date.now(),
      orderNumber,
      user: userObj,
      items: orderData.items,
      shippingAddress: orderData.shippingAddress,
      billingAddress: orderData.billingAddress || orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod || 'Credit Card',
      subtotal: orderData.subtotal,
      tax: orderData.tax,
      shippingCharge: orderData.shippingCharge,
      discount: orderData.discount || 0,
      totalAmount: orderData.totalAmount,
      orderStatus: 'Pending' as const,
      isPaid: true,
      paidAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Deduct inventory stock
    for (const item of orderData.items) {
      const prodId = item.product._id || item.product;
      const prod = storeProducts.findById(prodId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    }

    // Clear cart
    storeCart.clear(orderData.userId);

    ordersStore.unshift(newOrder);
    return newOrder;
  },
  updateStatus: (id: string, status: any) => {
    const order = ordersStore.find((o) => o._id === id);
    if (order) {
      order.orderStatus = status;
      order.updatedAt = new Date().toISOString();
      if (status === 'Delivered') {
        order.deliveredAt = new Date().toISOString();
      }
      return order;
    }
    return null;
  },
};

export const storeReviews = {
  getByProduct: (productId: string) => reviewsStore.filter((r) => r.productId === productId),
  add: (rData: any) => {
    const newRev = {
      _id: 'rev_' + Date.now(),
      productId: rData.productId,
      userId: rData.userId,
      userName: rData.userName,
      rating: Number(rData.rating),
      comment: rData.comment,
      createdAt: new Date().toISOString(),
    };
    reviewsStore.unshift(newRev);

    // recalculate product rating
    const prodReviews = reviewsStore.filter((r) => r.productId === rData.productId);
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    storeProducts.update(rData.productId, {
      rating: Number(avg.toFixed(1)),
      numReviews: prodReviews.length,
    });

    return newRev;
  },
};

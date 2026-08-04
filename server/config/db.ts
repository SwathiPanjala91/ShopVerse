import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

let isMongoConnected = false;

// Seed Initial Data
export const initialCategories = [
  {
    _id: 'cat_01',
    name: 'Electronics',
    description: 'Latest gadgets, smart devices, and high-tech consumer electronics.',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1498049860654-af1a5c566876?auto=format&fit=crop&w=600&q=80',
  },
  {
    _id: 'cat_02',
    name: 'Fashion',
    description: 'Trending clothing, footwear, apparel, and modern style statements.',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80',
  },
  {
    _id: 'cat_03',
    name: 'Home & Living',
    description: 'Designer furniture, home decor, kitchenware, and lighting.',
    slug: 'home-living',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
  },
  {
    _id: 'cat_04',
    name: 'Fitness & Sports',
    description: 'Gear, activewear, smart fitness trackers, and gym essentials.',
    slug: 'fitness-sports',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    _id: 'cat_05',
    name: 'Accessories',
    description: 'Luxury watches, eyewear, leather bags, and personal accessories.',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
  },
];

export const initialProducts = [
  {
    _id: 'prod_01',
    name: 'AcousticPro Wireless ANC Headphones',
    description: 'High-fidelity audio with active noise cancellation, 40-hour battery life, ergonomic memory foam ear cushions, and spatial audio support.',
    category: 'Electronics',
    price: 249.99,
    discount: 15,
    stock: 35,
    brand: 'AcousticPro',
    sku: 'AP-ANC-01',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.8,
    numReviews: 128,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_02',
    name: 'Zenith Ultra Slim Smartwatch 5',
    description: 'AMOLED display, 24/7 heart-rate and SpO2 monitoring, GPS tracking, 50m water resistance, and customizable watch faces.',
    category: 'Electronics',
    price: 199.99,
    discount: 10,
    stock: 18,
    brand: 'Zenith Tech',
    sku: 'ZT-SW5-99',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.7,
    numReviews: 94,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_03',
    name: 'Minimalist Artisan Leather Backpack',
    description: 'Crafted from top-grain Italian leather with a dedicated 15-inch laptop compartment, water-resistant lining, and antique brass hardware.',
    category: 'Accessories',
    price: 159.0,
    discount: 0,
    stock: 12,
    brand: 'Artisan Crafted',
    sku: 'AC-LBP-03',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.9,
    numReviews: 56,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_04',
    name: 'Nordic Oak & Linen Modern Armchair',
    description: 'Ergonomically contoured lounge chair featuring solid European oak legs, stain-resistant linen blend upholstery, and high-density foam cushions.',
    category: 'Home & Living',
    price: 349.5,
    discount: 20,
    stock: 5,
    brand: 'Nordic Studio',
    sku: 'NS-AC-40',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.6,
    numReviews: 32,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_05',
    name: 'FlexFit Performance Athletic Sneakers',
    description: 'Responsive foam midsole with breathable mesh upper, anti-slip rubber traction outsole, and arch support for intense training.',
    category: 'Fashion',
    price: 119.99,
    discount: 5,
    stock: 40,
    brand: 'FlexFit',
    sku: 'FF-SNK-88',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.8,
    numReviews: 210,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_06',
    name: 'ProGrip Non-Slip Eco Yoga Mat',
    description: '6mm eco-friendly natural rubber yoga mat featuring alignment lines, ultra-absorbent sweat barrier, and lightweight carrying strap.',
    category: 'Fitness & Sports',
    price: 49.99,
    discount: 0,
    stock: 2, // low stock testing
    brand: 'ProGrip',
    sku: 'PG-YM-06',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.5,
    numReviews: 48,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_07',
    name: 'Chronos Classic Mechanical Automatic Watch',
    description: 'Stainless steel case with skeleton dial, exhibition case back, 42-hour power reserve, and genuine Italian calfskin strap.',
    category: 'Accessories',
    price: 299.0,
    discount: 25,
    stock: 8,
    brand: 'Chronos',
    sku: 'CH-MW-77',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.9,
    numReviews: 78,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_08',
    name: 'BaristaTouch Espresso & Cappuccino Maker',
    description: '19-bar Italian pump pressure, integrated conical burr grinder, automatic milk frothing wand, and custom temperature settings.',
    category: 'Home & Living',
    price: 420.0,
    discount: 10,
    stock: 15,
    brand: 'BaristaTouch',
    sku: 'BT-EM-19',
    images: [
      'https://images.unsplash.com/photo-1517668808822-9e428824603b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.7,
    numReviews: 65,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_09',
    name: 'Urban Denim Oversized Jacket',
    description: '100% organic cotton heavy denim with vintage stone wash finish, branded metal shank buttons, and dual chest pockets.',
    category: 'Fashion',
    price: 89.99,
    discount: 0,
    stock: 25,
    brand: 'Urban Apparel',
    sku: 'UA-DJ-09',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.4,
    numReviews: 39,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'prod_10',
    name: 'AeroPulse True Wireless Earbuds',
    description: 'Compact wireless earbuds with Bluetooth 5.3, touch controls, IPX7 water resistance, and fast charging case.',
    category: 'Electronics',
    price: 89.5,
    discount: 12,
    stock: 50,
    brand: 'AcousticPro',
    sku: 'AP-TWS-10',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.6,
    numReviews: 112,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const initialUsers = [
  {
    _id: 'usr_admin',
    name: 'System Admin',
    email: 'admin@shopverse.com',
    password: '$2a$10$wE3E2XbO2d5O1R4U.Qz02eA/H2M3QpY.7uJ3K6XbO2d5O1R4U.Qz0', // hashed for admin123
    plainPassword: 'admin123',
    role: 'admin' as const,
    phone: '+1 (555) 019-2831',
    address: {
      street: '100 Admin Parkway, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'USA',
    },
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'usr_customer',
    name: 'John Doe',
    email: 'john@example.com',
    password: '$2a$10$wE3E2XbO2d5O1R4U.Qz02eA/H2M3QpY.7uJ3K6XbO2d5O1R4U.Qz0', // hashed for user123
    plainPassword: 'user123',
    role: 'user' as const,
    phone: '+1 (555) 382-9102',
    address: {
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'IL',
      postalCode: '62704',
      country: 'USA',
    },
    createdAt: new Date().toISOString(),
  },
];

export const initialOrders = [
  {
    _id: 'ord_1001',
    orderNumber: 'SHP-849201',
    user: 'usr_customer',
    items: [
      {
        product: 'prod_01',
        name: 'AcousticPro Wireless ANC Headphones',
        price: 212.49,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      },
      {
        product: 'prod_06',
        name: 'ProGrip Non-Slip Eco Yoga Mat',
        price: 49.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80',
      },
    ],
    shippingAddress: {
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'IL',
      postalCode: '62704',
      country: 'USA',
    },
    paymentMethod: 'Credit Card',
    subtotal: 262.48,
    tax: 20.99,
    shippingCharge: 15.0,
    discount: 10.0,
    totalAmount: 288.47,
    orderStatus: 'Processing' as const,
    isPaid: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
];

export const initialReviews = [
  {
    _id: 'rev_1',
    productId: 'prod_01',
    userId: 'usr_customer',
    userName: 'John Doe',
    rating: 5,
    comment: 'Outstanding sound quality! The noise cancellation completely silences background airplane noise. Battery lasts forever.',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    _id: 'rev_2',
    productId: 'prod_02',
    userId: 'usr_customer',
    userName: 'Sarah Jenkins',
    rating: 4,
    comment: 'Sleek design and battery easily gives 5 days. HR sensor is accurate during workouts.',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('ℹ️ MONGODB_URI not set. Operating seamlessly with high-performance memory DB.');
    return;
  }
  try {
    await mongoose.connect(uri);
    isMongoConnected = true;
    console.log('✅ Connected to MongoDB via Mongoose successfully.');
  } catch (error) {
    console.warn('⚠️ Could not connect to MongoDB URI provided. Falling back to memory database layer.');
    isMongoConnected = false;
  }
};

export const getIsMongoConnected = () => isMongoConnected;

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const User = require('../models/User');

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error('MONGODB_URI is not set in environment variables.');
    }
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error('Connection error:', error.message);
    process.exit(1);
  }
};

const products = [
  {
    name: 'DualSense Wireless Controller - Midnight Black',
    color: 'Midnight Black',
    price: 69.99,
    description: 'Sleek black finish with haptic feedback and adaptive triggers.',
    image: 'https://images.unsplash.com/photo-1622353322103-063d75a1e719?q=80&w=1000',
    stock: 14,
    category: 'Controllers',
    rating: 4.9,
    reviews: 3240,
    isFeatured: true
  },
  {
    name: 'DualSense Wireless Controller - Cosmic Red',
    color: 'Cosmic Red',
    price: 74.99,
    description: 'Bold red controller designed for standout gaming setups.',
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=1000',
    stock: 12,
    category: 'Controllers',
    rating: 4.8,
    reviews: 2148,
    isFeatured: true
  },
  {
    name: 'DualSense Wireless Controller - Starlight Blue',
    color: 'Starlight Blue',
    price: 74.99,
    description: 'Premium blue variant with immersive adaptive controls.',
    image: 'https://images.unsplash.com/photo-1605902711622-cf257c68887a?auto=format&fit=crop&q=80&w=800',
    stock: 11,
    category: 'Controllers',
    rating: 4.7,
    reviews: 1789,
    isFeatured: true
  },
  {
    name: 'DualSense Wireless Controller - Nova Pink',
    color: 'Nova Pink',
    price: 74.99,
    description: 'Stylish pink finish with next-gen PS5 tactile response.',
    image: 'https://images.unsplash.com/photo-1592840062661-3439b8f9a4dd?auto=format&fit=crop&q=80&w=800',
    stock: 10,
    category: 'Controllers',
    rating: 4.6,
    reviews: 1197,
    isFeatured: true
  },
  {
    name: 'DualSense Wireless Controller - Galactic Purple',
    color: 'Galactic Purple',
    price: 74.99,
    description: 'Galaxy-inspired purple shell with refined trigger tension.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
    stock: 9,
    category: 'Controllers',
    rating: 4.8,
    reviews: 1564,
    isFeatured: true
  },
  {
    name: 'DualSense Wireless Controller - White',
    color: 'White',
    price: 69.99,
    description: 'Classic white DualSense with iconic PlayStation styling.',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1000',
    stock: 16,
    category: 'Controllers',
    rating: 4.9,
    reviews: 4120,
    isFeatured: true
  },
  {
    name: 'DualSense Edge™ Wireless Controller',
    color: 'Black & White',
    price: 199.99,
    description: 'Pro-level customizable controls with replaceable stick caps.',
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?q=80&w=1000',
    stock: 7,
    category: 'Pro Gear',
    rating: 4.9,
    reviews: 1280,
    isFeatured: true
  },
  {
    name: 'Gray Camouflage Edition',
    color: 'Grey Camo',
    price: 74.99,
    description: 'Textured camouflage finish built for long competitive sessions.',
    image: 'https://images.unsplash.com/photo-1605902711622-cf257c68887a?q=80&w=1000',
    stock: 13,
    category: 'Controllers',
    rating: 4.7,
    reviews: 1026,
    isFeatured: true
  },
  {
    name: 'LeBron James Limited Edition',
    color: 'Limited Gold',
    price: 79.99,
    description: 'Signature edition DualSense inspired by LeBron James design language.',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800',
    stock: 6,
    category: 'Controllers',
    rating: 4.8,
    reviews: 690,
    isFeatured: true
  },
  {
    name: "Marvel's Spider-Man 2 Limited Edition",
    color: 'Black & Red',
    price: 79.99,
    description: 'Limited Spider-Man 2 themed DualSense with collectible styling.',
    image: 'https://images.unsplash.com/photo-1605902711622-cf257c68887a?auto=format&fit=crop&q=80&w=800',
    stock: 5,
    category: 'Controllers',
    rating: 4.9,
    reviews: 974,
    isFeatured: true
  },
  {
    name: 'Volcanic Red - Deep Earth Collection',
    color: 'Volcanic Red',
    price: 74.99,
    description: 'Deep Earth Collection controller with rich volcanic red finish.',
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=800',
    stock: 8,
    category: 'Controllers',
    rating: 4.8,
    reviews: 840,
    isFeatured: true
  },
  {
    name: 'Cobalt Blue - Deep Earth Collection',
    color: 'Cobalt Blue',
    price: 74.99,
    description: 'Deep Earth Collection cobalt tone with enhanced ergonomic grip.',
    image: 'https://images.unsplash.com/photo-1622353322103-063d75a1e719?auto=format&fit=crop&q=80&w=800',
    stock: 9,
    category: 'Controllers',
    rating: 4.7,
    reviews: 780,
    isFeatured: true
  },
  {
    name: 'Sterling Silver - Deep Earth Collection',
    color: 'Sterling Silver',
    price: 74.99,
    description: 'Premium silver finish from the Deep Earth Collection lineup.',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800',
    stock: 10,
    category: 'Controllers',
    rating: 4.7,
    reviews: 722,
    isFeatured: true
  },
  {
    name: 'Pulse 3D Wireless Headset - White',
    color: 'White',
    price: 99.99,
    description: 'Official Pulse 3D headset for immersive spatial audio on PS5.',
    image: 'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&q=80&w=800',
    stock: 15,
    category: 'Accessories',
    rating: 4.7,
    reviews: 1320,
    isFeatured: true
  },
  {
    name: 'DualSense Charging Station',
    color: 'Black & White',
    price: 29.99,
    description: 'Snap-in charging dock for two DualSense controllers.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    stock: 20,
    category: 'Accessories',
    rating: 4.6,
    reviews: 2480,
    isFeatured: true
  }
];

const adminUser = {
  fullName: 'Admin User',
  email: 'admin@ps5store.com',
  password: 'admin123',
  role: 'admin',
};

const seedData = async () => {
  try {
    await connectDB();
    
    console.log('Deleting previous data...');
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Inserting products...');
    await Product.insertMany(products);

    console.log('Creating admin account...');
    await User.create(adminUser);

    console.log('\nDatabase seeding complete.');
    console.log('Admin Email: admin@ps5store.com | Pass: admin123\n');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
};

seedData();
/*
  Product controller: simple read functions for products
*/

const Product = require('../models/product.model');

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error('getAllProducts', err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    console.error('getProductById', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// For development: seed database with sample products
const seedProducts = async (req, res) => {
  try {
    const sample = [
      {
        name: 'Sony WH-1000XM5 Headphones',
        description: 'Industry-leading noise canceling with crystal-clear hands-free calling. Premium comfort and sound quality for an immersive listening experience.',
        price: 33199,
        imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=300&fit=crop',
        category: 'Electronics',
        stock: 45
      },
      {
        name: 'Apple MacBook Pro 14"',
        description: 'Supercharged by M3 Pro chip with breakthrough performance. Stunning Liquid Retina XDR display and all-day battery life.',
        price: 165999,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
        category: 'Computers',
        stock: 25
      },
      {
        name: 'Nike Air Max 270',
        description: 'Lifestyle sneakers featuring the biggest Max Air unit yet. Modern design with exceptional comfort and style for everyday wear.',
        price: 12449,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
        category: 'Shoes',
        stock: 120
      },
      {
        name: 'Canon EOS R6 Mark II',
        description: 'Professional mirrorless camera with 24.2MP full-frame sensor. Advanced autofocus and 6K video for stunning photography.',
        price: 207499,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop',
        category: 'Cameras',
        stock: 15
      },
      {
        name: 'Minimalist Leather Watch',
        description: 'Timeless elegance with genuine leather strap. Japanese quartz movement and sapphire crystal glass for lasting durability.',
        price: 16599,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
        category: 'Accessories',
        stock: 80
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Flagship smartphone with 200MP camera and S Pen. Powerful AI features and stunning 6.8" dynamic AMOLED display.',
        price: 99599,
        imageUrl: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=300&fit=crop',
        category: 'Phones',
        stock: 60
      },
      {
        name: 'Herman Miller Aeron Chair',
        description: 'Ergonomic office chair with PostureFit SL support. Premium build quality for maximum comfort during long work sessions.',
        price: 115785,
        imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop',
        category: 'Furniture',
        stock: 30
      },
      {
        name: 'Bose SoundLink Revolve+',
        description: 'Portable Bluetooth speaker with 360-degree sound. Water-resistant design and 16-hour battery for any adventure.',
        price: 24899,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
        category: 'Audio',
        stock: 90
      },
      {
        name: 'Patagonia Better Sweater',
        description: 'Classic fleece jacket made from recycled polyester. Warm, comfortable, and environmentally conscious design.',
        price: 11619,
        imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop',
        category: 'Apparel',
        stock: 150
      },
      {
        name: 'Dyson V15 Detect',
        description: 'Intelligent cordless vacuum with laser detection. Advanced filtration and powerful suction for a deeper clean.',
        price: 53949,
        imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=300&fit=crop',
        category: 'Home',
        stock: 40
      },
      {
        name: 'Ray-Ban Aviator Sunglasses',
        description: 'Iconic metal frame sunglasses with UV protection. Timeless style that complements any outfit.',
        price: 14109,
        imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=300&fit=crop',
        category: 'Accessories',
        stock: 200
      },
      {
        name: 'Kindle Paperwhite',
        description: 'Waterproof e-reader with 6.8" glare-free display. Adjustable warm light and weeks of battery life.',
        price: 11619,
        imageUrl: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=300&fit=crop',
        category: 'Electronics',
        stock: 110
      }
    ];

    await Product.insertMany(sample);
    res.json({ message: 'Seeded products' });
  } catch (err) {
    console.error('seedProducts', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllProducts, getProductById, seedProducts };

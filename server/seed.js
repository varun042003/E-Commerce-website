/*
  Seed script to add sample products to the DB.
  Usage: node seed.js
*/

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/product.model');

dotenv.config();

const products = [
  {
    name: 'Minimalist Watch',
    description: 'Premium crafted timepiece with sapphire glass.',
    price: 199.99,
    imageUrl: 'https://via.placeholder.com/400x300?text=Watch',
    category: 'Accessories',
    stock: 50
  },
  {
    name: 'Wireless Earbuds',
    description: 'Noise-cancelling in-ear wireless earbuds.',
    price: 149.99,
    imageUrl: 'https://via.placeholder.com/400x300?text=Earbuds',
    category: 'Electronics',
    stock: 120
  },
  {
    name: 'Leather Boots',
    description: 'Handmade leather boots, comfortable and durable.',
    price: 249.99,
    imageUrl: 'https://via.placeholder.com/400x300?text=Boots',
    category: 'Apparel',
    stock: 30
  }
];

async function run(){
  try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to mongo');
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products');
    process.exit(0);
  } catch(err){
    console.error('Seed failed', err);
    process.exit(1);
  }
}

run();

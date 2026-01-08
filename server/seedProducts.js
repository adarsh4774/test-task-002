import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Products from './models/productModel.js';

dotenv.config();

const seedProducts = [
  {
    img: "/GenInfo/adidas.jpg",
    brand: "Adidas",
    title: "Adidas Ultraboost 22 Running Shoes",
    rating: 4.8,
    reviews: 1250,
    sellPrice: 12999,
    orders: "5000+",
    mrp: "₹18,999",
    discount: 32,
    category: "men"
  },
  {
    img: "/GenInfo/adidas.jpg",
    brand: "Adidas",
    title: "Adidas Stan Smith Classic Sneakers",
    rating: 4.6,
    reviews: 980,
    sellPrice: 5999,
    orders: "3500+",
    mrp: "₹8,999",
    discount: 33,
    category: "women"
  },
  {
    img: "/GenInfo/adidas.jpg",
    brand: "Adidas",
    title: "Adidas Superstar Originals",
    rating: 4.7,
    reviews: 1100,
    sellPrice: 6999,
    orders: "4200+",
    mrp: "₹9,999",
    discount: 30,
    category: "men"
  },
  {
    img: "/GenInfo/adidas.jpg",
    brand: "Adidas",
    title: "Adidas NMD R1 Sneakers",
    rating: 4.5,
    reviews: 850,
    sellPrice: 11999,
    orders: "2800+",
    mrp: "₹15,999",
    discount: 25,
    category: "women"
  },
  {
    img: "/GenInfo/adidas.jpg",
    brand: "Adidas",
    title: "Adidas Kids Cloudfoam Running Shoes",
    rating: 4.6,
    reviews: 720,
    sellPrice: 3999,
    orders: "2100+",
    mrp: "₹5,999",
    discount: 33,
    category: "child"
  },

  {
    img: "/GenInfo/nike.png",
    brand: "Nike",
    title: "Nike Air Max 270 Running Shoes",
    rating: 4.9,
    reviews: 1500,
    sellPrice: 13999,
    orders: "6500+",
    mrp: "₹19,999",
    discount: 30,
    category: "men"
  },
  {
    img: "/GenInfo/nike.png",
    brand: "Nike",
    title: "Nike Air Force 1 Low",
    rating: 4.8,
    reviews: 1350,
    sellPrice: 7999,
    orders: "5800+",
    mrp: "₹11,999",
    discount: 33,
    category: "women"
  },
  {
    img: "/GenInfo/nike.png",
    brand: "Nike",
    title: "Nike React Element 55",
    rating: 4.7,
    reviews: 1200,
    sellPrice: 10999,
    orders: "4500+",
    mrp: "₹14,999",
    discount: 27,
    category: "men"
  },
  {
    img: "/GenInfo/nike.png",
    brand: "Nike",
    title: "Nike Dunk Low Retro",
    rating: 4.6,
    reviews: 1050,
    sellPrice: 8999,
    orders: "3800+",
    mrp: "₹12,999",
    discount: 31,
    category: "women"
  },
  {
    img: "/GenInfo/nike.png",
    brand: "Nike",
    title: "Nike Kids Revolution 6",
    rating: 4.5,
    reviews: 680,
    sellPrice: 3499,
    orders: "1900+",
    mrp: "₹4,999",
    discount: 30,
    category: "child"
  },

  {
    img: "/GenInfo/skechers.jpg",
    brand: "Skechers",
    title: "Skechers Go Walk 5 Slip-On",
    rating: 4.7,
    reviews: 1120,
    sellPrice: 4999,
    orders: "4100+",
    mrp: "₹7,499",
    discount: 33,
    category: "men"
  },
  {
    img: "/GenInfo/skechers.jpg",
    brand: "Skechers",
    title: "Skechers D'Lites Fresh Start",
    rating: 4.6,
    reviews: 950,
    sellPrice: 5999,
    orders: "3200+",
    mrp: "₹8,999",
    discount: 33,
    category: "women"
  },
  {
    img: "/GenInfo/skechers.jpg",
    brand: "Skechers",
    title: "Skechers Ultra Flex 3.0",
    rating: 4.5,
    reviews: 880,
    sellPrice: 4499,
    orders: "2700+",
    mrp: "₹6,499",
    discount: 31,
    category: "men"
  },
  {
    img: "/GenInfo/skechers.jpg",
    brand: "Skechers",
    title: "Skechers Arch Fit Walking Shoes",
    rating: 4.4,
    reviews: 750,
    sellPrice: 5499,
    orders: "2400+",
    mrp: "₹7,999",
    discount: 31,
    category: "women"
  },
  {
    img: "/GenInfo/skechers.jpg",
    brand: "Skechers",
    title: "Skechers Kids Lighted Sneakers",
    rating: 4.6,
    reviews: 620,
    sellPrice: 2999,
    orders: "1800+",
    mrp: "₹4,499",
    discount: 33,
    category: "child"
  },

  {
    img: "/GenInfo/puma.jpg",
    brand: "Puma",
    title: "Puma RS-X3 Sneakers",
    rating: 4.8,
    reviews: 1180,
    sellPrice: 7999,
    orders: "4400+",
    mrp: "₹11,999",
    discount: 33,
    category: "men"
  },
  {
    img: "/GenInfo/puma.jpg",
    brand: "Puma",
    title: "Puma Suede Classic XXI",
    rating: 4.7,
    reviews: 1020,
    sellPrice: 5999,
    orders: "3600+",
    mrp: "₹8,999",
    discount: 33,
    category: "women"
  },
  {
    img: "/GenInfo/puma.jpg",
    brand: "Puma",
    title: "Puma Thunder Spectra",
    rating: 4.6,
    reviews: 920,
    sellPrice: 8999,
    orders: "3100+",
    mrp: "₹12,999",
    discount: 31,
    category: "men"
  },
  {
    img: "/GenInfo/puma.jpg",
    brand: "Puma",
    title: "Puma Cali Sport Sneakers",
    rating: 4.5,
    reviews: 840,
    sellPrice: 6499,
    orders: "2900+",
    mrp: "₹9,499",
    discount: 32,
    category: "women"
  },
  {
    img: "/GenInfo/puma.jpg",
    brand: "Puma",
    title: "Puma Kids Future Rider",
    rating: 4.4,
    reviews: 580,
    sellPrice: 3499,
    orders: "1700+",
    mrp: "₹4,999",
    discount: 30,
    category: "child"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    // Insert seed products
    const insertedProducts = await Products.insertMany(seedProducts);
    const summary = seedProducts.reduce((acc, product) => {
      acc[product.brand] = (acc[product.brand] || 0) + 1;
      return acc;
    }, {});

    Object.entries(summary).forEach(([brand, count]) => {
      console.log(`  ${brand}: ${count} products`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();


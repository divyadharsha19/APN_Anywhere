const Product = require('../models/Product');

const seedProducts = [
  {
    name: "Toor Dal (Arhar Dal)",
    description: "Premium quality toor dal, rich in protein and perfect for daily cooking. Sourced from the finest farms.",
    category: "Pulses",
    subcategory: "Yellow Lentils",
    price: 120,
    unit: "kg",
    images: [
      {
        url: "/images/toor-dal.jpg",
        alt: "Toor Dal"
      }
    ],
    stock: 100,
    isAvailable: true,
    lowStockThreshold: 10,
    marketRate: {
      current: 120,
      previous: 115,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "22g per 100g",
      carbs: "57g per 100g",
      fat: "1.5g per 100g",
      fiber: "10g per 100g"
    },
    tags: ["protein", "dal", "yellow", "toor", "arhar"],
    featured: true,
    discount: {
      percentage: 5,
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    },
    ratings: {
      average: 4.5,
      count: 25
    }
  },
  {
    name: "Moong Dal",
    description: "Fresh and clean moong dal, easy to digest and cook. Perfect for khichdi and dal preparations.",
    category: "Pulses",
    subcategory: "Green Lentils",
    price: 140,
    unit: "kg",
    images: [
      {
        url: "/images/moong-dal.jpg",
        alt: "Moong Dal"
      }
    ],
    stock: 80,
    isAvailable: true,
    lowStockThreshold: 15,
    marketRate: {
      current: 140,
      previous: 135,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "24g per 100g",
      carbs: "59g per 100g",
      fat: "1.2g per 100g",
      fiber: "16g per 100g"
    },
    tags: ["protein", "dal", "green", "moong", "healthy"],
    featured: true,
    ratings: {
      average: 4.3,
      count: 18
    }
  },
  {
    name: "Chana Dal",
    description: "High-quality chana dal with excellent taste and nutrition. Great for making dal and snacks.",
    category: "Pulses",
    subcategory: "Chickpea Lentils",
    price: 110,
    unit: "kg",
    images: [
      {
        url: "/images/chana-dal.jpg",
        alt: "Chana Dal"
      }
    ],
    stock: 120,
    isAvailable: true,
    lowStockThreshold: 20,
    marketRate: {
      current: 110,
      previous: 108,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "20g per 100g",
      carbs: "61g per 100g",
      fat: "6g per 100g",
      fiber: "17g per 100g"
    },
    tags: ["protein", "dal", "chana", "chickpea"],
    featured: false,
    ratings: {
      average: 4.2,
      count: 12
    }
  },
  {
    name: "Masoor Dal",
    description: "Red lentils that cook quickly and are packed with nutrients. Perfect for everyday meals.",
    category: "Pulses",
    subcategory: "Red Lentils",
    price: 95,
    unit: "kg",
    images: [
      {
        url: "/images/masoor-dal.jpg",
        alt: "Masoor Dal"
      }
    ],
    stock: 90,
    isAvailable: true,
    lowStockThreshold: 15,
    marketRate: {
      current: 95,
      previous: 92,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "26g per 100g",
      carbs: "60g per 100g",
      fat: "1.1g per 100g",
      fiber: "11g per 100g"
    },
    tags: ["protein", "dal", "red", "masoor", "quick-cook"],
    featured: false,
    ratings: {
      average: 4.0,
      count: 15
    }
  },
  {
    name: "Turmeric Powder",
    description: "Pure and fresh turmeric powder with natural color and aroma. Essential for Indian cooking.",
    category: "Spices",
    subcategory: "Ground Spices",
    price: 180,
    unit: "kg",
    images: [
      {
        url: "/images/turmeric-powder.jpg",
        alt: "Turmeric Powder"
      }
    ],
    stock: 50,
    isAvailable: true,
    lowStockThreshold: 10,
    marketRate: {
      current: 180,
      previous: 175,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "8g per 100g",
      carbs: "65g per 100g",
      fat: "10g per 100g",
      fiber: "21g per 100g"
    },
    tags: ["spice", "turmeric", "haldi", "powder", "natural"],
    featured: true,
    ratings: {
      average: 4.7,
      count: 30
    }
  },
  {
    name: "Red Chili Powder",
    description: "Spicy and flavorful red chili powder made from the finest red chilies. Adds perfect heat to dishes.",
    category: "Spices",
    subcategory: "Ground Spices",
    price: 220,
    unit: "kg",
    images: [
      {
        url: "/images/red-chili-powder.jpg",
        alt: "Red Chili Powder"
      }
    ],
    stock: 40,
    isAvailable: true,
    lowStockThreshold: 8,
    marketRate: {
      current: 220,
      previous: 210,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "12g per 100g",
      carbs: "54g per 100g",
      fat: "17g per 100g",
      fiber: "35g per 100g"
    },
    tags: ["spice", "chili", "red", "powder", "hot", "spicy"],
    featured: false,
    ratings: {
      average: 4.4,
      count: 22
    }
  },
  {
    name: "Coriander Powder",
    description: "Aromatic coriander powder with fresh fragrance. Essential spice for Indian cuisine.",
    category: "Spices",
    subcategory: "Ground Spices",
    price: 160,
    unit: "kg",
    images: [
      {
        url: "/images/coriander-powder.jpg",
        alt: "Coriander Powder"
      }
    ],
    stock: 60,
    isAvailable: true,
    lowStockThreshold: 12,
    marketRate: {
      current: 160,
      previous: 155,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "12g per 100g",
      carbs: "55g per 100g",
      fat: "17g per 100g",
      fiber: "42g per 100g"
    },
    tags: ["spice", "coriander", "dhania", "powder", "aromatic"],
    featured: false,
    ratings: {
      average: 4.1,
      count: 16
    }
  },
  {
    name: "Garam Masala",
    description: "Traditional blend of aromatic spices. Perfect for enhancing the flavor of curries and rice dishes.",
    category: "Spices",
    subcategory: "Spice Blends",
    price: 300,
    unit: "kg",
    images: [
      {
        url: "/images/garam-masala.jpg",
        alt: "Garam Masala"
      }
    ],
    stock: 30,
    isAvailable: true,
    lowStockThreshold: 5,
    marketRate: {
      current: 300,
      previous: 290,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "11g per 100g",
      carbs: "50g per 100g",
      fat: "15g per 100g",
      fiber: "25g per 100g"
    },
    tags: ["spice", "garam", "masala", "blend", "aromatic", "traditional"],
    featured: true,
    ratings: {
      average: 4.6,
      count: 28
    }
  },
  {
    name: "Special Dal Combo Pack",
    description: "Combo pack containing 1kg each of Toor Dal, Moong Dal, and Chana Dal. Perfect for families.",
    category: "Special Offers",
    subcategory: "Combo Packs",
    price: 350,
    unit: "pack",
    images: [
      {
        url: "/images/dal-combo.jpg",
        alt: "Dal Combo Pack"
      }
    ],
    stock: 25,
    isAvailable: true,
    lowStockThreshold: 5,
    marketRate: {
      current: 350,
      previous: 370,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "Mixed dal nutrition",
      carbs: "Mixed dal nutrition",
      fat: "Mixed dal nutrition",
      fiber: "Mixed dal nutrition"
    },
    tags: ["combo", "dal", "pack", "family", "offer", "value"],
    featured: true,
    discount: {
      percentage: 10,
      validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    },
    ratings: {
      average: 4.8,
      count: 35
    }
  },
  {
    name: "Spice Starter Kit",
    description: "Essential spices for new kitchens. Contains turmeric, red chili, coriander, and cumin powder.",
    category: "Special Offers",
    subcategory: "Starter Kits",
    price: 280,
    unit: "kit",
    images: [
      {
        url: "/images/spice-kit.jpg",
        alt: "Spice Starter Kit"
      }
    ],
    stock: 20,
    isAvailable: true,
    lowStockThreshold: 3,
    marketRate: {
      current: 280,
      previous: 300,
      lastUpdated: new Date()
    },
    nutritionalInfo: {
      protein: "Mixed spice nutrition",
      carbs: "Mixed spice nutrition",
      fat: "Mixed spice nutrition",
      fiber: "Mixed spice nutrition"
    },
    tags: ["spice", "kit", "starter", "essential", "new", "kitchen"],
    featured: false,
    discount: {
      percentage: 15,
      validUntil: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000)
    },
    ratings: {
      average: 4.3,
      count: 20
    }
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    
    // Insert seed products
    await Product.insertMany(seedProducts);
    
    console.log('Database seeded successfully with sample products');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = { seedDatabase, seedProducts };


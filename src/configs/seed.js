const { sequelize, Category, Product } = require('../models');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Check if data already exists to avoid duplicates
    const categoryCount = await Category.count();
    const productCount = await Product.count();

    if (categoryCount > 0 && productCount > 0) {
      console.log('✅ Database already seeded. Skipping...');
      return;
    }

    // Create categories
    const categories = await Category.bulkCreate([
      {
        name: 'Electronics',
        description: 'Electronic devices and gadgets'
      },
      {
        name: 'Clothing',
        description: 'Men and women clothing items'
      },
      {
        name: 'Home & Kitchen',
        description: 'Home appliances and kitchen essentials'
      },
      {
        name: 'Sports & Outdoors',
        description: 'Sports equipment and outdoor gear'
      },
      {
        name: 'Books',
        description: 'Books and reading materials'
      }
    ]);

    console.log(`✅ Created ${categories.length} categories`);

    // Create products
    const products = await Product.bulkCreate([
      // Electronics
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        price: 99.99,
        stock: 50,
        categoryId: categories[0].id
      },
      {
        name: 'USB-C Charging Cable',
        description: 'Durable USB-C charging cable for multiple devices',
        price: 12.99,
        stock: 200,
        categoryId: categories[0].id
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with long battery life',
        price: 24.99,
        stock: 75,
        categoryId: categories[0].id
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with custom switches',
        price: 149.99,
        stock: 40,
        categoryId: categories[0].id
      },
      {
        name: 'Webcam 1080p',
        description: 'Full HD webcam for streaming and video calls',
        price: 59.99,
        stock: 60,
        categoryId: categories[0].id
      },

      // Clothing
      {
        name: 'Cotton T-Shirt',
        description: 'Comfortable 100% cotton t-shirt available in multiple colors',
        price: 19.99,
        stock: 150,
        categoryId: categories[1].id
      },
      {
        name: 'Slim Fit Jeans',
        description: 'Modern slim fit jeans with stretch fabric',
        price: 49.99,
        stock: 100,
        categoryId: categories[1].id
      },
      {
        name: 'Winter Jacket',
        description: 'Warm water-resistant winter jacket',
        price: 129.99,
        stock: 45,
        categoryId: categories[1].id
      },
      {
        name: 'Sports Shoes',
        description: 'Professional sports shoes with cushioned sole',
        price: 89.99,
        stock: 80,
        categoryId: categories[1].id
      },
      {
        name: 'Baseball Cap',
        description: 'Classic baseball cap with adjustable strap',
        price: 14.99,
        stock: 200,
        categoryId: categories[1].id
      },

      // Home & Kitchen
      {
        name: 'Coffee Maker',
        description: 'Programmable coffee maker with thermal carafe',
        price: 39.99,
        stock: 35,
        categoryId: categories[2].id
      },
      {
        name: 'Blender Pro',
        description: 'Powerful blender for smoothies and soups',
        price: 79.99,
        stock: 50,
        categoryId: categories[2].id
      },
      {
        name: 'Non-Stick Pan Set',
        description: '3-piece non-stick cookware set',
        price: 44.99,
        stock: 60,
        categoryId: categories[2].id
      },
      {
        name: 'Microwave Oven',
        description: 'Digital microwave with multiple cooking modes',
        price: 89.99,
        stock: 30,
        categoryId: categories[2].id
      },
      {
        name: 'Kitchen Knife Set',
        description: 'Professional 8-piece kitchen knife set with block',
        price: 59.99,
        stock: 40,
        categoryId: categories[2].id
      },

      // Sports & Outdoors
      {
        name: 'Yoga Mat',
        description: 'Non-slip yoga mat with carrying strap',
        price: 29.99,
        stock: 90,
        categoryId: categories[3].id
      },
      {
        name: 'Dumbbells Set',
        description: 'Adjustable dumbbells set 5-25 lbs',
        price: 199.99,
        stock: 25,
        categoryId: categories[3].id
      },
      {
        name: 'Camping Tent',
        description: 'Waterproof camping tent for 2 persons',
        price: 149.99,
        stock: 35,
        categoryId: categories[3].id
      },
      {
        name: 'Hiking Backpack',
        description: '40L hiking backpack with weather protection',
        price: 89.99,
        stock: 50,
        categoryId: categories[3].id
      },
      {
        name: 'Bicycle Helmet',
        description: 'Safety certified bicycle helmet with LED lights',
        price: 54.99,
        stock: 70,
        categoryId: categories[3].id
      },

      // Books
      {
        name: 'JavaScript: The Good Parts',
        description: 'Essential guide to JavaScript programming',
        price: 29.99,
        stock: 40,
        categoryId: categories[4].id
      },
      {
        name: 'React.js Handbook',
        description: 'Complete guide to modern React development',
        price: 34.99,
        stock: 35,
        categoryId: categories[4].id
      },
      {
        name: 'The Pragmatic Programmer',
        description: 'Best practices for software development',
        price: 39.99,
        stock: 30,
        categoryId: categories[4].id
      },
      {
        name: 'Design Patterns',
        description: 'Elements of reusable object-oriented software',
        price: 54.99,
        stock: 25,
        categoryId: categories[4].id
      },
      {
        name: 'Clean Code',
        description: 'A handbook of agile software craftsmanship',
        price: 44.99,
        stock: 45,
        categoryId: categories[4].id
      }
    ]);

    console.log(`✅ Created ${products.length} products`);
    console.log('🌱 Database seeding completed successfully!');

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    throw error;
  }
};

module.exports = seedDatabase;

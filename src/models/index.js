const sequelize = require('../configs/db');
const UserModel = require('./User.model');
const CategoryModel = require('./Category.model');
const ProductModel = require('./Product.model');
const OrderModel = require('./Order.model');
const OrderItemModel = require('./OrderItem.model');

// Initialize models
const User = UserModel(sequelize);
const Category = CategoryModel(sequelize);
const Product = ProductModel(sequelize);
const Order = OrderModel(sequelize);
const OrderItem = OrderItemModel(sequelize);

// Define associations
// User -> Orders (one-to-many)
User.hasMany(Order, {
  foreignKey: 'userId',
  onDelete: 'CASCADE'
});
Order.belongsTo(User, {
  foreignKey: 'userId'
});

// Category -> Products (one-to-many)
Category.hasMany(Product, {
  foreignKey: 'categoryId',
  onDelete: 'CASCADE'
});
Product.belongsTo(Category, {
  foreignKey: 'categoryId'
});

// Order -> OrderItems (one-to-many)
Order.hasMany(OrderItem, {
  foreignKey: 'orderId',
  onDelete: 'CASCADE'
});
OrderItem.belongsTo(Order, {
  foreignKey: 'orderId'
});

// Product -> OrderItems (one-to-many)
Product.hasMany(OrderItem, {
  foreignKey: 'productId'
});
OrderItem.belongsTo(Product, {
  foreignKey: 'productId'
});

module.exports = {
  sequelize,
  User,
  Category,
  Product,
  Order,
  OrderItem
};

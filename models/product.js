const Sequelize = require('sequelize');
const sequelize = require('../util/db');

const Product = sequelize.define('product', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  name: {
    type: Sequelize.STRING(100),
    allowNull: false
  },
  price: {
    type: Sequelize.DOUBLE,
    allowNull: false
  },
  size: {
    type: Sequelize.STRING(10)
  },
  stock: {
    type: Sequelize.INTEGER
  },
  imageUrl: {
    type: Sequelize.STRING(100)
  },
  tag: {
    type: Sequelize.STRING(20)
  }
});

module.exports = Product;
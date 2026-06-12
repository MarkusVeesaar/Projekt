const Sequelize = require('sequelize');
const sequelize = require('../util/db');

const Cart = sequelize.define('cart', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  totalPrice: {
    type: Sequelize.DOUBLE,
    allowNull: false
  }
});

module.exports = Cart;
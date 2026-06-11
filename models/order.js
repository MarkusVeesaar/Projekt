const Sequelize = require('sequelize');
const sequelize = require('../util/db');

const Order = sequelize.define('order', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  aadress: {
    type: Sequelize.STRING(100),
    allowNull: false
  },
  totalPrice: {
    type: Sequelize.DOUBLE,
    allowNull: false
  }
});

module.exports = Order;
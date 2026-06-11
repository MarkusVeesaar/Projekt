const Sequelize = require('sequelize');
const sequelize = require('../util/db');

const ProductOrder = sequelize.define('productOrder', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  quantity: {
    type: Sequelize.INTEGER
  }
});

module.exports = ProductOrder;
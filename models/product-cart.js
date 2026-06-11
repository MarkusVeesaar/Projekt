const Sequelize = require('sequelize');
const sequelize = require('../util/db');

const ProductCart = sequelize.define('productCart', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1
    }
});

module.exports = ProductCart;
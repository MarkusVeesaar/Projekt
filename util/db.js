const Sequelize = require('sequelize');

const sequelize = new Sequelize('restaurant_web_shop', 'root', 'qwerty', {
    dialect: 'mysql',
    host: 'localhost'
});

module.exports = sequelize;
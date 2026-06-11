const path = require('path');
const fs = require('fs');
const sequelize = require('../util/db.js');
const models = {};

module.exports = (() => {
  if (!Object.keys(models).length) {
    const files = fs.readdirSync(__dirname);
    const excludedFiles = ['.', '..', 'index.js'];

    for (const fileName of files) {
      if (!excludedFiles.includes(fileName) && (path.extname(fileName) === '.js')) {
        const modelFile = require(path.join(__dirname, fileName));
        models[modelFile.getTableName()] = modelFile;
      }
    }

    Object
      .values(models)
      .forEach(model => {
        if (typeof model.associate === 'function') {
          model.associate(models);
        }
      });
    

    models.Product = require("./product.js")
    models.Cart = require("./cart.js")
    models.productcart = require("./product-cart.js")
    models.Order = require("./order.js")
    models.OrderItem = require("./product-order.js")

    models.Cart.belongsToMany(models.Product, {through: models.productcart})
    models.Product.belongsToMany(models.Cart, {through: models.productcart})
    models.Order.belongsToMany(models.Product, {through: models.OrderItem})
    models.Product.belongsToMany(models.Order, {through: models.OrderItem})

    models.sequelize = sequelize;
  }

  return models;
})();
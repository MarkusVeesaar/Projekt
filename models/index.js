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

    // expose direct belongsTo relations on through/join models so they can be
    // queried/included directly (e.g. models.productcart.findAll({ include: [models.Product] }))
    if (models.productcart && typeof models.productcart.belongsTo === 'function') {
      models.productcart.belongsTo(models.Product, { foreignKey: 'productId' })
      models.productcart.belongsTo(models.Cart, { foreignKey: 'cartId' })
    }

    if (models.OrderItem && typeof models.OrderItem.belongsTo === 'function') {
      models.OrderItem.belongsTo(models.Product, { foreignKey: 'productId' })
      models.OrderItem.belongsTo(models.Order, { foreignKey: 'orderId' })
    }

    models.sequelize = sequelize;
  }

  return models;
})();
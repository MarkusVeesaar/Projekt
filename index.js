const express = require('express');
const bodyParser = require('body-parser');
const models = require('./models/index');
const hbs = require('express-handlebars');
const path = require('path');

const app = express();

app.use(express.static('public'));

// parse JSON and urlencoded request bodies so req.body is populated
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set('views', path.join(__dirname, 'public', 'views'));
app.set('view engine', 'hbs');

app.engine('hbs', hbs.engine({
    extname: 'hbs',
    defaultLayout: 'main',
    layoutsDir: __dirname + '/public/views/'
}));

const productAdminRoutes = require('./routes/admin/products');
app.use('/admin', productAdminRoutes);

const productRoutes = require('./routes/shop');
app.use(productRoutes);

const ShopRoutes = require('./routes/cart');
app.use(ShopRoutes);

const sequelize = require('./util/db');
sequelize.models = models;

sequelize.sync()
  .then(() => {
    console.log('Database synchronized');
    app.listen(3012, () => {
      console.log('Server is running on port 3012');
    });
  })
  .catch(err => {
    console.error('Unable to synchronize database:', err);
  });

app.get('/', (req, res) => {
  res.json({ message: 'Restaurant web shop' })
})
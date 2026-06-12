const express = require('express');
const bodyParser = require('body-parser');
const models = require('./models/index');
const hbs = require('express-handlebars');
const path = require('path');

const app = express();

app.use(express.static('public'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// session support for guest carts
const session = require('express-session')
app.use(session({
  secret: 'dev-secret-change-me',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}))

app.set('views', path.join(__dirname, 'public', 'views'));
app.set('view engine', 'hbs');

app.engine('hbs', hbs.engine({
    extname: 'hbs',
    defaultLayout: 'main',
    layoutsDir: __dirname + '/public/views/'
}));

//Routes

const productAdminRoutes = require('./routes/admin/products');
app.use('/admin', productAdminRoutes);

const ShopRoutes = require('./routes/shop');
app.use(ShopRoutes);

const CartRoutes = require('./routes/cart');
app.use(CartRoutes);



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
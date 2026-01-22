const express = require('express');
const session = require('express-session');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'secret123',
    resave: false,
    saveUninitialized: true
}));

app.use(require('./routes/auth.routes'));
app.use(require('./routes/product.routes'));

app.listen(3000, () =>
    console.log('http://localhost:3000')
);

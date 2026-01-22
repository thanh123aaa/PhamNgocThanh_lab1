const db = require('./db');

exports.getAll = () => {
    return db.query('SELECT * FROM products');
};

exports.create = (data) => {
    return db.query(
        'INSERT INTO products(name, price, quantity) VALUES (?, ?, ?)',
        [data.name, data.price, data.quantity]
    );
};

exports.getById = (id) => {
    return db.query('SELECT * FROM products WHERE id=?', [id]);
};

exports.update = (id, data) => {
    return db.query(
        'UPDATE products SET name=?, price=?, quantity=? WHERE id=?',
        [data.name, data.price, data.quantity, id]
    );
};

exports.delete = (id) => {
    return db.query('DELETE FROM products WHERE id=?', [id]);
};

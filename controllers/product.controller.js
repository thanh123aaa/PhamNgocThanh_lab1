const Product = require('../models/product.model');

// Hiển thị danh sách sản phẩm
exports.index = async (req, res) => {
    const [rows] = await Product.getAll();
    res.render('products', { products: rows });
};

// CREATE (cách cũ – reload trang, giữ lại để tham khảo)
exports.create = async (req, res) => {
    await Product.create(req.body);
    res.redirect('/');
};

// ✅ CREATE bằng AJAX – KHÔNG reload, KHÔNG mất session
exports.createAjax = async (req, res) => {
    const { name, price, quantity } = req.body;

    // 1. Lưu vào database
    const [result] = await Product.create({ name, price, quantity });

    // 2. Lấy lại sản phẩm vừa thêm
    const [rows] = await Product.getById(result.insertId);

    // 3. Trả JSON về client
    res.json(rows[0]);
};

// Hiển thị form edit
exports.editForm = async (req, res) => {
    const [rows] = await Product.getById(req.params.id);
    res.render('edit', { product: rows[0] });
};

// Update sản phẩm
exports.update = async (req, res) => {
    await Product.update(req.params.id, req.body);
    res.redirect('/');
};

// Delete sản phẩm
exports.delete = async (req, res) => {
    await Product.delete(req.params.id);
    res.redirect('/');
};

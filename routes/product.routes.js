const express = require('express');
const router = express.Router();
const product = require('../controllers/product.controller');

// Middleware kiểm tra login
const authMiddleware = (req, res, next) => {
    if (!req.session.user) return res.redirect('/login');
    next();
};

// Hiển thị danh sách sản phẩm
router.get('/', authMiddleware, product.index);

// CREATE (cách cũ – reload trang, giữ lại)
router.post('/add', authMiddleware, product.create);

// ✅ CREATE bằng AJAX – KHÔNG reload
router.post('/add-ajax', authMiddleware, product.createAjax);

// Edit
router.get('/edit/:id', authMiddleware, product.editForm);
router.post('/edit/:id', authMiddleware, product.update);

// Delete
router.get('/delete/:id', authMiddleware, product.delete);

module.exports = router;

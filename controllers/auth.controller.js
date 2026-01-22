const db = require('../models/db');

exports.showLogin = (req, res) => {
    // 🔴 BẮT BUỘC truyền error
    res.render('login', { error: null });
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    const [rows] = await db.query(
        'SELECT * FROM users WHERE username=? AND password=?',
        [username, password]
    );

    if (rows.length > 0) {
        req.session.user = rows[0];
        res.redirect('/');
    } else {
        res.render('login', { error: 'Sai tài khoản hoặc mật khẩu' });
    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};

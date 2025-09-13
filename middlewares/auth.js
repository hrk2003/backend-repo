const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function(req, res, next) {
  const bearerHeader = req.headers['authorization'];
  if (typeof bearerHeader !== 'undefined') {
    const token = bearerHeader.split(' ')[6];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch {
      res.status(403).json({ error: 'Invalid token' });
    }
  } else {
    res.status(403).json({ error: 'Access denied' });
  }
};
const authMiddleware = require('../middlewares/auth');
app.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: 'This is a protected route.' });
});

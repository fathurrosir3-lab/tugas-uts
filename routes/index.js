const router = require('express').Router();

router.use('/user', require('./userRoutes'));
router.use('/product', require('./productRoutes'));
router.use('/order', require('./orderRoutes'));
router.use('/buyers', require('./buyerRoutes'));
router.use('/vouchers', require('./voucherRoutes'));
router.use('/ratings', require('./ratingRoutes'));

// quick check
router.get('/api', (req, res) => res.json({ message: 'API OK' }));

module.exports = router;

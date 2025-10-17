const router = require('express').Router();
const ctrl = require('../controllers/ratingController');

router.get('/', ctrl.listRatings);
router.get('/:id', ctrl.getRating);
router.post('/', ctrl.createRating);
router.patch('/:id', ctrl.updateRating);
router.delete('/:id', ctrl.deleteRating);

// contoh nested (kalau mau tes cepat)
router.get('/product/:productId', (req, res) =>
  res.json({ productId: Number(req.params.productId), ratings: [5, 4, 3] })
);

module.exports = router;

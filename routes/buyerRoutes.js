const router = require('express').Router();
const ctrl = require('../controllers/buyerController');

router.get('/', ctrl.listBuyers);
router.get('/:id', ctrl.getBuyer);
router.post('/', ctrl.createBuyer);
router.patch('/:id', ctrl.updateBuyer);
router.delete('/:id', ctrl.deleteBuyer);

module.exports = router;

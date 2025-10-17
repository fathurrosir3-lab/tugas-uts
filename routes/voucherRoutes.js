const router = require('express').Router();
const ctrl = require('../controllers/voucherController');

router.get('/', ctrl.listVouchers);
router.get('/:id', ctrl.getVoucher);
router.post('/', ctrl.createVoucher);
router.patch('/:id', ctrl.updateVoucher);
router.delete('/:id', ctrl.deleteVoucher);

module.exports = router;

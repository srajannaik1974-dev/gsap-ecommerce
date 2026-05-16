const express = require('express');
const {
    getShops,
    getShopDetails,
    createShop
} = require('../controllers/sellerController');

const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

router.get('/', getShops);
router.get('/:id', getShopDetails);
router.post('/', protect, authorize('seller', 'admin'), createShop);

module.exports = router;

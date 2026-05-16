const express = require('express');
const router = express.Router();
const { 
    getAdminStats, 
    getAllUsers, 
    getAllOrders,
    updateUserRole,
    deleteUser,
    deleteProductByAdmin
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.put('/users/:id', updateUserRole);
router.delete('/users/:id', deleteUser);
router.delete('/products/:id', deleteProductByAdmin);
router.get('/orders', getAllOrders);

module.exports = router;

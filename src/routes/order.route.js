const express = require('express');
const router = express.Router();
const { createOrder, getOrderById, updateOrderStatus } = require('../controllers/order.controller');

// POST /api/orders - Membuat pesanan baru
router.post('/', createOrder);

// GET /api/orders/:id - Mendapatkan pesanan berdasarkan ID
router.get('/:id', getOrderById);

router.put('/:id', updateOrderStatus);

module.exports = router;
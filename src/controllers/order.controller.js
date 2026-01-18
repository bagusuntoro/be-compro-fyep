const OrderModel = require('../models/order.model');

// Membuat pesanan baru
const createOrder = async (req, res) => {
  try {
    const { customerInfo, cartItems, totalAmount } = req.body;

    if (!customerInfo || !cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    // Konversi total harga dari string "Rp. 1.000.000" menjadi angka 1000000
    const totalAmountNumber = parseInt(totalAmount.replace(/[^\d]/g, ''));

    const newOrder = await OrderModel.create(customerInfo, cartItems, totalAmountNumber);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mendapatkan pesanan berdasarkan ID
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await OrderModel.getById(id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const updatedOrder = await OrderModel.update(id, { status });

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrderById,
  updateOrderStatus
};
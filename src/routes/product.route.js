const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/product.controller');

// GET /api/products - Get all products
router.get('/', getAllProducts);

// GET /api/products/:id - Get a product by ID
router.get('/:id', getProductById);

// POST /api/products - Create a new product
router.post('/', createProduct);

// PUT /api/products/:id - Update a product
router.put('/:id', updateProduct);

// DELETE /api/products/:id - Delete a product
router.delete('/:id', deleteProduct);

module.exports = router;
const pool = require('../config/db.config');

class ProductModel {
  // Get all products
  static async getAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM products ORDER BY id ASC');
      return rows;
    } catch (error) {
      throw new Error('Error fetching products: ' + error.message);
    }
  }

  // Get product by ID
  static async getById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
      // Jika produk ditemukan, kembalikan objek produk, jika tidak, kembalikan null
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw new Error('Error fetching product by ID: ' + error.message);
    }
  }

  // Create a new product
  static async create(productData) {
    try {
      const [result] = await pool.query('INSERT INTO products SET ?', productData);
      // Ambil produk yang baru dibuat untuk dikembalikan
      const newProductId = result.insertId;
      return await this.getById(newProductId);
    } catch (error) {
      throw new Error('Error creating product: ' + error.message);
    }
  }

  // Update a product
  static async update(id, productData) {
    try {
      const [result] = await pool.query('UPDATE products SET ? WHERE id = ?', [productData, id]);
      // Jika ada baris yang terpengaruh (update berhasil), kembalikan produk yang diperbarui
      if (result.affectedRows > 0) {
        return await this.getById(id);
      }
      return null; // Jika tidak ada produk dengan ID tersebut
    } catch (error) {
      throw new Error('Error updating product: ' + error.message);
    }
  }

  // Delete a product
  static async delete(id) {
    try {
      // Pertama, ambil produk yang akan dihapus untuk bisa dikembalikan
      const productToDelete = await this.getById(id);
      if (!productToDelete) {
        return null;
      }
      
      // Hapus produk
      await pool.query('DELETE FROM products WHERE id = ?', [id]);
      
      // Kembalikan data produk yang telah dihapus
      return productToDelete;
    } catch (error) {
      throw new Error('Error deleting product: ' + error.message);
    }
  }
}

module.exports = ProductModel;
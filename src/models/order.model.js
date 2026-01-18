const pool = require('../config/db.config');

class OrderModel {
  // Membuat pesanan baru
  static async create(orderData, items, totalAmount) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Insert data pesanan utama ke tabel 'orders'
      const [orderResult] = await connection.query(
        'INSERT INTO orders (customer_name, customer_whatsapp, customer_address, total_amount) VALUES (?, ?, ?, ?)',
        [orderData.name, orderData.whatsapp, orderData.address, totalAmount]
      );
      const orderId = orderResult.insertId;

      // 2. Insert setiap item pesanan ke tabel 'order_items'
      const itemPromises = items.map(item => {
        return connection.query(
          'INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity) VALUES (?, ?, ?, ?, ?)',
          [orderId, item.id, item.name, item.price, item.quantity]
        );
      });
      await Promise.all(itemPromises);

      await connection.commit();
      return await this.getById(orderId); // Kembalikan pesanan yang baru dibuat

    } catch (error) {
      await connection.rollback();
      throw new Error('Error creating order: ' + error.message);
    } finally {
      connection.release();
    }
  }

  // Mendapatkan pesanan berdasarkan ID beserta itemnya
  static async getById(id) {
    try {
      // Ambil data pesanan utama
      const [orderRows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
      if (orderRows.length === 0) {
        return null;
      }
      const order = orderRows[0];

      // Ambil item-item dari pesanan tersebut
      const [itemRows] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [id]);
      order.items = itemRows;

      return order;
    } catch (error) {
      throw new Error('Error fetching order by ID: ' + error.message);
    }
  }

  static async update(id, updateData) {
    try {
      const [result] = await pool.query('UPDATE orders SET ? WHERE id = ?', [updateData, id]);
      if (result.affectedRows > 0) {
        return await this.getById(id);
      }
      return null;
    } catch (error) {
      throw new Error('Error updating order: ' + error.message);
    }
  }
}

module.exports = OrderModel;
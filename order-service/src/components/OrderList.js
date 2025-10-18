import React from 'react';
import './OrderList.js';

const OrderList = ({ orders, fetchOrders, setEditingOrder }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8083/orders/${id}`, { method: 'DELETE' });
      fetchOrders();
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  return (
    <div className="order-list-container">
      <h2>Order Records</h2>
      {orders.length === 0 ? (
        <p>No orders available.</p>
      ) : (
        <div className="order-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-details">
                <p><strong>Order ID:</strong> {order.id}</p>
                <p><strong>Customer ID:</strong> {order.customerId}</p>
                <p><strong>Shop Owner ID:</strong> {order.shopOwnerId}</p>
                <p><strong>Amount:</strong> {order.amount}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Date:</strong> {order.orderDate}</p>
              </div>
              <div className="card-buttons">
                <button onClick={() => setEditingOrder(order)}>Edit</button>
                <button onClick={() => handleDelete(order.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;

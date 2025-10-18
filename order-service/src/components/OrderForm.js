import React, { useState, useEffect } from 'react';
import './OrderForm.js'; // Use CSS file, not JS

const OrderForm = ({ fetchOrders, editingOrder, setEditingOrder }) => {
  // 1️⃣ State variables
  const [customerId, setCustomerId] = useState('');
  const [shopOwnerId, setShopOwnerId] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');

  // 2️⃣ useEffect to populate form when editing
  useEffect(() => {
    if (editingOrder) {
      setCustomerId(editingOrder.customerId);
      setShopOwnerId(editingOrder.shopOwnerId);
      setAmount(editingOrder.amount);
      setStatus(editingOrder.status);
    } else {
      setCustomerId('');
      setShopOwnerId('');
      setAmount('');
      setStatus('');
    }
  }, [editingOrder]);

  // 3️⃣ handleSubmit function goes HERE
  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = { customerId, shopOwnerId, amount, status };

    try {
      if (editingOrder) {
        await fetch(`http://localhost:8083/orders/${editingOrder.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
      } else {
        await fetch('http://localhost:8083/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
      }

      fetchOrders(); // refresh the list
      setEditingOrder(null);
      setCustomerId('');
      setShopOwnerId('');
      setAmount('');
      setStatus('');
    } catch (error) {
      console.error('Error saving order:', error);
    }
  };

  // 4️⃣ Return JSX
  return (
    <div className="form-container">
      <h2>{editingOrder ? 'Edit Order' : 'Add Order'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="Customer ID"
          required
        />
        <input
          type="number"
          value={shopOwnerId}
          onChange={(e) => setShopOwnerId(e.target.value)}
          placeholder="Shop Owner ID"
          required
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          required
        />
        <input
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Status (PENDING/COMPLETED)"
          required
        />
        <button type="submit">{editingOrder ? 'Update Order' : 'Add Order'}</button>
      </form>
    </div>
  );
};

export default OrderForm;

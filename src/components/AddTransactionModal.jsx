import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const CATEGORIES = [
  'Food & Dining', 'Shopping', 'Transport', 'Entertainment',
  'Health', 'Utilities', 'Salary', 'Freelance', 'Other',
];

export default function AddTransactionModal({ onClose }) {
  const { addTransaction } = useApp();
  const [form, setForm] = useState({
    merchant: '', amount: '', type: 'expense',
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
  });
  const [error, setError] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = () => {
    if (!form.merchant.trim() || !form.amount || !form.date) {
      setError('Please fill in all fields.');
      return;
    }
    addTransaction({ ...form, amount: parseFloat(form.amount) });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h3>Add Transaction</h3>
        {error && <p style={{ color: 'var(--red)', fontSize: 13, marginBottom: 12 }}>{error}</p>}

        <div className="form-group">
          <label>Merchant / Description</label>
          <input name="merchant" value={form.merchant} onChange={handleChange} placeholder="e.g. Netflix" />
        </div>
        <div className="form-group">
          <label>Amount ($)</label>
          <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="0.00" step="0.01" min="0" />
        </div>
        <div className="form-group">
          <label>Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>Save Transaction</button>
        </div>
      </div>
    </div>
  );
}

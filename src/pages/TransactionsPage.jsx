import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORY_COLORS } from '../data/transactions';
import AddTransactionModal from '../components/AddTransactionModal';

function fmt(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function TransactionsPage() {
  const { state, setFilter, deleteTransaction, getFilteredTransactions, getCategories } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [catFilter, setCatFilter] = useState('all');

  const { filters, role } = state;
  const categories = getCategories();

  const handleCatFilter = (cat) => {
    setCatFilter(cat);
    setFilter({ category: cat });
  };

  const txs = getFilteredTransactions();

  return (
    <>
      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}

      <div className="tx-card">
        <div className="tx-header">
          <div style={{ fontSize: 14, fontWeight: 500 }}>All Transactions</div>
          <div className="tx-filters">
            <input
              type="text"
              className="search-input"
              placeholder="Search..."
              value={filters.search}
              onChange={e => setFilter({ search: e.target.value })}
            />
            <select
              className="select-control"
              value={filters.type}
              onChange={e => setFilter({ type: e.target.value })}
            >
              <option value="all">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select
              className="select-control"
              value={filters.sort}
              onChange={e => setFilter({ sort: e.target.value })}
            >
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
            {role === 'admin' && (
              <button className="add-btn" onClick={() => setShowModal(true)}>+ Add</button>
            )}
          </div>
        </div>

        {/* Category quick-filters */}
        <div className="filter-pills">
          <button
            className={`filter-pill ${catFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleCatFilter('all')}
          >All</button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-pill ${catFilter === cat ? 'active' : ''}`}
              onClick={() => handleCatFilter(cat)}
            >{cat}</button>
          ))}
        </div>

        <table className="tx-table">
          <thead>
            <tr>
              <th>Merchant</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              {role === 'admin' && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {txs.length === 0 ? (
              <tr><td colSpan="5"><div className="empty-state">No transactions match your filters.</div></td></tr>
            ) : txs.map(t => {
              const col = CATEGORY_COLORS[t.category] || '#888';
              const d = new Date(t.date);
              const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              return (
                <tr key={t.id}>
                  <td><span className="tx-merchant">{t.merchant}</span></td>
                  <td>
                    <span className="cat-badge" style={{ background: col + '22', color: col }}>
                      {t.category}
                    </span>
                  </td>
                  <td><span className="tx-date">{dateStr}</span></td>
                  <td className={`tx-amount ${t.type}`}>
                    {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td>
                      <button className="delete-btn" onClick={() => deleteTransaction(t.id)}>
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>

        {txs.length > 0 && (
          <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text3)', textAlign: 'right' }}>
            Showing {txs.length} transaction{txs.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
    </>
  );
}

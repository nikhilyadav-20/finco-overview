import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { CATEGORY_COLORS, MONTHLY_DATA } from '../data/transactions';

Chart.register(...registerables);

function fmt(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function SummaryCard({ label, value, change, changeDir, emoji, accentColor }) {
  return (
    <div className="summary-card">
      <div className="card-accent" style={{ background: accentColor }} />
      <div className="card-label">{label}</div>
      <div className="card-value">{value}</div>
      <div className={`card-change ${changeDir}`}>{changeDir === 'up' ? '↑' : '↓'} {change}</div>
      <div className="card-emoji">{emoji}</div>
    </div>
  );
}

function RecentRow({ tx }) {
  const col = CATEGORY_COLORS[tx.category] || '#888';
  const sign = tx.type === 'income' ? '+' : '-';
  return (
    <tr>
      <td><span className="tx-merchant">{tx.merchant}</span></td>
      <td>
        <span className="cat-badge" style={{ background: col + '22', color: col }}>
          {tx.category}
        </span>
      </td>
      <td className={`tx-amount ${tx.type}`}>{sign}{fmt(tx.amount)}</td>
    </tr>
  );
}

export default function DashboardPage({ onNavigate }) {
  const { state, getSummary } = useApp();
  const trendRef = useRef(null);
  const donutRef = useRef(null);
  const trendChart = useRef(null);
  const donutChart = useRef(null);

  const summary = getSummary();
  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Build category breakdown for donut
  const cats = {};
  state.transactions.filter(t => t.type === 'expense').forEach(t => {
    cats[t.category] = (cats[t.category] || 0) + t.amount;
  });
  const catEntries = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const totalExp = catEntries.reduce((s, [, v]) => s + v, 0);
  const isDark = state.theme === 'dark';

  const chartColors = {
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)',
    tick: isDark ? '#5c6b7d' : '#a0aec0',
    line: '#c9a84c',
    lineFill: isDark ? 'rgba(201,168,76,0.09)' : 'rgba(201,168,76,0.12)',
  };

  useEffect(() => {
    if (trendChart.current) trendChart.current.destroy();
    if (!trendRef.current) return;
    trendChart.current = new Chart(trendRef.current, {
      type: 'line',
      data: {
        labels: MONTHLY_DATA.labels,
        datasets: [{
          label: 'Balance', data: MONTHLY_DATA.balance,
          borderColor: chartColors.line, borderWidth: 2.5,
          backgroundColor: chartColors.lineFill, fill: true, tension: 0.42,
          pointRadius: 4, pointBackgroundColor: chartColors.line, pointBorderColor: 'transparent',
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: v => fmt(v.raw) } } },
        scales: {
          x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.tick, font: { size: 11 } } },
          y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.tick, font: { size: 11 }, callback: v => '$' + Math.round(v / 1000) + 'k' }, beginAtZero: false },
        },
      },
    });
    return () => { if (trendChart.current) trendChart.current.destroy(); };
  }, [state.theme]);

  useEffect(() => {
    if (donutChart.current) donutChart.current.destroy();
    if (!donutRef.current || catEntries.length === 0) return;
    donutChart.current = new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: catEntries.map(([k]) => k),
        datasets: [{
          data: catEntries.map(([, v]) => v),
          backgroundColor: catEntries.map(([k]) => CATEGORY_COLORS[k] || '#888'),
          borderWidth: 0, hoverOffset: 5,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: v => v.label + ': ' + fmt(v.raw) } } },
      },
    });
    return () => { if (donutChart.current) donutChart.current.destroy(); };
  }, [state.transactions, state.theme]);

  return (
    <>
      <div className="summary-grid">
        <SummaryCard label="Total Balance" value={fmt(summary.balance)} change="4.2% this month" changeDir="up" emoji="💰" accentColor="linear-gradient(90deg,#c9a84c,#f5dfa0)" />
        <SummaryCard label="Total Income"  value={fmt(summary.income)}  change="12% vs last month" changeDir="up" emoji="📈" accentColor="linear-gradient(90deg,#3ecf8e,#6ee7b7)" />
        <SummaryCard label="Total Expenses" value={fmt(summary.expense)} change="6.1% vs last month" changeDir="down" emoji="📉" accentColor="linear-gradient(90deg,#f56565,#fc8181)" />
        <SummaryCard label="Net Savings" value={fmt(summary.savings)} change="61.9% savings rate" changeDir="up" emoji="🏦" accentColor="linear-gradient(90deg,#a78bfa,#c4b5fd)" />
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-title">Balance Trend</div>
          <div className="chart-sub">6-month overview · Net cashflow</div>
          <div style={{ position: 'relative', height: 220 }}>
            <canvas ref={trendRef} />
          </div>
        </div>

        <div className="chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="chart-title">Spending Breakdown</div>
          <div className="chart-sub">By category · This month</div>
          <div style={{ position: 'relative', height: 160, flexShrink: 0 }}>
            <canvas ref={donutRef} />
          </div>
          <div className="donut-legend">
            {catEntries.slice(0, 5).map(([cat, val]) => (
              <div key={cat} className="legend-row">
                <div className="legend-dot" style={{ background: CATEGORY_COLORS[cat] || '#888' }} />
                <span className="legend-name">{cat}</span>
                <span className="legend-val">{fmt(val)}</span>
                <span className="legend-pct">{((val / totalExp) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="tx-card">
        <div className="tx-header">
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Recent Transactions</div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Last 5 activity</div>
          </div>
          <button className="link-text" onClick={() => onNavigate('transactions')}>View all →</button>
        </div>
        <table className="tx-table">
          <thead><tr><th>Merchant</th><th>Category</th><th>Amount</th></tr></thead>
          <tbody>
            {recent.length === 0
              ? <tr><td colSpan="3"><div className="empty-state">No transactions yet</div></td></tr>
              : recent.map(t => <RecentRow key={t.id} tx={t} />)
            }
          </tbody>
        </table>
      </div>
    </>
  );
}

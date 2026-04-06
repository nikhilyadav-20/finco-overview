import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { CATEGORY_COLORS, MONTHLY_DATA } from '../data/transactions';

Chart.register(...registerables);

function fmt(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function InsightCard({ label, value, note, tagText, tagColor }) {
  return (
    <div className="insight-card">
      <div className="insight-label">{label}</div>
      <div className="insight-value">{value}</div>
      <div className="insight-note">{note}</div>
      {tagText && (
        <span className="insight-tag" style={{ background: tagColor + '20', color: tagColor }}>
          {tagText}
        </span>
      )}
    </div>
  );
}

export default function InsightsPage() {
  const { state, getCategoryBreakdown } = useApp();
  const barRef = useRef(null);
  const hbarRef = useRef(null);
  const barChart = useRef(null);
  const hbarChart = useRef(null);

  const catBreakdown = getCategoryBreakdown();
  const totalExpense = catBreakdown.reduce((s, [, v]) => s + v, 0);
  const totalIncome = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : '0.0';
  const topCat = catBreakdown[0];
  const avgMonthly = (MONTHLY_DATA.expense.reduce((a, b) => a + b, 0) / 6).toFixed(0);

  const isDark = state.theme === 'dark';
  const chartColors = {
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)',
    tick: isDark ? '#5c6b7d' : '#a0aec0',
    income: isDark ? 'rgba(62,207,142,0.85)' : 'rgba(16,185,129,0.80)',
    expense: isDark ? 'rgba(245,101,101,0.85)' : 'rgba(245,101,101,0.80)',
    label: isDark ? '#9aa5b4' : '#4a5568',
  };

  useEffect(() => {
    if (barChart.current) barChart.current.destroy();
    if (!barRef.current) return;
    barChart.current = new Chart(barRef.current, {
      type: 'bar',
      data: {
        labels: MONTHLY_DATA.labels,
        datasets: [
          { label: 'Income', data: MONTHLY_DATA.income, backgroundColor: chartColors.income, borderRadius: 5 },
          { label: 'Expenses', data: MONTHLY_DATA.expense, backgroundColor: chartColors.expense, borderRadius: 5 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: chartColors.label, font: { size: 11 }, boxWidth: 12, borderRadius: 3 } } },
        scales: {
          x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.tick, font: { size: 11 } } },
          y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.tick, font: { size: 11 }, callback: v => '$' + Math.round(v / 1000) + 'k' } },
        },
      },
    });
    return () => { if (barChart.current) barChart.current.destroy(); };
  }, [state.theme]);

  useEffect(() => {
    if (hbarChart.current) hbarChart.current.destroy();
    if (!hbarRef.current || catBreakdown.length === 0) return;
    const top6 = catBreakdown.slice(0, 6);
    hbarChart.current = new Chart(hbarRef.current, {
      type: 'bar',
      data: {
        labels: top6.map(([k]) => k),
        datasets: [{
          label: 'Spent',
          data: top6.map(([, v]) => v),
          backgroundColor: top6.map(([k]) => CATEGORY_COLORS[k] || '#888'),
          borderRadius: 5,
        }],
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: v => fmt(v.raw) } } },
        scales: {
          x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.tick, font: { size: 11 }, callback: v => '$' + v } },
          y: { grid: { display: false }, ticks: { color: chartColors.tick, font: { size: 11 } } },
        },
      },
    });
    return () => { if (hbarChart.current) hbarChart.current.destroy(); };
  }, [state.transactions, state.theme]);

  const maxVal = catBreakdown[0] ? catBreakdown[0][1] : 1;

  return (
    <>
      <div className="insights-row">
        <InsightCard
          label="Top Spending Category"
          value={topCat ? topCat[0] : '—'}
          note={topCat ? fmt(topCat[1]) + ' total spent' : 'No data'}
          tagText="Highest"
          tagColor={topCat ? CATEGORY_COLORS[topCat[0]] : '#888'}
        />
        <InsightCard
          label="Savings Rate"
          value={savingsRate + '%'}
          note="Of total income saved"
          tagText={+savingsRate > 50 ? 'Excellent' : 'Good'}
          tagColor="#3ecf8e"
        />
        <InsightCard
          label="Avg Monthly Spend"
          value={fmt(+avgMonthly)}
          note="6-month average"
          tagText="Stable"
          tagColor="#60a5fa"
        />
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-title">Monthly Comparison</div>
          <div className="chart-sub">Income vs Expenses over 6 months</div>
          <div style={{ position: 'relative', height: 240 }}><canvas ref={barRef} /></div>
        </div>
        <div className="chart-card">
          <div className="chart-title">Category Spending</div>
          <div className="chart-sub">Breakdown by category</div>
          <div style={{ position: 'relative', height: 240 }}><canvas ref={hbarRef} /></div>
        </div>
      </div>

      <div className="tx-card">
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 20 }}>Spending by Category</div>
        {catBreakdown.length === 0 ? (
          <div className="empty-state">No expense data available.</div>
        ) : catBreakdown.map(([cat, amt]) => {
          const pct = totalExpense > 0 ? (amt / totalExpense * 100).toFixed(1) : 0;
          const barW = totalExpense > 0 ? (amt / maxVal * 100).toFixed(1) : 0;
          const col = CATEGORY_COLORS[cat] || '#888';
          return (
            <div key={cat} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7, alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: col, flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text)' }}>{cat}</span>
                </div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{fmt(amt)}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--text3)', minWidth: 40, textAlign: 'right' }}>{pct}%</span>
                </div>
              </div>
              <div className="prog-bg">
                <div className="prog-fill" style={{ width: barW + '%', background: col }} />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

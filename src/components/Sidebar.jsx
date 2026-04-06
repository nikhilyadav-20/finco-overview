import React from 'react';
import { useApp } from '../context/AppContext';

const IconGrid = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>
);
const IconList = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
  </svg>
);
const IconInsights = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

export default function Sidebar({ activePage, setPage, isOpen, onClose }) {
  const { state } = useApp();

  const navItems = [
    { id: 'dashboard',    label: 'Dashboard',     icon: <IconGrid />,     section: 'Overview' },
    { id: 'transactions', label: 'Transactions',  icon: <IconList />,     section: 'Finance' },
    { id: 'insights',     label: 'Insights',      icon: <IconInsights />, section: null },
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="logo">
          <div className="logo-text">Finco</div>
          <div className="logo-sub">Finance Overview</div>
        </div>

        {navItems.map((item, i) => (
          <React.Fragment key={item.id}>
            {(i === 0 || item.section) && (
              <div className="nav-section">{item.section || ''}</div>
            )}
            <div
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => { setPage(item.id); onClose(); }}
            >
              {item.icon}
              {item.label}
            </div>
          </React.Fragment>
        ))}

        <div className="sidebar-bottom">
          <div className="user-chip">
            <div className="avatar">NY</div>
            <div>
              <div className="user-name">Nikhil Yadav</div>
              <div className="user-role-text">
                {state.role === 'admin' ? 'Administrator' : 'Viewer'}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

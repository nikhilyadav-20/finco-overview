import React from 'react';
import { useApp } from '../context/AppContext';

export default function Topbar({ title, onMenuClick }) {
  const { state, setRole, toggleTheme } = useApp();

  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="hamburger" onClick={onMenuClick}>☰</button>
        <span className="topbar-title">{title}</span>
      </div>

      <div className="topbar-right">
        <span className={`role-badge ${state.role}`}>
          {state.role === 'admin' ? 'Admin' : 'Viewer'}
        </span>

        <select
          className="select-control"
          value={state.role}
          onChange={e => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
          {state.theme === 'dark' ? '☀' : '🌙'}
        </button>

        <div className="avatar">NY</div>
      </div>
    </div>
  );
}

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/transactions';

const AppContext = createContext(null);

const initialState = {
  transactions: INITIAL_TRANSACTIONS,
  role: 'admin',
  theme: 'dark',
  filters: {
    search: '',
    type: 'all',
    category: 'all',
    sort: 'date-desc',
  },
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('finlo-state');
      return saved ? JSON.parse(saved) : init;
    } catch {
      return init;
    }
  });

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem('finlo-state', JSON.stringify(state));
  }, [state]);

  // Apply theme to document
  useEffect(() => {
    document.body.classList.toggle('light', state.theme === 'light');
  }, [state.theme]);

  const addTransaction = (tx) => dispatch({ type: 'ADD_TRANSACTION', payload: { ...tx, id: Date.now() } });
  const deleteTransaction = (id) => dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  const setRole = (role) => dispatch({ type: 'SET_ROLE', payload: role });
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });
  const setFilter = (filter) => dispatch({ type: 'SET_FILTER', payload: filter });

  const getFilteredTransactions = () => {
    let data = [...state.transactions];
    const { search, type, category, sort } = state.filters;

    if (search) data = data.filter(t =>
      t.merchant.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    );
    if (type !== 'all') data = data.filter(t => t.type === type);
    if (category !== 'all') data = data.filter(t => t.category === category);

    const sorters = {
      'date-desc':   (a, b) => new Date(b.date) - new Date(a.date),
      'date-asc':    (a, b) => new Date(a.date) - new Date(b.date),
      'amount-desc': (a, b) => b.amount - a.amount,
      'amount-asc':  (a, b) => a.amount - b.amount,
    };
    data.sort(sorters[sort] || sorters['date-desc']);
    return data;
  };

  const getSummary = () => {
    const income  = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: 24830, savings: income - expense };
  };

  const getCategoryBreakdown = () => {
    const cats = {};
    state.transactions.filter(t => t.type === 'expense').forEach(t => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
    return Object.entries(cats).sort((a, b) => b[1] - a[1]);
  };

  const getCategories = () => [...new Set(state.transactions.map(t => t.category))];

  return (
    <AppContext.Provider value={{
      state, dispatch,
      addTransaction, deleteTransaction, setRole, toggleTheme, setFilter,
      getFilteredTransactions, getSummary, getCategoryBreakdown, getCategories,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

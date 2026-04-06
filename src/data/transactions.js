export const CATEGORY_COLORS = {
  'Food & Dining': '#f59e0b',
  'Shopping': '#8b5cf6',
  'Transport': '#3b82f6',
  'Entertainment': '#ec4899',
  'Health': '#10b981',
  'Utilities': '#6366f1',
  'Salary': '#3ecf8e',
  'Freelance': '#c9a84c',
  'Other': '#6b7280',
};

export const INITIAL_TRANSACTIONS = [
  { id: 1,  merchant: 'Monthly Salary',    amount: 5500,   type: 'income',  category: 'Salary',         date: '2024-06-28' },
  { id: 2,  merchant: 'Freelance Project', amount: 1200,   type: 'income',  category: 'Freelance',      date: '2024-06-25' },
  { id: 3,  merchant: 'Amazon',            amount: 189.99, type: 'expense', category: 'Shopping',       date: '2024-06-24' },
  { id: 4,  merchant: 'Whole Foods',       amount: 134.50, type: 'expense', category: 'Food & Dining',  date: '2024-06-23' },
  { id: 5,  merchant: 'Uber',              amount: 28.40,  type: 'expense', category: 'Transport',      date: '2024-06-22' },
  { id: 6,  merchant: 'Netflix',           amount: 15.99,  type: 'expense', category: 'Entertainment',  date: '2024-06-21' },
  { id: 7,  merchant: 'Spotify',           amount: 9.99,   type: 'expense', category: 'Entertainment',  date: '2024-06-20' },
  { id: 8,  merchant: 'Gym Membership',    amount: 49.00,  type: 'expense', category: 'Health',         date: '2024-06-19' },
  { id: 9,  merchant: 'Electricity Bill',  amount: 92.00,  type: 'expense', category: 'Utilities',      date: '2024-06-18' },
  { id: 10, merchant: 'Starbucks',         amount: 6.50,   type: 'expense', category: 'Food & Dining',  date: '2024-06-17' },
  { id: 11, merchant: 'Freelance Design',  amount: 750.00, type: 'income',  category: 'Freelance',      date: '2024-06-15' },
  { id: 12, merchant: 'Zara',              amount: 210.00, type: 'expense', category: 'Shopping',       date: '2024-06-14' },
  { id: 13, merchant: 'Pharmacy',          amount: 34.20,  type: 'expense', category: 'Health',         date: '2024-06-13' },
  { id: 14, merchant: 'Lyft',              amount: 19.60,  type: 'expense', category: 'Transport',      date: '2024-06-12' },
  { id: 15, merchant: 'Internet Bill',     amount: 79.00,  type: 'expense', category: 'Utilities',      date: '2024-06-10' },
  { id: 16, merchant: 'Restaurant',        amount: 88.00,  type: 'expense', category: 'Food & Dining',  date: '2024-06-08' },
  { id: 17, merchant: 'May Salary',        amount: 5500,   type: 'income',  category: 'Salary',         date: '2024-05-30' },
  { id: 18, merchant: 'Consulting',        amount: 900.00, type: 'income',  category: 'Freelance',      date: '2024-05-20' },
  { id: 19, merchant: 'Apple Store',       amount: 299.00, type: 'expense', category: 'Shopping',       date: '2024-05-15' },
  { id: 20, merchant: 'Dentist',           amount: 120.00, type: 'expense', category: 'Health',         date: '2024-05-10' },
];

export const MONTHLY_DATA = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  income:  [4800, 5200, 5500, 6100, 6400, 8450],
  expense: [3100, 2900, 3400, 3200, 3410, 3210],
  balance: [18200, 20100, 22200, 25100, 27700, 24830],
};

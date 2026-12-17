export const DEMO_BRANCHES = [
  { id: 'demo-nairobi', name: 'Nairobi CBD Flagship Branch', location: 'Nairobi' },
  { id: 'demo-westlands', name: 'Westlands Innovation Hub', location: 'Nairobi' },
  { id: 'demo-mombasa', name: 'Mombasa Coastal Branch', location: 'Mombasa' },
  { id: 'demo-kisumu', name: 'Kisumu Lakeside Branch', location: 'Kisumu' },
  { id: 'demo-nakuru', name: 'Nakuru Rift Valley Branch', location: 'Nakuru' },
];

export const DEMO_ACCOUNTS = [
  {
    id: 'acc-1',
    account_type: 'Personal Checking',
    account_number: '408291045512',
    balance: 18450.75,
    loan_limit: 25000,
  },
  {
    id: 'acc-2',
    account_type: 'High-Yield Savings',
    account_number: '408291883204',
    balance: 42300.0,
    loan_limit: 50000,
  },
];

export const DEMO_CARDS = [
  {
    id: 'card-1',
    type: 'Platinum Debit',
    card_number: '4532891044219042',
    CVV: '418',
    date_issued: '04/24',
    expiration_date: '04/28',
    holder: 'Alex Morgan',
    theme: 'emerald',
    frozen: false,
    favorite: true,
    monthlyLimit: 10000,
    spent: 3240,
  },
  {
    id: 'card-2',
    type: 'Virtual Credit',
    card_number: '4916773201845519',
    CVV: '902',
    date_issued: '09/24',
    expiration_date: '09/28',
    holder: 'Alex Morgan',
    theme: 'slate',
    frozen: false,
    favorite: false,
    monthlyLimit: 15000,
    spent: 1820,
  },
  {
    id: 'card-3',
    type: 'Travel Prepaid',
    card_number: '4024007199203318',
    CVV: '653',
    date_issued: '01/25',
    expiration_date: '01/29',
    holder: 'Alex Morgan',
    theme: 'cyan',
    frozen: true,
    favorite: false,
    monthlyLimit: 5000,
    spent: 450,
  },
];

export const DEMO_BENEFICIARIES = [
  { id: 'ben-1', name: 'Sarah Jenkins', account_number: '408200192831', relation: 'Family', email: 'sarah.j@example.com' },
  { id: 'ben-2', name: 'Kofi Mensah', account_number: '408277412904', relation: 'Business', email: 'kofi@mensahstudio.co' },
  { id: 'ben-3', name: 'Amina Hassan', account_number: '408233910294', relation: 'Colleague', email: 'amina.h@example.com' },
  { id: 'ben-4', name: 'CloudScale SaaS', account_number: '408299401283', relation: 'Vendor', email: 'billing@cloudscale.io' },
];

export const DEMO_TRANSACTIONS = [
  {
    id: 'tx-101',
    title: 'Salary Payroll Deposit',
    category: 'Income',
    amount: 4850.0,
    transaction_type: 'credit',
    status: 'Completed',
    receipt_number: 'GO-984120',
    created_at: '2026-12-10T09:15:00Z',
    counterparty: 'Apex Technologies Ltd',
  },
  {
    id: 'tx-102',
    title: 'Transfer to Sarah Jenkins',
    category: 'Transfer',
    amount: 420.0,
    transaction_type: 'debit',
    status: 'Completed',
    receipt_number: 'GO-984089',
    created_at: '2026-12-09T17:42:00Z',
    counterparty: 'Sarah Jenkins',
  },
  {
    id: 'tx-103',
    title: 'AWS Cloud Infrastructure',
    category: 'Software',
    amount: 149.5,
    transaction_type: 'debit',
    status: 'Completed',
    receipt_number: 'GO-983950',
    created_at: '2026-12-08T11:20:00Z',
    counterparty: 'Amazon Web Services',
  },
  {
    id: 'tx-104',
    title: 'Client Retainer Payment',
    category: 'Income',
    amount: 1950.0,
    transaction_type: 'credit',
    status: 'Completed',
    receipt_number: 'GO-983712',
    created_at: '2026-12-06T14:05:00Z',
    counterparty: 'Nairobi FinLabs',
  },
  {
    id: 'tx-105',
    title: 'Kenya Airways Booking',
    category: 'Travel',
    amount: 685.0,
    transaction_type: 'debit',
    status: 'Pending',
    receipt_number: 'GO-983401',
    created_at: '2026-12-04T08:30:00Z',
    counterparty: 'Kenya Airways',
  },
  {
    id: 'tx-106',
    title: 'GreenGrocer Market',
    category: 'Groceries',
    amount: 94.25,
    transaction_type: 'debit',
    status: 'Completed',
    receipt_number: 'GO-983118',
    created_at: '2026-12-02T19:10:00Z',
    counterparty: 'GreenGrocer',
  },
];

export const DEMO_LOANS = [
  {
    id: 'loan-1',
    loan_type: 'Personal Growth Loan',
    amount: 12000,
    interest_rate: 8.5,
    duration: 24,
    collateral: 'Savings Deposit Guarantee',
    status: true,
    start_date: '2026-04-01',
    due_date: '2028-04-01',
    paid_amount: 4200,
  },
];

export const DEMO_CASHFLOW = [
  { month: 'Jul', income: 5200, spending: 3100 },
  { month: 'Aug', income: 5900, spending: 3450 },
  { month: 'Sep', income: 5400, spending: 2980 },
  { month: 'Oct', income: 6400, spending: 3820 },
  { month: 'Nov', income: 6150, spending: 3290 },
  { month: 'Dec', income: 6800, spending: 2740 },
];

export const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Payroll deposit received',
    description: '+$4,850.00 credited to Personal Checking.',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Security alert: New sign-in',
    description: 'Verified login from Nairobi, KE.',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Virtual card statement ready',
    description: 'Your November 2026 PDF statement is available.',
    time: '3d ago',
    unread: false,
  },
];

export function formatCurrency(value, hidden = false) {
  if (hidden) return '••••••';
  const num = Number(value || 0);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function maskCardNumber(num, reveal = false) {
  const str = String(num || '0000000000000000').replace(/\s+/g, '');
  if (reveal) {
    return str.replace(/(.{4})/g, '$1 ').trim();
  }
  const last4 = str.slice(-4);
  return `••••  ••••  ••••  ${last4}`;
}

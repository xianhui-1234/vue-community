import http from './http';

export const fetchTransactions = (status) =>
  http.get('/finance/transactions', { params: status ? { status } : undefined });

export const fetchFinanceSummary = (type, startDate, endDate) =>
  http.get('/finance/summary', {
    params: { type, startDate, endDate }
  });

export const fetchAllWithdrawals = () => http.get('/finance/withdrawals');

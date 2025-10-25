import http from './http';

export const fetchJobs = (city) => http.get('/jobs', { params: city ? { city } : undefined });
export const updateJobStatus = (jobId, status) =>
  http.patch(`/jobs/${jobId}/status`, null, { params: { status } });

export const fetchOrders = (status) => http.get('/orders', { params: status ? { status } : undefined });
export const updateOrderStatus = (orderId, status) =>
  http.patch(`/orders/${orderId}/status`, null, { params: { status } });

export const fetchDisputes = (status) =>
  http.get('/disputes', { params: status ? { status } : undefined });
export const decideDispute = (payload) => http.patch('/disputes', payload);

export const fetchRefunds = (status) =>
  http.get('/refunds', { params: status ? { status } : undefined });
export const decideRefund = (payload) => http.patch('/refunds', payload);

export const fetchWithdrawals = (status) =>
  http.get('/withdrawals', { params: status ? { status } : undefined });
export const decideWithdrawal = (payload) => http.patch('/withdrawals', payload);

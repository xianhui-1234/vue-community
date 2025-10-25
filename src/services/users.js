import http from './http';

export const fetchUserGovernance = () => http.get('/users');
export const updateUserGovernance = (payload) => http.patch('/users', payload);

export const fetchVerificationQueue = (status) =>
  http.get('/verification', { params: status ? { status } : undefined });
export const decideVerification = (payload) => http.patch('/verification', payload);

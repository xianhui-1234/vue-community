import http from './http';

export function login(payload) {
  return http.post('/auth/login', payload);
}

export function logout(token) {
  return http.post('/auth/logout', {}, {
    headers: {
      'X-ADMIN-TOKEN': token
    }
  });
}

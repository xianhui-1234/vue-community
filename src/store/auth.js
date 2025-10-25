import { defineStore } from 'pinia';
import { login, logout } from '../services/auth';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('admin_token') || '',
    profile: JSON.parse(localStorage.getItem('admin_profile') || 'null')
  }),
  getters: {
    isAuthenticated: (state) => !!state.token
  },
  actions: {
    async signIn(credentials) {
      const data = await login(credentials);
      this.token = data.token;
      this.profile = {
        displayName: data.displayName,
        role: data.role
      };
      localStorage.setItem('admin_token', this.token);
      localStorage.setItem('admin_profile', JSON.stringify(this.profile));
    },
    async signOut() {
      if (this.token) {
        await logout(this.token);
      }
      this.$reset();
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_profile');
    }
  }
});

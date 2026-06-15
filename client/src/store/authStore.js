import { create } from 'zustand';
import { api } from '../lib/api.js';

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: localStorage.getItem('nxtbiz.accessToken'),
  loading: false,
  async bootstrap() {
    if (get().user) return;

    set({ loading: true });
    try {
      const { data } = await api.get('/api/auth/me');
      set({ user: data.user });
    } catch {
      localStorage.removeItem('nxtbiz.accessToken');
      set({ accessToken: null, user: null });
    } finally {
      set({ loading: false });
    }
  },
  async login(email, password) {
    const { data } = await api.post('/api/auth/login', { email, password });
    localStorage.setItem('nxtbiz.accessToken', data.accessToken);
    set({ user: data.user, accessToken: data.accessToken });
  },
  async register(name, email, password) {
    const { data } = await api.post('/api/auth/register', { name, email, password });
    localStorage.setItem('nxtbiz.accessToken', data.accessToken);
    set({ user: data.user, accessToken: data.accessToken });
  },
  async logout() {
    await api.post('/api/auth/logout');
    localStorage.removeItem('nxtbiz.accessToken');
    set({ user: null, accessToken: null });
  }
}));

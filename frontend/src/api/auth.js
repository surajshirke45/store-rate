import api from './client';
import { normalizeUser } from './roles';

export async function login(credentials) {
  const { data } = await api.post('/auth/login', credentials);
  return {
    token: data.token,
    user: normalizeUser(data.user),
  };
}

export async function register(payload) {
  const { data } = await api.post('/auth/register', payload);
  return {
    token: data.token,
    user: normalizeUser(data.user),
  };
}

export async function changePassword({ currentPassword, newPassword }) {
  const { data } = await api.put('/auth/password', { currentPassword, newPassword });
  return data;
}

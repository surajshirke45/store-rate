import api from './client';
import { normalizeStore, normalizeUser, toApiRole } from './roles';

function unwrapList(response) {
  return response.data?.data ?? response.data ?? [];
}

export async function getDashboard() {
  const { data } = await api.get('/admin/dashboard');
  return data;
}

export async function getUsers(filters = {}) {
  const params = Object.fromEntries(
    Object.entries(filters)
      .filter(([, value]) => value)
      .map(([key, value]) => [key, key === 'role' ? toApiRole(value) : value])
  );
  const { data } = await api.get('/admin/users', { params });
  return unwrapList({ data }).map(normalizeUser);
}

export async function getUser(id) {
  const { data } = await api.get(`/admin/users/${id}`);
  return normalizeUser(data);
}

export async function createUser(payload) {
  const { data } = await api.post('/admin/users', {
    ...payload,
    role: toApiRole(payload.role),
  });
  return normalizeUser(data);
}

export async function getStores(filters = {}) {
  const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
  const { data } = await api.get('/admin/stores', { params });
  return unwrapList({ data }).map(normalizeStore);
}

export async function createStore(payload) {
  const body = { ...payload };
  if (!body.owner_id) delete body.owner_id;
  const { data } = await api.post('/admin/stores', body);
  return normalizeStore(data);
}

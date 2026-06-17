import api from './client';
import { normalizeOwnerDashboard } from './roles';

export async function getDashboard() {
  const { data } = await api.get('/owner/dashboard');
  return normalizeOwnerDashboard(data);
}

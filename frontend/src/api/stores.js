import api from './client';
import { normalizeStore } from './roles';

function unwrapList(response) {
  return response.data?.data ?? response.data ?? [];
}

export async function getStores(search = '') {
  const params = search ? { search } : undefined;
  const { data } = await api.get('/stores', { params });
  return unwrapList({ data }).map(normalizeStore);
}

export async function submitRating(storeId, rating) {
  const { data } = await api.post('/ratings', { store_id: storeId, rating });
  return data;
}

export async function updateRating(ratingId, rating) {
  const { data } = await api.put(`/ratings/${ratingId}`, { rating });
  return data;
}

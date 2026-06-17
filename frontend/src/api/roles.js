/** Maps between frontend role keys and backend API role values. */
const TO_API = {
  admin: 'ADMIN',
  normal: 'USER',
  store_owner: 'STORE_OWNER',
};

const FROM_API = {
  ADMIN: 'admin',
  USER: 'normal',
  STORE_OWNER: 'store_owner',
};

export const toApiRole = (role) => TO_API[role] || role;

export const fromApiRole = (role) => FROM_API[role] || role;

export const normalizeUser = (user) => {
  if (!user) return user;
  return {
    ...user,
    role: fromApiRole(user.role),
    store_rating: user.store?.averageRating ?? user.store_rating ?? null,
  };
};

export const normalizeStore = (store) => ({
  ...store,
  avg_rating: store.averageRating ?? store.avg_rating ?? 0,
  total_ratings: store.totalRatings ?? store.total_ratings ?? 0,
  user_rating: store.userRating ?? store.user_rating ?? null,
  user_rating_id: store.userRatingId ?? store.user_rating_id ?? null,
});

export const normalizeOwnerDashboard = (data) => ({
  store: data.store,
  avg_rating: data.averageRating ?? data.avg_rating ?? 0,
  total_ratings: data.totalRatings ?? data.total_ratings ?? 0,
  ratings: data.ratings ?? [],
  breakdown: data.breakdown ?? [],
});

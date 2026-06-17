import supabase from "../config/supabase.js";
import { buildQuery } from "../services/query.service.js";

export const getUserDashboard = async (req, res, next) => {
  try {
    const [storesRes, ratingsRes] = await Promise.all([
      supabase.from("stores").select("id", { count: "exact", head: true }),
      supabase.from("ratings").select("id", { count: "exact", head: true }).eq("user_id", req.user.id),
    ]);

    return res.json({
      totalStores: storesRes.count || 0,
      ratingsSubmitted: ratingsRes.count || 0,
    });
  } catch (error) {
    return next(error);
  }
};

export const getStoresForUser = async (req, res, next) => {
  try {
    const q = buildQuery(req.query, ["name", "address", "created_at"], "created_at");
    let query = supabase.from("stores").select("id, name, email, address, created_at", { count: "exact" });
    if (q.search) query = query.or(`name.ilike.%${q.search}%,address.ilike.%${q.search}%`);

    const { data: stores, count, error } = await query.order(q.sortBy, { ascending: q.ascending }).range(q.offset, q.offset + q.limit - 1);
    if (error) throw error;

    const storeIds = stores.map((s) => s.id);
    let ratings = [];
    if (storeIds.length) {
      const { data } = await supabase.from("ratings").select("id, store_id, user_id, rating").in("store_id", storeIds);
      ratings = data || [];
    }

    const data = stores.map((store) => {
      const related = ratings.filter((r) => r.store_id === store.id);
      const mine = related.find((r) => r.user_id === req.user.id);
      const averageRating = related.length ? Number((related.reduce((a, r) => a + r.rating, 0) / related.length).toFixed(2)) : 0;
      return {
        ...store,
        averageRating,
        userRating: mine?.rating || null,
        userRatingId: mine?.id || null,
      };
    });

    return res.json({ data, total: count || 0, page: q.page, limit: q.limit });
  } catch (error) {
    return next(error);
  }
};

export const getStoreDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { data: store, error } = await supabase.from("stores").select("id, name, email, address").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!store) return res.status(404).json({ message: "Store not found" });

    const { data: ratings } = await supabase.from("ratings").select("id, user_id, rating").eq("store_id", id);
    const mine = ratings?.find((r) => r.user_id === req.user.id);
    const averageRating = ratings?.length ? Number((ratings.reduce((a, r) => a + r.rating, 0) / ratings.length).toFixed(2)) : 0;

    return res.json({ ...store, averageRating, userRating: mine?.rating || null });
  } catch (error) {
    return next(error);
  }
};

export const submitRating = async (req, res, next) => {
  try {
    const { store_id, rating } = req.body;
    const { data: existing } = await supabase.from("ratings").select("id, rating").eq("store_id", store_id).eq("user_id", req.user.id).maybeSingle();

    if (existing) {
      const { data, error } = await supabase.from("ratings").update({ rating }).eq("id", existing.id).select("*").single();
      if (error) throw error;
      return res.json(data);
    }

    const { data, error } = await supabase.from("ratings").insert({ store_id, user_id: req.user.id, rating }).select("*").single();
    if (error) throw error;
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
};

export const updateRating = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    const { data, error } = await supabase.from("ratings").update({ rating }).eq("id", id).eq("user_id", req.user.id).select("*").single();
    if (error) throw error;
    return res.json(data);
  } catch (error) {
    return next(error);
  }
};

import supabase from "../config/supabase.js";
import { buildQuery } from "../services/query.service.js";

export const getOwnerDashboard = async (req, res, next) => {
  try {
    const { data: store, error: storeErr } = await supabase
      .from("stores")
      .select("id, name, address")
      .eq("owner_id", req.user.id)
      .maybeSingle();
    if (storeErr) throw storeErr;
    if (!store) return res.status(404).json({ message: "No store assigned" });

    const { data: ratings, error } = await supabase
      .from("ratings")
      .select("id, rating, created_at, user:user_id(name, email)")
      .eq("store_id", store.id)
      .order("created_at", { ascending: false });
    if (error) throw error;

    const totalRatings = ratings.length;
    const averageRating = totalRatings ? Number((ratings.reduce((a, r) => a + r.rating, 0) / totalRatings).toFixed(2)) : 0;
    const breakdown = [1, 2, 3, 4, 5].map((n) => ({ stars: n, count: ratings.filter((r) => r.rating === n).length }));

    return res.json({
      store,
      averageRating,
      totalRatings,
      breakdown,
      ratings: ratings.map((r) => ({
        id: r.id,
        name: r.user?.name || "Unknown",
        email: r.user?.email || "",
        rating: r.rating,
        created_at: r.created_at,
      })),
    });
  } catch (error) {
    return next(error);
  }
};

export const getOwnerRatings = async (req, res, next) => {
  try {
    const q = buildQuery(req.query, ["created_at", "rating"], "created_at");
    const { data: store } = await supabase.from("stores").select("id").eq("owner_id", req.user.id).maybeSingle();
    if (!store) return res.status(404).json({ message: "No store assigned" });

    let query = supabase
      .from("ratings")
      .select("id, rating, created_at, user:user_id(name,email)", { count: "exact" })
      .eq("store_id", store.id);

    if (q.search) query = query.or(`user.name.ilike.%${q.search}%,user.email.ilike.%${q.search}%`);

    const { data, count, error } = await query.order(q.sortBy, { ascending: q.ascending }).range(q.offset, q.offset + q.limit - 1);
    if (error) throw error;

    return res.json({ data, total: count || 0, page: q.page, limit: q.limit });
  } catch (error) {
    return next(error);
  }
};

export { changePassword } from "./auth.controller.js";

import bcrypt from "bcryptjs";
import supabase from "../config/supabase.js";
import { buildQuery } from "../services/query.service.js";

export const getAdminDashboard = async (req, res, next) => {
  try {
    const [usersRes, storesRes, ratingsRes] = await Promise.all([
      supabase.from("users").select("id", { count: "exact", head: true }),
      supabase.from("stores").select("id", { count: "exact", head: true }),
      supabase.from("ratings").select("id", { count: "exact", head: true }),
    ]);

    return res.json({
      totalUsers: usersRes.count || 0,
      totalStores: storesRes.count || 0,
      totalRatings: ratingsRes.count || 0,
    });
  } catch (error) {
    return next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, address, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const { data, error } = await supabase
      .from("users")
      .insert({ name, email, password: hashedPassword, address, role })
      .select("id, name, email, address, role")
      .single();
    if (error) throw error;
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const q = buildQuery(req.query, ["name", "email", "role", "created_at"], "created_at");
    const { name, email, address, role } = req.query;
    let query = supabase.from("users").select("id, name, email, address, role, created_at", { count: "exact" });
    if (q.search) query = query.or(`name.ilike.%${q.search}%,email.ilike.%${q.search}%,address.ilike.%${q.search}%`);
    if (name) query = query.ilike("name", `%${name}%`);
    if (email) query = query.ilike("email", `%${email}%`);
    if (address) query = query.ilike("address", `%${address}%`);
    if (role) query = query.eq("role", role);
    const { data, count, error } = await query.order(q.sortBy, { ascending: q.ascending }).range(q.offset, q.offset + q.limit - 1);
    if (error) throw error;
    return res.json({ data, total: count || 0, page: q.page, limit: q.limit });
  } catch (error) {
    return next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, address, role, created_at")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role === "STORE_OWNER") {
      const { data: store } = await supabase.from("stores").select("id, name").eq("owner_id", id).maybeSingle();
      if (store) {
        const { data: ratings } = await supabase.from("ratings").select("rating").eq("store_id", store.id);
        const averageRating = ratings?.length ? Number((ratings.reduce((acc, item) => acc + item.rating, 0) / ratings.length).toFixed(2)) : 0;
        user.store = { ...store, averageRating };
      } else {
        user.store = null;
      }
    }

    return res.json(user);
  } catch (error) {
    return next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = (({ name, email, address, role }) => ({ name, email, address, role }))(req.body);
    const { data, error } = await supabase.from("users").update(payload).eq("id", id).select("id, name, email, address, role").single();
    if (error) throw error;
    return res.json(data);
  } catch (error) {
    return next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from("users").delete().eq("id", id);
    if (error) throw error;
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

export const createStore = async (req, res, next) => {
  try {
    const { name, email, address, owner_id } = req.body;
    const { data, error } = await supabase.from("stores").insert({ name, email, address, owner_id }).select("*").single();
    if (error) throw error;
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
};

export const getStoresAdmin = async (req, res, next) => {
  try {
    const q = buildQuery(req.query, ["name", "email", "created_at"], "created_at");
    const { name, email, address } = req.query;
    let query = supabase.from("stores").select("id, name, email, address, owner_id, created_at", { count: "exact" });
    if (q.search) query = query.or(`name.ilike.%${q.search}%,address.ilike.%${q.search}%,email.ilike.%${q.search}%`);
    if (name) query = query.ilike("name", `%${name}%`);
    if (email) query = query.ilike("email", `%${email}%`);
    if (address) query = query.ilike("address", `%${address}%`);
    const { data: stores, count, error } = await query.order(q.sortBy, { ascending: q.ascending }).range(q.offset, q.offset + q.limit - 1);
    if (error) throw error;

    const storeIds = stores.map((s) => s.id);
    let ratings = [];
    if (storeIds.length) {
      const ratingsRes = await supabase.from("ratings").select("store_id, rating").in("store_id", storeIds);
      ratings = ratingsRes.data || [];
    }

    const withAverage = stores.map((store) => {
      const related = ratings.filter((r) => r.store_id === store.id);
      const averageRating = related.length ? Number((related.reduce((a, r) => a + r.rating, 0) / related.length).toFixed(2)) : 0;
      return { ...store, averageRating, totalRatings: related.length };
    });

    return res.json({ data: withAverage, total: count || 0, page: q.page, limit: q.limit });
  } catch (error) {
    return next(error);
  }
};

export const getStoreByIdAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from("stores").select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Store not found" });
    return res.json(data);
  } catch (error) {
    return next(error);
  }
};

export const updateStore = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = (({ name, email, address, owner_id }) => ({ name, email, address, owner_id }))(req.body);
    const { data, error } = await supabase.from("stores").update(payload).eq("id", id).select("*").single();
    if (error) throw error;
    return res.json(data);
  } catch (error) {
    return next(error);
  }
};

export const deleteStore = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from("stores").delete().eq("id", id);
    if (error) throw error;
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

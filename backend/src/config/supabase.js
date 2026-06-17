import { createClient } from "@supabase/supabase-js";
import env from "./env.js";

const supabaseKey = env.supabaseServiceRoleKey || env.supabaseAnonKey;

if (!env.supabaseUrl || !supabaseKey) {
  throw new Error("Missing SUPABASE_URL and SUPABASE key in environment.");
}

const supabase = createClient(env.supabaseUrl, supabaseKey);

export default supabase;

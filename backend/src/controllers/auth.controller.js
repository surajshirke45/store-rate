import bcrypt from "bcryptjs";
import supabase from "../config/supabase.js";
import { signToken } from "../utils/jwt.js";

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const { data: user, error } = await supabase.from("users").select("id, password").eq("id", req.user.id).single();
    if (error) throw error;

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return res.status(400).json({ message: "Current password is incorrect" });

    const hashed = await bcrypt.hash(newPassword, 10);
    const { error: updateError } = await supabase.from("users").update({ password: hashed }).eq("id", req.user.id);
    if (updateError) throw updateError;

    return res.json({ message: "Password updated successfully" });
  } catch (error) {
    return next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    const { name, email, password, address } = req.body;

    const { data: existingUser } = await supabase.from("users").select("id").eq("email", email).maybeSingle();
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from("users")
      .insert({ name, email, password: hashedPassword, address, role: "USER" })
      .select("id, name, email, role")
      .single();

    if (error) throw error;

    const token = signToken({ id: data.id, role: data.role, email: data.email });
    return res.status(201).json({ user: data, token });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, role, password")
      .eq("email", email)
      .maybeSingle();

    if (error) throw error;
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken({ id: user.id, role: user.role, email: user.email });
    return res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    return next(error);
  }
};

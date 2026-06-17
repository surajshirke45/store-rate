import { Router } from "express";
import adminRoutes from "./admin.routes.js";
import authRoutes from "./auth.routes.js";
import ownerRoutes from "./owner.routes.js";
import userRoutes from "./user.routes.js";

const router = Router();
router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/owner", ownerRoutes);
router.use("/", userRoutes);

export default router;

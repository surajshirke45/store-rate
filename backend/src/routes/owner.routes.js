import { Router } from "express";
import { changePassword, getOwnerDashboard, getOwnerRatings } from "../controllers/owner.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { changePasswordValidation, paginationValidation } from "../validators/common.validators.js";

const router = Router();
router.use(authenticate, authorize("STORE_OWNER"));
router.get("/dashboard", getOwnerDashboard);
router.get("/ratings", paginationValidation, validate, getOwnerRatings);
router.put("/change-password", changePasswordValidation, validate, changePassword);

export default router;

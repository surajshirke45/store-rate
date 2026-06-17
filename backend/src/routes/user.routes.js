import { Router } from "express";
import { changePassword } from "../controllers/owner.controller.js";
import { getStoreDetails, getStoresForUser, getUserDashboard, submitRating, updateRating } from "../controllers/store.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { changePasswordValidation, paginationValidation, ratingValidation, updateRatingValidation } from "../validators/common.validators.js";

const router = Router();
router.use(authenticate);

router.get("/stores", authorize("USER", "ADMIN"), paginationValidation, validate, getStoresForUser);
router.get("/stores/:id", authorize("USER", "ADMIN"), getStoreDetails);
router.get("/user/dashboard", authorize("USER"), getUserDashboard);

router.post("/ratings", authorize("USER"), ratingValidation, validate, submitRating);
router.put("/ratings/:id", authorize("USER"), updateRatingValidation, validate, updateRating);

router.put("/users/change-password", changePasswordValidation, validate, changePassword);

export default router;

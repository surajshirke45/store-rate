import { Router } from "express";
import { changePassword, login, register } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginValidation, registerValidation } from "../validators/auth.validators.js";
import { changePasswordValidation } from "../validators/common.validators.js";

const router = Router();
router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);
router.put("/password", authenticate, changePasswordValidation, validate, changePassword);

export default router;

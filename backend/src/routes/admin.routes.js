import { Router } from "express";
import {
  createStore,
  createUser,
  deleteStore,
  deleteUser,
  getAdminDashboard,
  getStoreByIdAdmin,
  getStoresAdmin,
  getUserById,
  getUsers,
  updateStore,
  updateUser,
} from "../controllers/admin.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createStoreValidation,
  createUserValidation,
  paginationValidation,
  updateStoreValidation,
  updateUserValidation,
} from "../validators/common.validators.js";

const router = Router();
router.use(authenticate, authorize("ADMIN"));
router.get("/dashboard", getAdminDashboard);
router.post("/users", createUserValidation, validate, createUser);
router.get("/users", paginationValidation, validate, getUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUserValidation, validate, updateUser);
router.delete("/users/:id", deleteUser);

router.post("/stores", createStoreValidation, validate, createStore);
router.get("/stores", paginationValidation, validate, getStoresAdmin);
router.get("/stores/:id", getStoreByIdAdmin);
router.put("/stores/:id", updateStoreValidation, validate, updateStore);
router.delete("/stores/:id", deleteStore);

export default router;

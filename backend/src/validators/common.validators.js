import { body, query } from "express-validator";

const passwordPattern = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export const paginationValidation = [
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
  query("search").optional().isString(),
  query("sortBy").optional().isString(),
  query("sortOrder").optional().isIn(["asc", "desc"]),
];

export const createUserValidation = [
  body("name").trim().isLength({ min: 20, max: 60 }),
  body("email").trim().isEmail(),
  body("address").trim().isLength({ max: 400 }),
  body("role").isIn(["ADMIN", "USER", "STORE_OWNER"]),
  body("password").matches(passwordPattern),
];

export const updateUserValidation = [
  body("name").trim().isLength({ min: 20, max: 60 }),
  body("email").trim().isEmail(),
  body("address").trim().isLength({ max: 400 }),
  body("role").isIn(["ADMIN", "USER", "STORE_OWNER"]),
];

export const createStoreValidation = [
  body("name").trim().notEmpty(),
  body("email").trim().isEmail(),
  body("address").trim().isLength({ max: 400 }),
  body("owner_id").optional().isUUID(),
];

export const updateStoreValidation = [
  body("name").trim().notEmpty(),
  body("email").trim().isEmail(),
  body("address").trim().isLength({ max: 400 }),
  body("owner_id").optional({ nullable: true }).isUUID(),
];

export const ratingValidation = [
  body("store_id").isUUID(),
  body("rating").isInt({ min: 1, max: 5 }),
];

export const updateRatingValidation = [
  body("rating").isInt({ min: 1, max: 5 }),
];

export const changePasswordValidation = [
  body("currentPassword").notEmpty(),
  body("newPassword").matches(passwordPattern),
];

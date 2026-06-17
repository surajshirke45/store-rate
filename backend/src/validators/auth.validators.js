import { body } from "express-validator";

const passwordPattern = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export const registerValidation = [
  body("name").trim().isLength({ min: 20, max: 60 }),
  body("email").trim().isEmail(),
  body("address").trim().isLength({ max: 400 }),
  body("password").matches(passwordPattern),
];

export const loginValidation = [
  body("email").trim().isEmail(),
  body("password").notEmpty(),
];

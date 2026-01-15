import { Router } from "express";
import AuthenticationController from "../controller/authentication.controller.js";
import { body } from "express-validator";
import rateLimit from "express-rate-limit";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
const route = Router();
const registerValidation = [
  // body("email")
  //   .notEmpty()
  //   .escape()
  //   .trim()
  //   .withMessage("Không được để trống trường email")
  //   .isEmail()
  //   .withMessage("Không phải cấu trúc email vui lòng nhập đúng cấu trúc email"),
  body("name").notEmpty().trim().withMessage("Không được để trống trường tên"),
  body("password")
    .notEmpty()
    .trim()
    .withMessage("Không được để trống trường mật khẩu"),
];

const resetPasswordValidation = [
  body("password")
    .notEmpty()
    .withMessage("Không tồn tại password"),
  body("newPassword")
    .notEmpty()
    .withMessage("Không tồn tại newPassword"),
];

const rateLimitApi = rateLimit({
  max: 5,
  windowMs: 1000 * 5 * 60,
  message:
    "bạn không thể thao tác với chức năng này được nữa vui lòng thử lại sau ít phút",
});

const rateLimitLogin =  rateLimit({
  max: 5,
  windowMs: 1000 * 5 * 60,
  message:
    "bạn không thể thao tác với chức năng này được nữa vui lòng thử lại sau ít phút",
});

route.post(
  "/register",
  rateLimitApi,
  registerValidation,
  verifyToken,
  AuthenticationController.register
);

route.post("/login", rateLimitLogin, AuthenticationController.login);

route.post(
  "/reset-password",
  resetPasswordValidation,
  verifyToken,
  AuthenticationController.resetPassword
);

route.post(
  "/send-link-reset-password",
  AuthenticationController.sendLinkResetToken
);

export default route;

import { Router } from "express";
import OtpController from "../controller/otp.controller.js";
import { body } from "express-validator";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import rateLimit from "express-rate-limit";
const route = Router();
const otpVerifyValidation = [
  body("email")
    .notEmpty()
    .escape()
    .trim()
    .withMessage("Không được để trống trường email")
    .isEmail()
    .withMessage("Không phải cấu trúc email vui lòng nhập đúng cấu trúc email"),
  body("otp")
    .notEmpty()
    .escape()
    .withMessage("Không được để trống otp")
    .isNumeric()
    .withMessage("Phải là số"),
];

const otpSendOtpValidation = [
  body("email")
    .notEmpty()
    .escape()
    .trim()
    .withMessage("Không được để trống trường email")
    .isEmail()
    .withMessage("Không phải cấu trúc email vui lòng nhập đúng cấu trúc email"),
];

const ratelimitSendOTP = rateLimit({
  windowMs: 20 * 1000,
  max: 3,
  keyGenerator: (req) => {
    return req.body.email;
  },
  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Vui lòng chờ 20s trước khi gửi lại OTP",
    });
  },
});

route.post("/send-otp",ratelimitSendOTP,otpSendOtpValidation, OtpController.sendOtp);
route.post("/verify-otp", otpVerifyValidation, OtpController.VerifyOtp);

export default route;

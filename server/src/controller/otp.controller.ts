import type { Request, Response } from "express";

import OtpService from "../service/otp.service.js";
import { validationResult } from "express-validator";

class OtpController {
  static async sendOtp(req: Request, res: Response) {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }
    try {
      const { email } = req.body;
      const otpService = await OtpService.otpSend(email);
      return res.status(otpService?.status || 500).json(otpService);
    } catch (error) {
      return res.status(500).json({
        message:"Lỗi trong quá trình thực thi",
        success:false,
      })

    }
  }

  static async resendOtp(req: Request, res: Response) {
    const { email } = req.body;

    return res.status(200).json({
      message: "Gửi lại thành công yêu cầu kiểm tra email lại",
      data: {
        email: email,
      },
    });
  }

  static async VerifyOtp(req: Request, res: Response) {
    try {
      const { email, otp } = req.body;
      const otpVerify = await OtpService.otpVerify(email, otp);

      return res.status(otpVerify.status).json({
        ...otpVerify,
      });
    } catch (error) {
      return res.json({
        error: error,
      });
    }
  }
}

export default OtpController;

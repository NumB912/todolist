import type { Request, Response } from "express";
import AuthenticationService from "../service/auth.service.js";
import { validationResult } from "express-validator";
import Redis from "../lib/db/redis.service.js";

class AuthenticationController {
  static async register(req: Request, res: Response) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }

    try {
      const { name, password } = req.body;
      const { email } = req.payload;
      const registerService = await AuthenticationService.register(
        email,
        name,
        password
      );

      return res.status(registerService?.status || 400).json(registerService);
    } catch (error) {
      throw new Error(`Lỗi trong quá trình thực thi: /n ${error}`);
    }
  }

  static async login(req: Request, res: Response) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }

    try {
      const { email, password } = req.body;
      const registerService = await AuthenticationService.login(
        email,
        password
      );

      return res.status(registerService?.status || 400).json(registerService);
    } catch (error) {
      throw new Error(`Lỗi trong quá trình thực thi: /n ${error}`);
    }
  }

  static async resetPassword(req: Request, res: Response) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }

    try {
      const { email } = req.payload;
      const { newPassword, password } = req.body;
      const redis = Redis.getInstance();
      const client = redis.getClient();
      const isExistToken = await client.hGet(`reset-token:${email}`, "token");
      const tryReset = await client.hGet(`reset-token:${email}`, "try");
      if (!isExistToken) {
        return res.status(400).json({
          status: 400,
          message: "Vui lòng thử lại sau",
          success: false,
        });
      }

      const resetPasswordService = await AuthenticationService.resetPassword(
        email,
        newPassword,
        password
      );

      if (resetPasswordService.success||Number(tryReset) >= 3) {
        await client.del(`reset-token:${email}`);
      } else {
        await client.hIncrBy(`reset-token:${email}`, "try", 1);
      }

      return res.status(resetPasswordService?.status || 500).json({
        ...resetPasswordService,
      });
    } catch (error) {
      console.log(error);

      return res.json({
        error: error,
      });
    }
  }

  static async sendLinkResetToken(req: Request, res: Response) {
    try {
      const { email } = req.body;
      const sendLink = await AuthenticationService.sendLinkResetPassword(email);
      const redis = Redis.getInstance();
      const client = redis.getClient();
      const isExistToken = await client.hGet(`reset-token:${email}`, "token");

      if (isExistToken) {
        client.del(`reset-token:${email}`);
      }

      if (sendLink?.success) {
        client.hSet(`reset-token:${email}`, {
          token: sendLink?.token,
          try: 0,
          createdAt: new Date().toString(),
        });
        await client.expire(`reset-token:${email}`, 300);
      }

      return res.status(sendLink?.status || 400).json({
        ...sendLink,
      });
    } catch (error) {
      return res.json({
        error: error,
      });
    }
  }
}

export default AuthenticationController;

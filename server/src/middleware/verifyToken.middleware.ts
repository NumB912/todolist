import type { NextFunction, Request, Response } from "express";
import JwtService from "../service/jwt.service.js";

declare global {
  namespace Express {
    interface Request {
      payload?: any;
    }
  }
}

export function verifyToken(req: Request, res: Response, next: NextFunction) {
  try {
    const { authorization } = req.headers;
    const token = authorization?.split(" ")[1];
    if (!token) {
      return res.status(400).json({
        message: "Không tồn tại khóa vui lòng đăng nhập",
        success: false,
        status: 400,
      });
    }
    const payload = JwtService.verifyToken(token);
    req.payload = payload;
    next();
  } catch (error) {
    return res.status(500).json({
      error:error,
      message: "Không tồn tại token vui lòng thử lại",
    });
  }
}

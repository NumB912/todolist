import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.config.js";
import type { StringValue } from "ms";
class JwtService {
  static generateToken(payload: object, expries: StringValue = "15m"): string {
    const token = jwt.sign(payload, jwtConfig.accessTokenSecret, {
      expiresIn: expries,
    });
    return token;
  }

  static generateRefreshToken(payload: object): string {
    const token = jwt.sign(payload, jwtConfig.refreshSecret as string, {
      expiresIn: "7d",
    });
    return token;
  }

  static verifyToken(token: string) {
    if (!token) {
      return;
    }
    const verify = jwt.verify(token, jwtConfig.accessTokenSecret as string);
    return verify;
  }

  static verifyRefreshToken(refreshToken: string) {
    if (!refreshToken) {
      return;
    }

    const verify = jwt.verify(refreshToken, jwtConfig.refreshSecret as string);

    return verify;
  }
}

export default JwtService;

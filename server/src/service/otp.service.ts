import { generateOTP } from "../utils/generateOtp.js";
import EmailService from "./email.service.js";
import Redis from "../lib/db/redis.service.js";
import JwtService from "./jwt.service.js";
class OtpService {
  static async otpSend(email: string) {
    try {
      const instance = Redis.getInstance();
      const client = instance.getClient();
      const isExistOtp = await client.hGet(`otp:${email}`, "code");
      if (isExistOtp) {
        client.del(`otp:${email}`);
      }
      const otp = generateOTP();
      await client.hSet(`otp:${email}`, {
        code: otp,
        createAt: String(new Date()),
        try: 0,
      });

      const emailService = new EmailService(email)

      // emailService.sendOTPEmail(otp.toString(),5)
      console.log(otp)
      await client.expire(`otp:${email}`, 300);
      return {
        status: 200,
        message: "Gửi otp thành công",
        success: true,
      };
    } catch (error) {
      return {
        status: 500,
        message: "Lỗi trong quá trình thực thi",
        success: false,
        error:error
      };
    }
  }

  static async otpVerify(email: string, otp: string) {
    try {
      const instance = Redis.getInstance();
      const client = instance.getClient();
      const getOTP = await client.hGet(`otp:${email}`, "code");
      const tryOTP = await client.hGet(`otp:${email}`, "try");
      if (!getOTP) {
        return {
          success: false,
          status: 400,
          message: `OTP đã hết hạn vui lòng thử lại`,
        };
      }

      if (getOTP != otp) {
        await client.hIncrBy(`otp:${email}`, "try", 1);
        if (Number(tryOTP) > 5) {
          await client.del(`otp:${email}`);
          return {
            success: false,
            status: 400,
            message: `Bạn đã nhập quá nhiều lần rồi vui lòng thử lại`,
          };
        }

        return {
          success: false,
          status: 400,
          message: `Bạn đã nhập lỗi còn ${5 - Number(tryOTP)} lần thử lại`,
        };
      }

      await client.del(`otp:${email}`);
      const token = JwtService.generateToken({
        email: email,
        otp: otp,
        type:'otp-token'
      },"5m");

      return {
        status: 200,
        message: "Thành công",
        success: true,
        token:token,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi", {
        cause: error,
      });
    }
  }
}

export default OtpService;

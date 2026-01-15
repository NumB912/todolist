import { DatabaseService } from "../lib/db/db.service.js";
import HashUtils from "../utils/hash.utils.js";
import JwtService from "./jwt.service.js";
import EmailService from "./email.service.js";
import Redis from "../lib/db/redis.service.js";
class AuthenticationService {
  static async login(email: string, password: string) {
    try {
      const instance = await DatabaseService.getInstance();
      const prisma = instance.getClient();
      const user = await prisma.user.findUnique({
        where: {
          email: email,
        },
        select: {
          id: true,
          password: true,
          email: true,
          name: true,
        },
      });

      if (!user) {
        return {
          status: 409,
          message: "Sai tên mật khẩu hoặc email không tồn tại",
          succes: false,
        };
      }

      const comparePassword = await HashUtils.comparePassword(
        password,
        user.password || ""
      );
      if (!comparePassword) {
        return {
          status: 409,
          message: "Sai tên mật khẩu hoặc email không tồn tại",
          succes: false,
        };
      }

      const token = JwtService.generateToken({
        email: user.email,
        id: user.id,
        name: user.name,
      },'1h');

      return {
        status: 200,
        message: "Đăng nhập tài khoản thành công",
        success: true,
        token: token,
      };
    } catch (error) {
      return {
        status: 500,
        message: "Lỗi trong quá trình thực thi",
        success: false,
      };
    }
  }

  static async register(email: string, name: string, password: string) {
    try {
      const instance = await DatabaseService.getInstance();
      const client = instance.getClient();
      const isExistAccount = await client.user.findUnique({
        where: {
          email: email,
        },
        select: {
          id: true,
        },
      });

      if (isExistAccount) {
        return {
          status: 409,
          message:
            "Đã tồn tại người dùng. Vui lòng đăng nhập hoặc dùng một email mới để đăng ký",
          succes: false,
        };
      }

      const passwordHash = await HashUtils.HashPassword(password);
      const createUser = await client.user.create({
        data: {
          email: email,
          name: name,
          password: passwordHash,
          created_at: new Date(),
        },
      });

      if (!createUser) {
        return {
          status: 500,
          message: "Lỗi trong quá trình thực hiện vui lòng thực thi lại",
          success: false,
        };
      }

      return {
        status: 200,
        message: "Đăng ký tài khoản thành công",
        success: true,
      };
    } catch (error) {
      return {
        status: 500,
        message: "Lỗi trong quá trình thực thi",
        success: false,
      };
    }
  }

  static async resetPassword(
    email: string,
    newPassword: string,
    password: string
  ) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();
      const isExist = await client.user.findUnique({
        where: {
          email: email,
        },
        select: {
          password: true,
          email: true,
        },
      });

      if (!isExist) {
        return {
          success: false,
          message:
            "Không tồn tại tài khoản vui lòng đăng ký hoặc nhập đúng email",
          status: 400,
        };
      }

      const comparePassword = await HashUtils.comparePassword(
        password,
        isExist.password || ""
      );

      if (!comparePassword) {
        return {
          success: false,
          message: "Không đúng tài khoản hoặc mật khẩu, vui lòng nhập đúng mật khẩu",
          status: 400,
        };
      }
      const newPasswordHash = await HashUtils.HashPassword(newPassword);
      await client.user.update({
        where: {
          email: email,
        },
        data: {
          password: newPasswordHash,
        },
      });

      return {
        success: true,
        message: "Đổi mật khẩu thành công",
        status: 200,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async sendLinkResetPassword(email: string) {
    try {
      const tokenResetPassword = JwtService.generateToken(
        {
          email: email,
        },
        "10m"
      );

      const emailService = new EmailService(email);
      await emailService.sendLinkResetPassword(email, 5, tokenResetPassword);

      return {
        success: true,
        token: tokenResetPassword,
        status: 200,
        message: "gửi thành công",
      };
    } catch (error) {
      console.log(error);
    }
  }
}

export default AuthenticationService;

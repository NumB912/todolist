import nodemailer, {
  type Transporter,
  type TransportOptions,
} from "nodemailer";
import type { MailOptions } from "nodemailer/lib/ses-transport/index.js";
import mailConfig from "../config/mail.config.js";

class EmailService {
  private readonly from: string;
  private readonly to: string;
  private readonly tranport: Transporter;

  constructor(to: string, from?: string) {
    this.to = to;

    if (from) {
      this.from = from;
    } else {
      this.from = mailConfig.email || "";
    }

    this.tranport = nodemailer.createTransport({
      host: mailConfig.host,
      port: mailConfig.port,
      secure: mailConfig.secure === "456",
      auth: {
        pass: mailConfig.pass,
        user: mailConfig.email,
      },
    } as TransportOptions);
  }

  async sendEmail(mailOptions: MailOptions) {
    return this.tranport.sendMail({
      from: this.from,
      to: this.to,
      ...mailOptions,
    });
  }

  async sendOTPEmail(otp: string, expiresInMinutes: number = 5): Promise<any> {
    const expiresTime = new Date(Date.now() + expiresInMinutes * 60 * 1000);
    const formattedTime = expiresTime.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px; background-color: #f9f9f9;">
        <h2 style="color: #2E86C1; text-align: center;">Mã OTP xác thực</h2>
        <p>Xin chào,</p>
        <p>Dưới đây là mã OTP để xác thực tài khoản của bạn:</p>
        
        <div style="text-align: center; margin: 30px 0; background: #f0f0f0; padding: 20px; border-radius: 10px;">
          <div style="font-size: 32px; font-weight: bold; color: #2E86C1; letter-spacing: 5px;">
            ${otp}
          </div>
          <p style="color: #666; margin-top: 10px;">(Mã OTP gồm 6 chữ số)</p>
        </div>

        <p><strong>Thông tin quan trọng:</strong></p>
        <ul>
          <li>Mã OTP có hiệu lực trong <strong>${expiresInMinutes} phút</strong> (đến <strong>${formattedTime}</strong>).</li>
          <li><strong>KHÔNG chia sẻ</strong> mã này với bất kỳ ai.</li>
          <li>Mã OTP sẽ tự động hết hạn sau thời gian quy định.</li>
          <li>Nếu bạn <strong>không yêu cầu</strong> mã OTP này, vui lòng bỏ qua email.</li>
        </ul>

        <div style="background: #FFF3CD; border: 1px solid #FFEEBA; border-radius: 5px; padding: 15px; margin: 20px 0;">
          <p style="color: #856404; margin: 0;">
            <strong>⚠️ Cảnh báo:</strong> Đội ngũ hỗ trợ của chúng tôi sẽ không bao giờ yêu cầu bạn cung cấp mã OTP.
          </p>
        </div>

        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #888; font-size: 12px; text-align: center;">
          Email được gửi tự động từ hệ thống. Vui lòng không trả lời.
          <br>
          © ${new Date().getFullYear()} My App.
        </p>
      </div>
    `;

    const text = `Mã OTP của bạn là: ${otp}. Mã có hiệu lực đến ${formattedTime}. KHÔNG chia sẻ mã này với ai.`;

    return this.sendEmail({
      to: this.to,
      from: this.from,
      subject: `Mã OTP xác thực - Hết hạn ${formattedTime}`,
      html,
      text,
    });
  }

  async sendLinkResetPassword(to: string, expiresInMinutes: number = 5,token:string) {
    const expiresTime = new Date(Date.now() + expiresInMinutes * 60 * 1000);

    const resetLink = `https://localhost:3000/reset-password?token=${token}`;

    const html = `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Reset mật khẩu</title>
</head>
<body>
  <h3>Đặt lại mật khẩu</h3>

  <p>Bạn đã yêu cầu đặt lại mật khẩu.</p>

  <p>
    Nhấn vào link sau để reset mật khẩu:
    <a href="${resetLink}">Reset mật khẩu</a>
  </p>

  <p>
    Link này sẽ hết hạn lúc:
    <strong>${expiresTime.toLocaleString("vi-VN")}</strong>
  </p>

  <p>Nếu bạn không yêu cầu, hãy bỏ qua email này.</p>
</body>
</html>
`;
  return  await this.sendEmail({
      to,
      subject: "Reset mật khẩu",
      html,
    });
  }
}

export default EmailService;

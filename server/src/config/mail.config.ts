import dotenv from "dotenv";
dotenv.config();
const mailConfig = {
  email: process.env.USER_EMAIL,
  pass: process.env.PASS_EMAIL,
  host:process.env.HOST_EMAIL,
  port:process.env.PORT_EMAIL || "465",
  secure:process.env.SECURE_EMAIL,
};

export default mailConfig;

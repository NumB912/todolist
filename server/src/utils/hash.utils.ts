import * as bcrypt from "bcrypt";
class HashUtils {
  static async HashPassword(password: string) {
    const salt = await bcrypt.genSalt(10);
    const HashPassword = await bcrypt.hash(password, salt);
    return HashPassword;
  }

  static async comparePassword(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }
}

export default HashUtils;

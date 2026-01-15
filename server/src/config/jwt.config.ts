import dotenv from "dotenv";
import type { Secret } from "jsonwebtoken";

dotenv.config()

const jwtConfig = {
    accessTokenSecret:process.env.JWT_SECRET_KEY as Secret,
    refreshSecret:process.env.REFRESH_SECRET_KEY as Secret
}

export default jwtConfig
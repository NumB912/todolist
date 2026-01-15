import dotenv from "dotenv";
dotenv.config();

const configDB = {
  url: process.env.DATABASE_URL,
};

export default configDB;

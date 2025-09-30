import dotenv from "dotenv";
dotenv.config();

export default {
  port: process.env.DISCOUNT_PORT,
  mongo: {
    uri: process.env.DISCOUNT_MONGO_URI,
  },
  ACCESS_TOKEN_SECRET: process.env.DISCOUNT_ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.DISCOUNT_REFRESH_TOKEN_SECRET,
  S3_ACCESS_KEY: process.env.DISCOUNT_S3_ACCESS_KEY,
  S3_SECRET_KEY: process.env.DISCOUNT_S3_SECRET_KEY,
};

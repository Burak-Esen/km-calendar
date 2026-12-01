import dotenv from "dotenv";

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  secret: string;
  mongodbUri: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN!,
  mongodbUri: process.env.MONGODB_URI!,
  secret: process.env.SECRET!,
};

export default config;

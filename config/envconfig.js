import dotenv from "dotenv";
dotenv.config();

const envConfig = {
  PORT: process.env.PORT,
  MONGODB_URL: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
};

export default envConfig;

// configuration file che sensitive data store kare jem ki database url, jwt secretkey security mate use thai aa file
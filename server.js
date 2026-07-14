import express from 'express';
import envConfig from './config/envconfig.js'; 
import db from './config/db.js';
import userRouter from "./routes/route.js";

const port = envConfig.PORT || 3000;
const app = express();


db();

app.use(express.json());
app.use("/api/user", userRouter);

app.listen(port, () => {
  console.log("SERVER STARTED...");
  console.log(`http://localhost:${port}`);
});



import { Router } from "express";
import {
  createUser,
  deleteUser,
  getAllUser,
  getOneUser,
  updateUser,
  userLogin,
  userRegister,
} from "../controller/userController.js";

import userAuth from "../middleware/auth.js";

const userRouter = Router();

userRouter.post("/", createUser);
userRouter.post("/register", userRegister);
userRouter.post("/login", userLogin);
userRouter.get("/", userAuth, getAllUser);
userRouter.get("/:id", userAuth, getOneUser);
userRouter.patch("/:id", userAuth, updateUser);
userRouter.delete("/:id", userAuth, deleteUser);

export default userRouter;
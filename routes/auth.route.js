import { Router } from "express";

import "dotenv/config";
import {
  loginController,
  logoutController,
  signupController,
} from "../controllers/auth.controller.js";
import { userAuthenticated } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.post("/signup", signupController);
authRouter.post("/login", loginController);
authRouter.post("/logout", userAuthenticated, logoutController);

export default authRouter;

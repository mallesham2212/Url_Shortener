import { Router } from "express";
import {
  deleteCode,
  getAllurls,
  shortcode,
  shorten,
} from "../controllers/url.controller.js";
import { userAuthenticated } from "../middlewares/auth.middleware.js";

const urlRouter = Router();

urlRouter.post("/shorten", userAuthenticated, shorten);
urlRouter.get("/codes", userAuthenticated, getAllurls);

urlRouter.delete("/:id", userAuthenticated, deleteCode);

urlRouter.get("/:shortcode", shortcode);

export default urlRouter;

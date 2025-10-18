import jwt from "jsonwebtoken";
import db from "../db/index.js";
import { usersTable } from "../models/user.model.js";
import { eq } from "drizzle-orm";

const jwt_secrete_key = process.env.JWT_SECRET_KEY;

export const userAuthenticated = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res.status(404).json({ message: "Please Login" });
    }
    const decode = jwt.decode(token, jwt_secrete_key);
    if (!decode) {
      return res.status(404).json({ message: "Please Login" });
    }
    const { id } = decode;
    if (!id) {
      return res.status(404).json({ message: "Please Login" });
    }
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));
    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    return res.status(404).json({ message: "Error in authentication " });
  }
};

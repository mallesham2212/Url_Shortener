import { eq } from "drizzle-orm";
import { usersTable } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import signUpValidator from "../validators/auth.validator.js";
import db from "../db/index.js";

const jwt_secrete_key = process.env.JWT_SECRET_KEY;
export const signupController = async (req, res) => {
  try {
    const result = await signUpValidator.safeParseAsync(req.body);
    if (!result.success) {
      const errors = result.error.format();
      return res.status(400).json({ error: errors });
    }

    const { firstname, lastname, email, password } = result.data;

    const [existUser] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (existUser) {
      return res.status(401).json({ message: "Plese Login" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [newUser] = await db
      .insert(usersTable)
      .values({
        firstname,
        lastname,
        email,
        password: hashedPassword,
      })
      .returning();

    const token = jwt.sign({ id: newUser.id }, jwt_secrete_key);

    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    });

    return res.status(201).json({ message: "Signup successful", newUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error while signup" });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [existingUser] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!existingUser) {
      return res.status(401).json({ message: "please signup" });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid Credintials" });
    }
    const token = jwt.sign({ id: existingUser.id }, jwt_secrete_key);
    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    });
    return res.json({ message: "Login Successfull" });
  } catch (error) {
    return res.status(500).json({ error: "Error while Login" });
  }
};

export const logoutController = async (req, res) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });
    res.status(200).json({ message: "logout succesfull" });
  } catch (error) {
    return res.status(500).json({ error: "Error while Logout" });
  }
};

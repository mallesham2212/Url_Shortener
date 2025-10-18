import { nanoid } from "nanoid";
import { urlValidator } from "../validators/auth.validator.js";
import db from "../db/index.js";
import { urlsTable } from "../models/url.table.js";
import { eq } from "drizzle-orm";

export const shorten = async (req, res) => {
  try {
    const urlValidationResult = await urlValidator.safeParseAsync(req.body);
    if (!urlValidationResult.success) {
      return res
        .status(400)
        .json({ message: urlValidationResult.error.format() });
    }
    const { url, code } = urlValidationResult.data;

    const shortCode = code ?? nanoid(6);
    const [result] = await db
      .insert(urlsTable)
      .values({
        shortCode,
        targetURl: url,
        userId: req.user.id,
      })
      .returning({
        id: urlsTable.id,
        shortCode: urlsTable.shortCode,
        target_url: urlsTable.targetURl,
      });

    res.status(201).json({ message: result });
  } catch (error) {
    return res.status(500).json({ message: "Error in shorten" });
  }
};

export const shortcode = async (req, res) => {
  try {
    const { shortcode } = req.params;
    const [result] = await db
      .select()
      .from(urlsTable)
      .where(eq(urlsTable.shortCode, shortcode));
    if (!result) {
      return res.status(401).json({ message: "No shortcode found" });
    }
    return res.redirect(result.targetURl);
  } catch (error) {
    return res.status(500).json({ message: "Error in shortcode" });
  }
};

export const getAllurls = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await db
      .select({ urls: urlsTable.targetURl })
      .from(urlsTable)
      .where(eq(urlsTable.userId, userId));
    res.status(200).json({ message: result });
  } catch (error) {
    return res.status(500).json({ message: "Error in getAllUsers" });
  }
};

export const deleteCode = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db
      .select()
      .from(urlsTable)
      .where(eq(urlsTable.id, id));

    if (result.userId !== req.user.id) {
      return res.status(400).json({ message: "Please select a valid code" });
    }

    const [response] = await db
      .delete(urlsTable)
      .where(eq(urlsTable.id, id))
      .returning({ id: urlsTable.id });
    return res
      .status(200)
      .json({ message: `succesfully deleted ${response.id}` });
  } catch (error) {
    return res.status(500).json({ message: "Error in deleting code" });
  }
};

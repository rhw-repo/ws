import express from "express";
import { body, matchedData } from "express-validator";
import Book from "../models/bookModel.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

// These rules and messages match client/src/utils/validation.js, so keep the two in step.
const STATUSES = ["to-read", "reading", "finished"];

function textField(field, label, plural) {
  return body(field)
    .isString()
    .withMessage(`${label} is required.`)
    .bail()
    .trim()
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isLength({ max: 200 })
    .withMessage(`${label} can be up to 200 characters.`)
    .not()
    .matches(/[<>]/)
    .withMessage(`${plural} can't include < or >.`);
}

function statusField() {
  return body("status")
    .optional()
    .isIn(STATUSES)
    .withMessage("Status must be to-read, reading or finished.");
}

const createRules = [
  textField("title", "Title", "Titles"),
  textField("author", "Author", "Authors"),
  statusField(),
];

// For updates every field is optional, but any field sent must be valid.
const updateRules = [
  textField("title", "Title", "Titles").optional(),
  textField("author", "Author", "Authors").optional(),
  statusField(),
];

router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const books = await Book.find({ userId: req.userId });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findOne({ _id: req.params.id, userId: req.userId });
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch book" });
  }
});

// matchedData() keeps only the validated fields above, so a request can't
// set extra fields such as userId or _id.
router.post("/", createRules, validate, async (req, res) => {
  try {
    const book = await Book.create({ ...matchedData(req), userId: req.userId });
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: "Failed to create book" });
  }
});

router.put("/:id", updateRules, validate, async (req, res) => {
  try {
    const book = await Book.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      matchedData(req),
      { new: true, runValidators: true },
    );
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: "Failed to update book" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete book" });
  }
});

export default router;

const express = require("express");
const Problem = require("../models/Problem");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * CREATE PROBLEM (protected)
 */
router.post("/", auth, async (req, res) => {
  try {
    const problem = await Problem.create(req.body);
    res.status(201).json(problem);
  } catch (err) {
    res.status(400).json({ error: "Invalid data" });
  }
});

/**
 * GET ALL PROBLEMS
 */
router.get("/", auth, async (req, res) => {
  const { difficulty, topic } = req.query;

  const filter = {};
  if (difficulty) filter.difficulty = difficulty;
  if (topic) filter.topic = topic;

  const problems = await Problem.find(filter);
  res.json(problems);
});

/**
 * GET PROBLEM BY ID
 */
router.get("/:id", auth, async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    res.json(problem);
  } catch {
    res.status(404).json({ message: "Problem not found" });
  }
});

module.exports = router;

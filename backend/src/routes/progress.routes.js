const express = require("express");
const Progress = require("../models/Progress");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * CREATE or UPDATE progress (mark solved)
 */
router.post("/", auth, async (req, res) => {
  const { problemId, status } = req.body;

  let progress = await Progress.findOne({
    userId: req.userId,
    problemId,
  });

  if (!progress) {
    progress = await Progress.create({
      userId: req.userId,
      problemId,
      status,
    });
  } else {
    progress.status = status;
    progress.lastSolved = new Date();
    await progress.save();
  }

  res.json(progress);
});

/**
 * GET all progress for user
 */
router.get("/", auth, async (req, res) => {
  const progress = await Progress.find({ userId: req.userId }).populate(
    "problemId"
  );

  res.json(progress);
});

/**
 * UPDATE spaced repetition after revision
 */
router.put("/:id/revise", auth, async (req, res) => {
  const { quality } = req.body; // 0–5
  let progress = await Progress.findById(req.params.id);

  if (!progress) {
    return res.status(404).json({ message: "Progress not found" });
  }

  // SM-2 simplified
  if (quality < 3) {
    progress.interval = 1;
  } else {
    progress.easeFactor = Math.max(
      1.3,
      progress.easeFactor +
        (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );
    progress.interval = Math.ceil(progress.interval * progress.easeFactor);
  }

  progress.nextRevision = new Date(
    Date.now() + progress.interval * 24 * 60 * 60 * 1000
  );

  await progress.save();
  res.json(progress);
});

module.exports = router;

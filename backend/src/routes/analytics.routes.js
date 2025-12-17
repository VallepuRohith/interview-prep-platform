const express = require("express");
const Progress = require("../models/Progress");
const auth = require("../middleware/auth.middleware");
const redis = require("../config/redis");

const router = express.Router();

/**
 * USER ANALYTICS (CACHED)
 */
router.get("/overview", auth, async (req, res) => {
  const cacheKey = `analytics:${req.userId}`;

  // 1️⃣ Check cache
  const cached = await redis.get(cacheKey);
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  // 2️⃣ Compute analytics
  const total = await Progress.countDocuments({ userId: req.userId });
  const solved = await Progress.countDocuments({
    userId: req.userId,
    status: "solved",
  });

  const analytics = {
    totalProblems: total,
    solvedProblems: solved,
  };

  // 3️⃣ Store in cache (5 min)
  await redis.set(cacheKey, JSON.stringify(analytics), {
    EX: 300,
  });

  res.json(analytics);
});

module.exports = router;

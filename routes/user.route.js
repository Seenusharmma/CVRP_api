import express from "express";
import User from "../models/User.js";

const router = express.Router();

// GET current user
router.get("/me", async (req, res, next) => {
  try {
    const user = await User.findById(req.auth.userId);
    res.json(user);
  } catch (err) { next(err); }
});

// Sync user
router.post("/sync", async (req, res, next) => {
  try {
    const { email, username, avatar } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email, username, avatar });
    }
    res.json(user);
  } catch (err) { next(err); }
});

export default router;

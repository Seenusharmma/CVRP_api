import express from "express";
import Comment from "../models/Comment.js";

const router = express.Router();

// Create Comment
router.post("/post/:postId", async (req, res, next) => {
  try {
    const comment = await Comment.create({
      user: req.auth.userId,
      post: req.params.postId,
      content: req.body.content,
    });
    res.json(comment);
  } catch (err) { next(err); }
});

export default router;

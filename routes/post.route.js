import express from "express";
import Post from "../models/Post.js";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Create Post
router.post("/", upload.single("image"), async (req, res, next) => {
  try {
    let imageUrl;
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url;
    }

    const post = await Post.create({
      user: req.auth.userId,
      content: req.body.content,
      image: imageUrl,
    });

    res.json(post);
  } catch (err) { next(err); }
});

// Get all posts
router.get("/", async (req, res, next) => {
  try {
    const posts = await Post.find().populate("user");
    res.json(posts);
  } catch (err) { next(err); }
});

// Like a post
router.post("/:id/like", async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post.likes.includes(req.auth.userId)) {
      post.likes.push(req.auth.userId);
      await post.save();
    }
    res.json(post);
  } catch (err) { next(err); }
});

export default router;

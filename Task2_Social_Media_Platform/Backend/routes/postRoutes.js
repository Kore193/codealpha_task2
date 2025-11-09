const express = require("express");
const jwt = require("jsonwebtoken");
const Post = require("../models/Post");
const User = require("../models/User");

const router = express.Router();

// Middleware to verify JWT token
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Access Denied: No token" });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid Token" });
  }
}

// ✅ Create a Post
router.post("/", verifyToken, async (req, res) => {
  try {
    const { content, image } = req.body;
    const post = new Post({
      user: req.user.id,
      content,
      image
    });
    await post.save();
    res.status(201).json({ message: "Post created successfully", post });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get All Posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "name profilePic")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Like a Post
router.post("/:id/like", verifyToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const liked = post.likes.includes(req.user.id);
    if (liked) {
      post.likes = post.likes.filter(id => id.toString() !== req.user.id);
      await post.save();
      return res.json({ message: "Post unliked" });
    }

    post.likes.push(req.user.id);
    await post.save();
    res.json({ message: "Post liked" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Comment on a Post
router.post("/:id/comment", verifyToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = {
      user: req.user.id,
      text: req.body.text,
      createdAt: new Date()
    };
    post.comments.push(comment);
    await post.save();
    res.json({ message: "Comment added", comment });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

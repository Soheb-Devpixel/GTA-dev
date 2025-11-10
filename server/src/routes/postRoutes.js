import express from "express";
import {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  getComments,
  addComment,
  loadPostsWithCommentsLikes
} from "../controllers/postController.js";

import multer from "multer";

const router = express.Router();

// Configure multer for in-memory uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
router.post(
  "/createpost",
  upload.fields([
    { name: "photos", maxCount: 10 },
    { name: "videos", maxCount: 1 },
    { name: "attachments", maxCount: 1 },
  ]),
  createPost
);

router.post("/:postId/user/:userId/like", likePost);
router.post("/:postId/user/:userId/unlike", unlikePost);



router.get("/", getPosts);
router.get("/:id", getPost);

router.put("/:id", updatePost);
router.delete("/:id", deletePost);



router.get("/:id/comments", getComments);
router.post("/:id/comments", addComment);



export default router;

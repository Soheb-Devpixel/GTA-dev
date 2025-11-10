import * as postService from "../services/postService.js";
import { db } from "../config/firebase.js";


export const getPosts = async (req, res) => {
  const posts = await postService.getAllPosts(req.query);
  res.json(posts);
};

export const getPost = async (req, res) => {
  const post = await postService.getPostById(req.params.id);
  post ? res.json(post) : res.status(404).json({ message: "Post not found" });
};


export const updatePost = async (req, res) => {
  const result = await postService.updatePost(req.params.id, req.body);
  res.json(result);
};

export const deletePost = async (req, res) => {
  const result = await postService.deletePost(req.params.id);
  res.json(result);
};



// Comments
export const getComments = async (req, res) => {
  const comments = await postService.getComments(req.params.id);
  res.json(comments);
};

export const addComment = async (req, res) => {
  const result = await postService.addComment(
    req.params.id,
    req.body.author_id,
    req.body.body
  );
  res.status(201).json(result);
};




export const loadPostsWithCommentsLikes = async (req, res) => {
  try {
    const { posts } = req.body;

    if (!Array.isArray(posts) || posts.length === 0) {
      return res.status(400).json({ error: "Posts array is required" });
    }

    const batch = db.batch();

    for (const post of posts) {
      const postRef = db.collection("Posts").doc(post.postId);

      // 1️⃣ Create Post document
      batch.set(postRef, {
        description: post.description,
        photos: post.photos,
        postedBy: post.postedBy,
        postedGroup: post.postedGroup,
        postedDate: post.postedDate || new Date().toISOString(),
        likes: post.likes || 0,
        comments: post.comments || 0,
      });

      // 2️⃣ Add Comments
      const commentsRef = postRef.collection("Comments");
      if (post.commentUsers && post.commentUsers.length > 0) {
        post.commentUsers.forEach((user) => {
          const commentRef = commentsRef.doc(user.userId);
          batch.set(commentRef, {
            commentMessage: user.commentMessage,
            commentTime: user.commentTime || new Date().toISOString(),
          });
        });
      }

      // 3️⃣ Add Likes
      const likesRef = postRef.collection("Likes");
      if (post.likeUsers && post.likeUsers.length > 0) {
        post.likeUsers.forEach((user) => {
          const likeRef = likesRef.doc(user.userId);
          batch.set(likeRef, {
            likedTime: user.likedTime || new Date().toISOString(),
          });
        });
      }
    }

    await batch.commit();

    res.status(201).json({ message: "✅ Posts with comments & likes loaded successfully" });
  } catch (err) {
    console.error("❌ Error loading posts:", err);
    res.status(500).json({ error: err.message });
  }
};



export const createPost = async (req, res) => {
  try {
    const result = await postService.createPost(req);
    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: result,
    });
  } catch (error) {
    console.error("❌ Error creating post:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



// Likes
export const likePost = async (req, res) => {
  const result = await postService.likePost(req.params.postId, req.params.userId);
  res.json(result);
};

export const unlikePost = async (req, res) => {
  const result = await postService.unlikePost(req.params.postId, req.params.userId);
  res.json(result);
};
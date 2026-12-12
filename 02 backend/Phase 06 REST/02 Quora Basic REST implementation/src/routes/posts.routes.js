// Saare /posts routes yahan hain.
// NOTE: /posts/new wala route /posts/:id se PEHLE hi rakha hai,
// warna Express "new" ko id samajh lega.

const express = require("express");
const router = express.Router();

const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../data/posts");

// INDEX: saare posts feed mein dikhao
router.get("/", (req, res) => {
  res.render("posts/index.ejs", { posts: getAllPosts() });
});

// NEW: naya post banane ka form dikhao
router.get("/new", (req, res) => {
  res.render("posts/new.ejs");
});

// CREATE: form se aaya naya post save karo
router.post("/", (req, res) => {
  const { username, content } = req.body;
  createPost({ username, content });
  res.redirect("/posts");
});

// SHOW: ek post detail mein dikhao
router.get("/:id", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) {
    return res.status(404).send("Post not found!");
  }
  res.render("posts/show.ejs", { post });
});

// EDIT: update karne ka form dikhao
router.get("/:id/edit", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) {
    return res.status(404).send("Post not found!");
  }
  res.render("posts/edit.ejs", { post });
});

// UPDATE: PATCH verb (form POST + _method=PATCH se aata hai, method-override dekho)
router.patch("/:id", (req, res) => {
  const { username, content } = req.body;
  const post = updatePost(req.params.id, { username, content });
  if (!post) {
    return res.status(404).send("Post not found!");
  }
  res.redirect("/posts");
});

// DELETE: DELETE verb (form POST + _method=DELETE se aata hai)
router.delete("/:id", (req, res) => {
  deletePost(req.params.id);
  res.redirect("/posts");
});

module.exports = router;

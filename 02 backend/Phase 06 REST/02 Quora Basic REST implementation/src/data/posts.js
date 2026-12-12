// In-memory post store.
// Abhi ke liye database nahi hai, isliye data yahin array mein rehta hai.
// Agar server restart hua to data reset ho jayega — ye is phase ke liye theek hai.
// Baad mein (DB phase) isi file ko Mongoose model se badal denge, routes ko change nahi karna padega.

const crypto = require("crypto"); // unique ID generate karne ke liye (built-in)

let posts = [
  {
    id: crypto.randomUUID(),
    username: "upmacollege",
    content: "coding matlab apna college!",
  },
  {
    id: crypto.randomUUID(),
    username: "shradhakapra",
    content: "hard work paves the road for success",
  },
  {
    id: crypto.randomUUID(),
    username: "rahulakumar",
    content: "Got selected for my 1st internship today!",
  },
];

function getAllPosts() {
  return posts;
}

function getPostById(id) {
  return posts.find((p) => p.id === id);
}

function createPost({ username, content }) {
  const post = { id: crypto.randomUUID(), username, content };
  posts.push(post);
  return post;
}

function updatePost(id, { username, content }) {
  const post = getPostById(id);
  if (!post) return null;
  post.username = username;
  post.content = content;
  return post;
}

function deletePost(id) {
  posts = posts.filter((p) => p.id !== id);
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };

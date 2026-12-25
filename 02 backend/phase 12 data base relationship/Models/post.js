const mongoose = require("mongoose");

// 1-to-Many (many side): many Posts -> one User.
// `user` stores the ObjectId of its author; `ref: "User"` tells
// Mongoose which model to use when we .populate("user").
const postSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Post content is required"],
      trim: true,
      maxlength: [1000, "Post content cannot exceed 1000 characters"],
    },
    likes: {
      type: Number,
      default: 0,
      min: [0, "Likes cannot be negative"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Post author (user) is required"],
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

const Post = mongoose.model("Post", postSchema);

module.exports = Post;

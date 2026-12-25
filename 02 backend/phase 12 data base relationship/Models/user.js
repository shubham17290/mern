const mongoose = require("mongoose");
const Post = require("./post"); // registers the Post model so .populate("posts") works

const userSchema = new mongoose.Schema({
  username: String,
  addresses: [
    {
      _id: false,
      location: String,
      city: String
    }
  ],
  posts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post"
    }
  ]
});

const User = mongoose.model("User", userSchema);

module.exports = User;

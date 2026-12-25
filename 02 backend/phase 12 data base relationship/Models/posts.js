const mongoose = require("mongoose");
const { Schema } = mongoose; // ✅ Schema import kiya

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const userSchema = new Schema({
  username: String,
  email: String
});

const postSchema = new Schema({
  content: String,
  likes: Number,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User" // ✅ Ye "User" model ko refer karega
  }
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema); // ✅ "Post" likha

const addData = async () => {
  let user1 = new User({
    username: "rahulkumar",
    email: "rahul@gmail.com"
  });

  let post1 = new Post({
    content: "Hello world",
    likes: 9,
    user: user1._id // ya user1 bhi de sakte ho, Mongoose _id le lega
  });

  await user1.save();
  await post1.save();
  console.log("Data saved successfully!");
};

addData();

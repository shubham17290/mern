const mongoose = require("mongoose");
const { connectDB } = require("./db");
const User = require("./Models/user");
const Post = require("./Models/post");
const Customer = require("./Models/customer");
const Order = require("./Models/order");

// Sample data seed. Har run pe pehle purana sample data clear hota hai,
// phir sirf ek clean set insert hota hai — isliye kitni baar bhi chalao,
// duplicates nahi banenge (users: 2, posts: 1, customers: 1, orders: 2).
async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Post.deleteMany({}),
    Customer.deleteMany({}),
    Order.deleteMany({})
  ]);

  // --- Embedded addresses + One-to-Many (User <-> Post) ---
  await User.create({
    username: "sherlockholmes",
    addresses: [
      { location: "221B Baker Street", city: "London" },
      { location: "P32 WallStreet", city: "London" }
    ]
  });

  const rahul = await User.create({
    username: "rahul",
    addresses: [{ location: "MG Road", city: "Indore" }]
  });

  const post = await Post.create({
    content: "Hello Post!",
    likes: 5,
    user: rahul._id
  });

  rahul.posts.push(post._id);
  await rahul.save();

  // --- One-to-Many / Approach 2 (Customer -> Order) ---
  const cust = await Customer.create({ name: "Rahul Kumar" });

  const order1 = await Order.create({ item: "Samosa", price: 10 });
  const order2 = await Order.create({ item: "Chai", price: 20 });

  cust.orders.push(order1._id, order2._id);
  await cust.save();

  // --- Verify populated relationships ---
  const userWithPosts = await User.findById(rahul._id).populate("posts");
  const postWithUser = await Post.findById(post._id).populate("user");
  const customerWithOrders = await Customer.findById(cust._id).populate("orders");

  console.log("\nSeed complete:");
  console.log("- users:", await User.countDocuments());
  console.log("- posts:", await Post.countDocuments());
  console.log("- customers:", await Customer.countDocuments());
  console.log("- orders:", await Order.countDocuments());
  console.log("\nuser with posts:", JSON.stringify(userWithPosts, null, 2));
  console.log("\npost with user:", JSON.stringify(postWithUser, null, 2));
  console.log("\ncustomer with orders:", JSON.stringify(customerWithOrders, null, 2));
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

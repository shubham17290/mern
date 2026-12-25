const mongoose = require("mongoose");
const Order = require("./order"); // registers the Order model so .populate("orders") works

// One-to-Many / Approach 2: store reference to the CHILD document inside
// the PARENT. The Customer (parent) keeps an array of Order (child)
// ObjectIds — exactly like `orders: [ObjectId(...), ObjectId(...)]` in
// the slide. Use .populate("orders") to get the full Order documents.
const customerSchema = new mongoose.Schema({
  name: String,
  orders: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order"
    }
  ]
});

const Customer = mongoose.model("Customer", customerSchema);

module.exports = Customer;

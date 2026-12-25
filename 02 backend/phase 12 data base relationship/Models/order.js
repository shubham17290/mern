const mongoose = require("mongoose");

// Child document for Approach 2. Note: Order does NOT store any
// reference back to Customer — the relationship lives only in
// Customer.orders (that's what makes this "store child ref in parent").
const orderSchema = new mongoose.Schema({
  item: String,
  price: Number
});

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Always serve fresh pages (no cached old data/image after edit)
app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/explorarLust");
}

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/", (req, res) => {
  res.send("Hi, I am root!");
});

// Index route - show all listings
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

// New route - form to create a listing (must be before /listings/:id)
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// Create route - save the new listing from the form
app.post("/listings", async (req, res) => {
  try {
    const newListing = new Listing(req.body);
    await newListing.save();
    res.redirect("/listings");
  } catch (err) {
    console.log(err);
    res.redirect("/listings/new");
  }
});

// Show route - show one listing
app.get("/listings/:id", async (req, res) => {
  try {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) return res.redirect("/listings");
    res.render("listings/show.ejs", { listing });
  } catch (err) {
    console.log(err);
    res.redirect("/listings");
  }
});

// Edit route - form to edit a listing
app.get("/listings/:id/edit", async (req, res) => {
  try {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) return res.redirect("/listings");
    res.render("listings/edit.ejs", { listing });
  } catch (err) {
    console.log(err);
    res.redirect("/listings");
  }
});

// Update route - save the edited listing
app.put("/listings/:id", async (req, res) => {
  try {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body });
    res.redirect(`/listings/${id}`);
  } catch (err) {
    console.log(err);
    res.redirect("/listings");
  }
});

// Delete route - delete a listing
app.delete("/listings/:id", async (req, res) => {
  try {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
  } catch (err) {
    console.log(err);
    res.redirect("/listings");
  }
});

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});

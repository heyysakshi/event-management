const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: String,
    category: String,
    date: String,
    price: Number,
    image: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);

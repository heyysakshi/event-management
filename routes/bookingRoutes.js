const express = require("express");
const Booking = require("../models/Booking");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({ message: "Event ID missing" });
    }

    const booking = new Booking({
      user: req.user.id,
      event: eventId,
      status: "confirmed"
    });

    await booking.save();

    res.status(201).json({ message: "Booking confirmed" });

  } catch (err) {
    console.log("BOOKING ERROR:", err);
    res.status(500).json({ message: "Booking failed" });
  }
});


router.get("/", protect, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "email")
      .populate("event", "title date price");

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

module.exports = router;

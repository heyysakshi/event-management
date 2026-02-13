const express = require("express");
const Event = require("../models/Events");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
});



router.get("/seed", async (req, res) => {
  try {
    await Event.deleteMany();

    const events = await Event.insertMany([
      {
        title: "Music Concert",
        category: "Concerts",
        date: "June 10, 2026",
        price: 1700,
        image: "img1.webp"
      },
      {
        title: "Tech Conference",
        category: "Conferences",
        date: "May 25, 2026",
        price: 1000,
        image: "img2.jpg"
      },
      {
        title: "Business Workshop",
        category: "Workshops",
        date: "May 17, 2026",
        price: 450,
        image: "img3.jpg"
      },
      {
        title: "Startup Meetup",
        category: "Workshops",
        date: "June 5, 2026",
        price: 250,
        image: "img4.jpeg"
      },
      {
        title: "Digital Marketing",
        category: "Workshops",
        date: "May 20, 2026",
        price: 400,
        image: "img5.webp"
      },
      {
        title: "Rock Fest",
        category: "Concerts",
        date: "April 30, 2026",
        price: 850,
        image: "img6.jpg"
      },
      {
        title: "Photography Seminar",
        category: "Conferences",
        date: "May 12, 2026",
        price: 700,
        image: "img7.png"
      },
      {
        title: "College Event",
        category: "College Events",
        date: "June 18, 2026",
        price: 500,
        image: "img8.webp"
      },
      {
        title: "AI Workshop",
        category: "Workshops",
        date: "June 22, 2026",
        price: 1500,
        image: "img9.jpg"
      }
    ]);

    res.json({ message: "Events seeded successfully", events });

  } catch (err) {
    res.status(500).json({ message: "Seeding failed" });
  }
});

module.exports = router;

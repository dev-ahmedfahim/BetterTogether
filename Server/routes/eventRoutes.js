// routes/eventRoutes.js
const express = require("express");
const router = express.Router();
const { getDB } = require("../config/db");
const { protect } = require("../middleware/authMiddleware");
const { ObjectId } = require("mongodb");

router.post("/", protect, async (req, res) => {
  try {
    const { title, description, eventType, thumbnail, location, eventDate } =
      req.body;

    // Validation as per requirements
    if (!title || !location || !eventDate) {
      return res
        .status(400)
        .json({ message: "Title, location, and event date are required" });
    }

    // Requirement: Ensure the date is a future date
    if (new Date(eventDate) < new Date()) {
      return res
        .status(400)
        .json({ message: "Event date must be a future date." });
    }

    const db = getDB();
    const eventsCollection = db.collection("events");

    const newEvent = {
      title,
      description,
      eventType,
      thumbnail,
      location,
      eventDate: new Date(eventDate),

      creatorId: new ObjectId(req.user.id),
      creatorEmail: req.user.email,
      createdAt: new Date(),
    };

    await eventsCollection.insertOne(newEvent);
    res.status(201).json({ message: "Event created successfully" });
  } catch (error) {
    console.error("Create Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/:id/join", protect, async (req, res) => {
  try {
    const db = getDB();
    const eventId = new ObjectId(req.params.id);
    const userId = new ObjectId(req.user.id);

    // Check if the user has already joined
    const event = await db
      .collection("events")
      .findOne({ _id: eventId, "participants.userId": userId });
    if (event) {
      return res
        .status(400)
        .json({ message: "You have already joined this event" });
    }

    // Add user to the participants array
    const result = await db
      .collection("events")
      .updateOne(
        { _id: eventId },
        {
          $addToSet: {
            participants: { userId: userId, email: req.user.email },
          },
        }
      );

    if (result.modifiedCount === 0) {
      return res
        .status(404)
        .json({ message: "Event not found or could not be joined" });
    }

    res.status(200).json({ message: "Successfully joined the event!" });
  } catch (error) {
    console.error("Join Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/my-events", protect, async (req, res) => {
  try {
    const db = getDB();

    const myEvents = await db
      .collection("events")
      .find({
        creatorId: new ObjectId(req.user.id),
      })
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json(myEvents);
  } catch (error) {
    console.error("Get My Events Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/joined-events", protect, async (req, res) => {
  try {
    const db = getDB();
    const userId = new ObjectId(req.user.id);

    // Find all events where the participants array contains the user's ID
    const joinedEvents = await db
      .collection("events")
      .find({
        "participants.userId": userId,
      })
      .sort({ eventDate: 1 })
      .toArray();

    res.status(200).json(joinedEvents);
  } catch (error) {
    console.error("Get Joined Events Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const { search, eventType } = req.query;
    const db = getDB();

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    let query = { eventDate: { $gte: today } };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }
    if (eventType) {
      query.eventType = eventType;
    }

    const events = await db
      .collection("events")
      .find(query)
      .sort({ eventDate: 1 })
      .toArray();

    res.status(200).json(events);
  } catch (error) {
    console.error("Get Events Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", protect, async (req, res) => {
  try {
    const db = getDB();
    const event = await db
      .collection("events")
      .findOne({ _id: new ObjectId(req.params.id) });
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.status(200).json(event);
  } catch (error) {
    console.error("Get Single Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});




router.put("/:id", protect, async (req, res) => {
  try {
    const db = getDB();
    const eventId = new ObjectId(req.params.id);
    const event = await db.collection("events").findOne({ _id: eventId });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.creatorId.toString() !== req.user.id) {
      return res
        .status(401)
        .json({ message: "User not authorized to update this event" });
    }

    const updateData = { ...req.body };

    if (updateData.eventDate) {
      updateData.eventDate = new Date(updateData.eventDate);
    }

    const updatedFields = {
      $set: updateData,
    };

    await db.collection("events").updateOne({ _id: eventId }, updatedFields);
    res.status(200).json({ message: "Event updated successfully" });
  } catch (error) {
    console.error("Update Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

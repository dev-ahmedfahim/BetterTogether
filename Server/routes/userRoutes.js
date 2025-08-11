
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { getDB } = require("../config/db");


router.post("/", async (req, res) => {
  try {
    // 1. Get user data from the frontend (sent after Firebase auth)
    const { name, email, photoURL } = req.body;

    if (!email) {
      return res.status(400).json({ message: "User email is required" });
    }

    const db = getDB();
    const usersCollection = db.collection("users");

    // 2. Check if the user already exists in our MongoDB
    let user = await usersCollection.findOne({ email });

    // 3. If the user doesn't exist, create them in our database
    if (!user) {
      const newUser = {
        name,
        email,
        photoURL,
        createdAt: new Date(),
      };
      const result = await usersCollection.insertOne(newUser);
      // After inserting, we fetch the newly created user document
      user = await usersCollection.findOne({ _id: result.insertedId });
    }

    // 4. Create a JWT payload
    const payload = {
      user: {
        id: user._id,
        email: user.email,
      },
    };

    // 5. Sign the JWT and send it back to the client
    jwt.sign(
      payload,
      process.env.JWT_SECRET, 
      { expiresIn: "7d" }, // Token expires in 7 days
      (err, token) => {
        if (err) throw err;
        res.status(200).json({ token });
      }
    );
  } catch (error) {
    console.error("User endpoint error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

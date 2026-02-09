const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = "mongodb://127.0.0.1:27017/lostandfound"; // DB name: lostandfound

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
  });

// Updated user schema to include email
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true, // prevent duplicate usernames
  },
  email: {
    type: String,
    required: true,
    unique: true, // prevent duplicate emails
  },
  password: {
    type: String,
    required: true,
  },
});

const User = mongoose.model("User", userSchema);

// Signup route updated to include email
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body; // get email from frontend

    // 1. Check required fields
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Username, email, and password are required" });
    }

    // 2. Check if username or email already exists
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Username or email already taken" });
    }

    // 3. Create and save new user
    const newUser = new User({ username, email, password }); // you can hash password later
    await newUser.save();

    // 4. Respond to frontend
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error("Error in /signup:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.password !== password) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    res.json({ message: "Login successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
// Other routes
app.get("/", (req, res) => {
  res.send("This is a home page");
});

app.get("/signup", (req, res) => {
  res.send("This is the signup");
});

app.get("/contacts", (req, res) => {
  res.send("This is contacts");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

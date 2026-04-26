const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// SIGN UP
router.post("/signup", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password)
    return res.status(400).json("All fields required");

  const hash = await bcrypt.hash(password, 10);

  try {
    const user = new User({ firstName, lastName, email, password: hash });
    await user.save();
    res.json("User registered successfully");
  } catch {
    res.status(400).json("Email already exists");
  }
});

// SIGN IN
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json("User not found");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json("Invalid password");

  res.json("Login successful");
});

module.exports = router;
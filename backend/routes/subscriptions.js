const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const Subscription = require("../models/Subscriptions");
const auth = require("../middleware/auth");

const ALGORITHM = "aes-256-cbc";
const KEY = Buffer.from(
  process.env.ENCRYPTION_KEY || "12345678901234567890123456789012",
  "utf8"
);
const IV = Buffer.from(process.env.IV || "1234567890123456", "utf8");

function encrypt(text) {
  if (!text) return "";
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, IV);
  let out = cipher.update(text, "utf8", "hex");
  out += cipher.final("hex");
  return out;
}

function decrypt(hex) {
  if (!hex) return "";
  try {
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, IV);
    let out = decipher.update(hex, "hex", "utf8");
    out += decipher.final("utf8");
    return out;
  } catch (e) {
    console.warn("Failed to decrypt:", hex);
    return hex;
  }
}

// CREATE
router.post("/", auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, amount, dueDate, billingCycle, notes, username, password } =
      req.body;
    if (!name || !amount || !dueDate)
      return res.status(400).json({ message: "Missing fields" });

    const sub = new Subscription({
      userId,
      name,
      amount,
      dueDate: new Date(dueDate),
      billingCycle: billingCycle || "monthly",
      notes: notes || "",
      username: username ? encrypt(username) : "",
      password: password ? encrypt(password) : "",
    });
    await sub.save();
    res.status(201).json(sub);
  } catch (err) {
    console.error("POST /subscriptions error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// LIST (with decrypted creds)
router.get("/", auth, async (req, res) => {
  try {
    const subs = await Subscription.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    const mapped = subs.map((s) => ({
      ...s._doc,
      username: s.username ? decrypt(s.username) : "",
      password: s.password ? decrypt(s.password) : "",
    }));
    res.json(mapped);
  } catch (err) {
    console.error("GET /subscriptions error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET credentials for a specific sub
router.get("/:id/credentials", auth, async (req, res) => {
  try {
    const sub = await Subscription.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!sub) return res.status(404).json({ message: "Not found" });
    res.json({
      username: sub.username ? decrypt(sub.username) : "",
      password: sub.password ? decrypt(sub.password) : "",
    });
  } catch (err) {
    console.error("GET /:id/credentials error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Subscription.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error("DELETE /subscriptions error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ SEND REMINDER EMAIL
router.post("/:id/remind", auth, async (req, res) => {
  try {
    const sub = await Subscription.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!sub) return res.status(404).json({ message: "Subscription not found" });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // you can also add user's email if available
      subject: `Reminder: ${sub.name} payment due soon`,
      text: `Your ${sub.name} subscription of ₹${sub.amount} is due on ${new Date(
        sub.dueDate
      ).toLocaleDateString()}.`,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Reminder sent for:", sub.name);

    res.json({ message: "Reminder sent successfully" });
  } catch (err) {
    console.error("POST /subscriptions/:id/remind error:", err);
    res
      .status(500)
      .json({ message: "Failed to send reminder", error: err.message });
  }
});

module.exports = router;

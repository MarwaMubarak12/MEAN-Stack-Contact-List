const express = require("express");
const router = express.Router();
const Contact = require("../models/contact.model");

router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find();
    console.log("Number of contacts found:", contacts.length);
    console.log("Data from DB:", contacts);
    res.status(200).json(contacts);
  } catch (error) {
    console.log("Error:", error.message);
    res.status(500).json({ message: "Server error while fetching contacts.", error: error.message });
  }
});

module.exports = router;
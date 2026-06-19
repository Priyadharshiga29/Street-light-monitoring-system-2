const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");

let complaints = [];

// Submit complaint
router.post("/", (req, res) => {
  const { name, street, area, description, latitude, longitude } = req.body;

  const complaint = new Complaint(
    name,
    street,
    area,
    description,
    latitude,
    longitude
  );

  complaints.push(complaint);
  res.json(complaint);
});

// Get all complaints
router.get("/", (req, res) => {
  res.json(complaints);
});

// Update status
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (complaint) {
    complaint.status = req.body.status;
    res.json({ message: "Updated" });
  } else {
    res.status(404).json({ message: "Not found" });
  }
});

module.exports = router;

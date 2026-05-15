const express = require("express");
const router = express.Router();
const Repo = require("../models/Repo");

// GET all repos
router.get("/", async (req, res) => {
  const repos = await Repo.find();
  res.json(repos);
});

// CREATE repo
router.post("/", async (req, res) => {
  const newRepo = new Repo(req.body);
  await newRepo.save();
  res.json(newRepo);
});

// UPDATE repo
router.put("/:id", async (req, res) => {
  const updated = await Repo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE repo
router.delete("/:id", async (req, res) => {
  await Repo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
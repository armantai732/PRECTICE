const mongoose = require("mongoose");

const repoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: String,
  image: String,
});

module.exports = mongoose.model("Repo", repoSchema);
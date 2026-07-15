const mongoose = require("mongoose");

const adventureActivitySchema = new mongoose.Schema(
  {
    activity_id: String,
    activity_name: String,
    location: String,
    activity_type: String,
    cost: String,
    duration: String,
    difficulty_level: String,
    safety_rating: String,
    best_season: String,
    description: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("AdventureActivity", adventureActivitySchema);

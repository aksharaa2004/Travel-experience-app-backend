const mongoose = require("mongoose");

const travelExperienceSchema = new mongoose.Schema(
  {
    experience_id: String,
    destination: String,
    state_country: String,
    travel_date: String,
    budget: String,
    duration: String,
    best_place: String,
    food_recommendation: String,
    rating: String,
    travel_tips: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("TravelExperience", travelExperienceSchema);

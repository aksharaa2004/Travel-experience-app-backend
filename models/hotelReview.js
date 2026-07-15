const mongoose = require("mongoose");

const hotelReviewSchema = new mongoose.Schema(
  {
    review_id: String,
    hotel_name: String,
    location: String,
    room_type: String,
    price_per_night: String,
    star_rating: String,
    amenities: String,
    cleanliness_rating: String,
    overall_rating: String,
    review_comments: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("HotelReview", hotelReviewSchema);

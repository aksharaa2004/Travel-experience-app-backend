const HotelReview = require("../models/hotelReview");

const addHotelReview = async (req, res) => {
  try {
    await HotelReview.create(req.body);
    res.json({ status: "success" });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

const viewHotelReview = async (req, res) => {
  try {
    const data = await HotelReview.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

module.exports = {
  addHotelReview,
  viewHotelReview,
};

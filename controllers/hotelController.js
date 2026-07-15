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

const deleteHotelReview = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        status: "failed",
        error: "Hotel review ID is required",
      });
    }

    const result = await HotelReview.findOneAndDelete({ review_id: id });

    if (!result) {
      return res.status(404).json({
        status: "failed",
        error: "Hotel review not found",
      });
    }

    res.json({ status: "success" });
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
  deleteHotelReview,
};

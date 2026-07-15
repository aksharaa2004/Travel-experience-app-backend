const TravelExperience = require("../models/travelExperience");

const addTravelExperience = async (req, res) => {
  try {
    await TravelExperience.create(req.body);
    res.json({ status: "success" });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

const viewTravelExperience = async (req, res) => {
  try {
    const data = await TravelExperience.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

module.exports = {
  addTravelExperience,
  viewTravelExperience,
};

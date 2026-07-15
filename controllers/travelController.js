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

const deleteTravelExperience = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        status: "failed",
        error: "Travel ID is required",
      });
    }

    const result = await TravelExperience.findOneAndDelete({ experience_id: id });

    if (!result) {
      return res.status(404).json({
        status: "failed",
        error: "Travel experience not found",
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
  addTravelExperience,
  viewTravelExperience,
  deleteTravelExperience,
};

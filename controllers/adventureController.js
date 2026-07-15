const AdventureActivity = require("../models/adventureActivity");

const addAdventureActivity = async (req, res) => {
  try {
    await AdventureActivity.create(req.body);
    res.json({ status: "success" });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

const viewAdventureActivity = async (req, res) => {
  try {
    const data = await AdventureActivity.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      status: "failed",
      error: error.message,
    });
  }
};

const deleteAdventureActivity = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        status: "failed",
        error: "Adventure ID is required",
      });
    }

    const result = await AdventureActivity.findOneAndDelete({ activity_id: id });

    if (!result) {
      return res.status(404).json({
        status: "failed",
        error: "Adventure activity not found",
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
  addAdventureActivity,
  viewAdventureActivity,
  deleteAdventureActivity,
};

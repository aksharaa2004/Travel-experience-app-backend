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

module.exports = {
  addAdventureActivity,
  viewAdventureActivity,
};

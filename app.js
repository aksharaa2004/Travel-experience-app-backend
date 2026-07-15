require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const {
  addTravelExperience,
  viewTravelExperience,
  deleteTravelExperience,
} = require("./controllers/travelController");
const {
  addHotelReview,
  viewHotelReview,
  deleteHotelReview,
} = require("./controllers/hotelController");
const {
  addAdventureActivity,
  viewAdventureActivity,
  deleteAdventureActivity,
} = require("./controllers/adventureController");

const app = express();
const PORT = process.env.PORT || 7500;

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("Travel Experience Sharing Platform API Running");
});

app.post("/add_travel", addTravelExperience);
app.post("/view_travel", viewTravelExperience);
app.post("/delete_travel", deleteTravelExperience);
app.post("/add_hotel", addHotelReview);
app.post("/view_hotel", viewHotelReview);
app.post("/delete_hotel", deleteHotelReview);
app.post("/add_adventure", addAdventureActivity);
app.post("/view_adventure", viewAdventureActivity);
app.post("/delete_adventure", deleteAdventureActivity);

app.listen(PORT, () => {
  console.log(`Server Started on port ${PORT}`);
});

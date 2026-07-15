const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
    "mongodb://akshara:Akak4812@ac-kaukwea-shard-00-00.dz9thle.mongodb.net:27017,ac-kaukwea-shard-00-01.dz9thle.mongodb.net:27017,ac-kaukwea-shard-00-02.dz9thle.mongodb.net:27017/traveldb?ssl=true&replicaSet=atlas-9gt2a1-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log(error);
});



const TravelExperience = mongoose.model("TravelExperience", new mongoose.Schema({
    experience_id: String,
    destination: String,
    state_country: String,
    travel_date: String,
    budget: String,
    duration: String,
    best_place: String,
    food_recommendation: String,
    rating: String,
    travel_tips: String
}));



const HotelReview = mongoose.model("HotelReview", new mongoose.Schema({
    review_id: String,
    hotel_name: String,
    location: String,
    room_type: String,
    price_per_night: String,
    star_rating: String,
    amenities: String,
    cleanliness_rating: String,
    overall_rating: String,
    review_comments: String
}));



const AdventureActivity = mongoose.model("AdventureActivity", new mongoose.Schema({
    activity_id: String,
    activity_name: String,
    location: String,
    activity_type: String,
    cost: String,
    duration: String,
    difficulty_level: String,
    safety_rating: String,
    best_season: String,
    description: String
}));



app.get("/", (req, res) => {
    res.send("Travel Experience Sharing Platform API Running");
});



app.post("/add_travel", async (req, res) => {

    try {

        await TravelExperience.create(req.body);

        res.json({
            status: "success"
        });

    } catch (err) {

        res.json({
            status: "failed",
            error: err.message
        });

    }

});

// View Travel Experiences

app.post("/view_travel", async (req, res) => {

    try {

        const data = await TravelExperience.find();

        res.json(data);

    } catch (err) {

        res.json({
            status: "failed",
            error: err.message
        });

    }

});

// ===================================================
// Hotel Review APIs
// ===================================================

// Add Hotel Review

app.post("/add_hotel", async (req, res) => {

    try {

        await HotelReview.create(req.body);

        res.json({
            status: "success"
        });

    } catch (err) {

        res.json({
            status: "failed",
            error: err.message
        });

    }

});

// View Hotel Reviews

app.post("/view_hotel", async (req, res) => {

    try {

        const data = await HotelReview.find();

        res.json(data);

    } catch (err) {

        res.json({
            status: "failed",
            error: err.message
        });

    }

});



app.post("/add_adventure", async (req, res) => {

    try {

        await AdventureActivity.create(req.body);

        res.json({
            status: "success"
        });

    } catch (err) {

        res.json({
            status: "failed",
            error: err.message
        });

    }

});

// View Adventure Activities

app.post("/view_adventure", async (req, res) => {

    try {

        const data = await AdventureActivity.find();

        res.json(data);

    } catch (err) {

        res.json({
            status: "failed",
            error: err.message
        });

    }

});



app.listen(7500, () => {
    console.log("Server Started");
});

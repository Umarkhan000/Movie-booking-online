// index.js  (ESM style)
import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// ✅ Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/umarkhanmovie");
    console.log("✅ MongoDB connected!");
  } catch (err) {
    console.error("❌ DB connection error:", err);
    process.exit(1);
  }
}
connectDB();

// 🎬 Movie Schema + Model
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: String,
  rating: Number,
  releaseDate: Date,
});

const Movie = mongoose.model("Movie", movieSchema);

// 🎟 Booking Schema + Model
const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
  seats: Number,
  bookedAt: { type: Date, default: Date.now },
});

const Booking = mongoose.model("Booking", bookingSchema);

// 🛠 Routes
app.post("/movies", async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/movies", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

app.post("/book", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/bookings", async (req, res) => {
  const bookings = await Booking.find().populate("movieId");
  res.json(bookings);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

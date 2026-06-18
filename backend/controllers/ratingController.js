import Rating from "../models/Rating.js";

export const submitRating = async (req, res) => {
  try {
    const { rating, sessionId, note } = req.body;
    const userAgent = req.headers["user-agent"] || "";

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    if (!sessionId) {
      return res.status(400).json({ message: "Session ID is required" });
    }

    await Rating.create({ rating, sessionId, userAgent, note });

    res.status(201).json({ message: "Rating submitted successfully ✅" });
  } catch (error) {
    console.error("Error submitting rating:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
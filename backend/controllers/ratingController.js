import Rating from "../models/Rating.js";
import sendEmail from "../utils/sendEmail.js";

export const submitRating = async (req, res) => {
  try {
    const { rating, sessionId } = req.body;
    const userAgent = req.headers["user-agent"] || "";

    // Validation
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    if (!sessionId) {
      return res.status(400).json({ message: "Session ID is required" });
    }

    // DB mein save
    const newRating = await Rating.create({ rating, sessionId, userAgent });

    // Email bhejo
    await sendEmail({
      rating: newRating.rating,
      sessionId: newRating.sessionId,
      userAgent: newRating.userAgent,
      createdAt: newRating.createdAt,
    });

    res.status(201).json({ message: "Rating submitted successfully ✅" });
  } catch (error) {
    console.error("Error submitting rating:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
// import mongoose from "mongoose";

// const ratingSchema = new mongoose.Schema(
//   {
//     rating: {
//       type: Number,
//       required: true,
//       min: 1,
//       max: 5,
//     },
//     sessionId: {
//       type: String,
//       required: true,
//     },
//     userAgent: {
//       type: String,
//       default: "",
//     },
//   },
//   {
//     timestamps: true, // createdAt & updatedAt auto mil jaayega
//   }
// );

// const Rating = mongoose.model("Rating", ratingSchema);

// export default Rating;
import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema(
  {
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    sessionId: {
      type: String,
      required: true,
    },
    userAgent: {
      type: String,
      default: "",
    },
    note: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Rating = mongoose.model("Rating", ratingSchema);

export default Rating;
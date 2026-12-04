const mongoose = require("mongoose");

const toySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Toy name is required."],
      trim: true,
      minlength: [2, "Toy name must be at least 2 characters."],
      maxlength: [60, "Toy name must be 60 characters or fewer."]
    },
    emoji: {
      type: String,
      trim: true,
      minlength: [1, "Emoji cannot be empty."],
      maxlength: [8, "Emoji must be 8 characters or fewer."],
      default: "🧸"
    },
    sold: {
      type: String,
      default: "0 sold"
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

module.exports = mongoose.model("Toy", toySchema);

const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: [
        true,
        "Property is required",
      ],
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [
        true,
        "Buyer is required",
      ],
    },

    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      required: [
        true,
        "Review comment is required",
      ],
      trim: true,
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  }
);

reviewSchema.index({
  property: 1,
  createdAt: -1,
});

reviewSchema.index({
  buyer: 1,
  createdAt: -1,
});

module.exports =
  mongoose.model("Review", reviewSchema);
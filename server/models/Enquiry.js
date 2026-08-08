const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: [true, "Property is required"],
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Buyer is required"],
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Seller is required"],
    },

    subject: {
      type: String,
      trim: true,
      default: "Property Enquiry",
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: 2000,
    },

    phone: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["new", "read", "replied", "closed"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

enquirySchema.index({
  seller: 1,
  status: 1,
  createdAt: -1,
});

enquirySchema.index({
  buyer: 1,
  createdAt: -1,
});

enquirySchema.index({
  property: 1,
  createdAt: -1,
});

module.exports =
  mongoose.model("Enquiry", enquirySchema);
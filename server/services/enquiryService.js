const Enquiry = require("../models/Enquiry");
const Property = require("../models/Property");

const createEnquiry = async (
  enquiryData,
  buyerId
) => {
  const {
    propertyId,
    subject,
    message,
    phone,
  } = enquiryData;

  if (!propertyId) {
    throw new Error("Property is required");
  }

  if (!message || !message.trim()) {
    throw new Error("Message is required");
  }

  const property =
    await Property.findById(propertyId);

  if (!property) {
    throw new Error("Property not found");
  }

  if (!property.owner) {
    throw new Error(
      "Property seller information not found"
    );
  }

  if (
    String(property.owner) ===
    String(buyerId)
  ) {
    throw new Error(
      "You cannot send an enquiry for your own property"
    );
  }

  const enquiry = await Enquiry.create({
    property: property._id,
    buyer: buyerId,
    seller: property.owner,
    subject:
      subject?.trim() ||
      "Property Enquiry",
    message: message.trim(),
    phone: phone?.trim() || "",
  });

  return Enquiry.findById(enquiry._id)
    .populate(
      "property",
      "title city state price images"
    )
    .populate(
      "buyer",
      "name email phone"
    )
    .populate(
      "seller",
      "name email phone"
    );
};

const getSellerEnquiries = async (
  sellerId
) => {
  return Enquiry.find({
    seller: sellerId,
  })
    .populate(
      "property",
      "title city state price images"
    )
    .populate(
      "buyer",
      "name email phone"
    )
    .sort({
      createdAt: -1,
    });
};

const getMyEnquiries = async (
  buyerId
) => {
  return Enquiry.find({
    buyer: buyerId,
  })
    .populate(
      "property",
      "title city state price images"
    )
    .populate(
      "seller",
      "name email phone"
    )
    .sort({
      createdAt: -1,
    });
};

const updateEnquiryStatus = async (
  enquiryId,
  sellerId,
  status
) => {
  const allowedStatuses = [
    "new",
    "read",
    "replied",
    "closed",
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error(
      "Invalid enquiry status"
    );
  }

  const enquiry =
    await Enquiry.findOne({
      _id: enquiryId,
      seller: sellerId,
    });

  if (!enquiry) {
    throw new Error(
      "Enquiry not found"
    );
  }

  enquiry.status = status;

  await enquiry.save();

  return Enquiry.findById(
    enquiry._id
  )
    .populate(
      "property",
      "title city state price images"
    )
    .populate(
      "buyer",
      "name email phone"
    )
    .populate(
      "seller",
      "name email phone"
    );
};

const deleteEnquiry = async (
  enquiryId,
  userId
) => {
  const enquiry =
    await Enquiry.findOne({
      _id: enquiryId,
      $or: [
        { buyer: userId },
        { seller: userId },
      ],
    });

  if (!enquiry) {
    throw new Error(
      "Enquiry not found"
    );
  }

  await Enquiry.findByIdAndDelete(
    enquiryId
  );

  return true;
};

module.exports = {
  createEnquiry,
  getSellerEnquiries,
  getMyEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};
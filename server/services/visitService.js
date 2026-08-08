const Visit = require("../models/Visit");
const Property = require("../models/Property");

const createVisit = async ({
  propertyId,
  buyerId,
  visitDate,
  visitTime,
  message,
}) => {
  const property = await Property.findById(propertyId);

  if (!property) {
    throw new Error("Property not found");
  }

  if (property.status !== "published") {
    throw new Error(
      "Visits can only be scheduled for published properties"
    );
  }

  if (
    property.owner.toString() ===
    buyerId.toString()
  ) {
    throw new Error(
      "You cannot schedule a visit for your own property"
    );
  }

  const selectedDate = new Date(visitDate);

  if (Number.isNaN(selectedDate.getTime())) {
    throw new Error("Invalid visit date");
  }

  if (selectedDate <= new Date()) {
    throw new Error(
      "Visit date must be in the future"
    );
  }

  // Prevent duplicate pending/approved visits
  const existingVisit = await Visit.findOne({
    property: propertyId,
    buyer: buyerId,
    visitDate: selectedDate,
    visitTime,
    status: {
      $in: ["pending", "approved"],
    },
  });

  if (existingVisit) {
    throw new Error(
      "You already have a visit scheduled for this date and time"
    );
  }

  const visit = await Visit.create({
    property: propertyId,
    buyer: buyerId,
    seller: property.owner,
    visitDate: selectedDate,
    visitTime,
    message,
  });

  return Visit.findById(visit._id)
    .populate(
      "property",
      "title price city state images"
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

const getMyVisits = async (buyerId) => {
  return Visit.find({
    buyer: buyerId,
  })
    .populate(
      "property",
      "title price city state images address"
    )
    .populate(
      "seller",
      "name email phone"
    )
    .sort({
      visitDate: 1,
      createdAt: -1,
    });
};

const getSellerVisits = async (sellerId) => {
  return Visit.find({
    seller: sellerId,
  })
    .populate(
      "property",
      "title price city state images address"
    )
    .populate(
      "buyer",
      "name email phone"
    )
    .sort({
      visitDate: 1,
      createdAt: -1,
    });
};

const updateVisitStatus = async (
  visitId,
  sellerId,
  status
) => {
  const allowedStatuses = [
    "approved",
    "rejected",
    "completed",
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid visit status");
  }

  const visit = await Visit.findOne({
    _id: visitId,
    seller: sellerId,
  });

  if (!visit) {
    throw new Error(
      "Visit not found or you are not authorized"
    );
  }

  if (visit.status !== "pending") {
    throw new Error(
      "Only pending visits can be updated"
    );
  }

  visit.status = status;

  await visit.save();

  return Visit.findById(visit._id)
    .populate(
      "property",
      "title price city state images"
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

const cancelVisit = async (
  visitId,
  buyerId
) => {
  const visit = await Visit.findOne({
    _id: visitId,
    buyer: buyerId,
  });

  if (!visit) {
    throw new Error(
      "Visit not found or you are not authorized"
    );
  }

  if (
    !["pending", "approved"].includes(
      visit.status
    )
  ) {
    throw new Error(
      "This visit cannot be cancelled"
    );
  }

  visit.status = "cancelled";

  await visit.save();

  return visit;
};

module.exports = {
  createVisit,
  getMyVisits,
  getSellerVisits,
  updateVisitStatus,
  cancelVisit,
};
const {
  createVisit,
  getMyVisits,
  getSellerVisits,
  updateVisitStatus,
  cancelVisit,
} = require("../services/visitService");

const create = async (req, res) => {
  try {
    const {
      propertyId,
      visitDate,
      visitTime,
      message,
    } = req.body;

    if (
      !propertyId ||
      !visitDate ||
      !visitTime
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Property, date and time are required",
      });
    }

    const visit = await createVisit({
      propertyId,
      buyerId: req.user._id,
      visitDate,
      visitTime,
      message,
    });

    res.status(201).json({
      success: true,
      message:
        "Visit request submitted successfully",
      data: {
        visit,
      },
    });
  } catch (error) {
    console.error(
      "CREATE VISIT ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getMine = async (req, res) => {
  try {
    const visits = await getMyVisits(
      req.user._id
    );

    res.status(200).json({
      success: true,
      count: visits.length,
      data: {
        visits,
      },
    });
  } catch (error) {
    console.error(
      "GET MY VISITS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSellerRequests = async (
  req,
  res
) => {
  try {
    const visits = await getSellerVisits(
      req.user._id
    );

    res.status(200).json({
      success: true,
      count: visits.length,
      data: {
        visits,
      },
    });
  } catch (error) {
    console.error(
      "GET SELLER VISITS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const visit = await updateVisitStatus(
      req.params.id,
      req.user._id,
      status
    );

    res.status(200).json({
      success: true,
      message:
        "Visit status updated successfully",
      data: {
        visit,
      },
    });
  } catch (error) {
    console.error(
      "UPDATE VISIT ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const cancel = async (req, res) => {
  try {
    const visit = await cancelVisit(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Visit cancelled successfully",
      data: {
        visit,
      },
    });
  } catch (error) {
    console.error(
      "CANCEL VISIT ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  create,
  getMine,
  getSellerRequests,
  updateStatus,
  cancel,
};
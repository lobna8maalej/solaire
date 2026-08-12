const User = require("../models/User");
const Panel = require("../models/Panel");
const Battery = require("../models/Battery");
const Inverter = require("../models/Inverter");
const Appointment = require("../models/Appointment");
const Quote = require("../models/Quote");
const Payment = require("../models/Payment");
const Contact = require("../models/Contact");
const Review = require("../models/Review");

exports.getDashboardStats = async (req, res) => {
  try {
    const [
      users,
      panels,
      batteries,
      inverters,
      appointments,
      quotes,
      payments,
      contacts,
      reviews,
    ] = await Promise.all([
      User.countDocuments(),
      Panel.countDocuments(),
      Battery.countDocuments(),
      Inverter.countDocuments(),
      Appointment.countDocuments(),
      Quote.countDocuments(),
      Payment.countDocuments(),
      Contact.countDocuments(),
      Review.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      data: {
        users,
        panels,
        batteries,
        inverters,
        appointments,
        quotes,
        payments,
        contacts,
        reviews,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
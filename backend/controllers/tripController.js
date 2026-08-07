import Trip from "../models/trip.js";

// ✅ SAVE TRIP
export const saveTrip = async (req, res) => {
  try {
    const { itinerary } = req.body;

    const trip = new Trip({
      itinerary,
      user: req.user.id,
      status: "saved", // ✅ IMPORTANT
    });

    await trip.save();

    res.json({
      success: true,
      tripId: trip._id,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getUserTrips = async (req, res) => {
  try {
    const userId = req.user.id; 

    const trips = await Trip.find({ user: userId });

    res.json({ success: true, trips });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

export const getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find()
  .populate("user", "name email");

    res.json({
      success: true,
      trips,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
export const getSavedTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ status: "saved" })
      .populate("user", "name email");

    res.json({ success: true, trips });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ DELETE TRIP
export const deleteTrip = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Deleting Trip ID:", id);

    const deletedTrip = await Trip.findByIdAndDelete(id);

    console.log("Deleted Trip:", deletedTrip);

    if (!deletedTrip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.json({
      success: true,
      message: "Trip deleted successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
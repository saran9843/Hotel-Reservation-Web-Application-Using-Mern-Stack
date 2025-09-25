import Room from "../models/room.js"
import Hotel from "../models/hotel.js"
import {createError} from "../utils/error.js"
import mongoose from "mongoose";


export const createRoom = async (req, res, next) => {
  try {
    const hotelId = req.params.hotelid.trim(); // Remove spaces just in case

    // ✅ Check if hotelId is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(hotelId)) {
      return res.status(400).json({ success: false, message: "Invalid hotel ID" });
    }

    // ✅ Check if the hotel exists
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: "Hotel not found" });
    }

    // ✅ Create a new room
    const newRoom = new Room(req.body);
    const savedRoom = await newRoom.save();

    // ✅ Push the room ID into the hotel's `rooms` array
    await Hotel.findByIdAndUpdate(hotelId, {
      $push: { rooms: savedRoom._id },
    });

    res.status(200).json({ success: true, message: "Room created successfully!", data: savedRoom });
  } catch (err) {
    next(err);
  }
};


export const updateRoomAvailability = async (req, res, next) => {
  try {
    await Room.updateOne(
      { "roomNumbers._id": req.params.id },
      { $push: { "roomNumbers.$.unavailableDates": req.body.dates } }
    );
    res.status(200).json("Room status has been updated.");
  } catch (err) {
    next(err);
  }
};

export const updateRoom = async (req, res, next) => {
  try {
    const updatedRoom = await Room.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json(updatedRoom);
  } catch (err) {
    next(err);
  }
};

export const deleteRoom = async (req, res, next) => {
  const { hotelid, id } = req.params;

  console.log("Deleting Room - Hotel ID:", hotelid, "Room ID:", id);

  // Validate MongoDB ObjectId format
  if (!mongoose.Types.ObjectId.isValid(hotelid) || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid room or hotel ID format" });
  }

  try {
    const room = await Room.findById(id);
    if (!room) {
      return res.status(404).json({ success: false, message: "Room not found" });
    }
    await Room.findByIdAndDelete(id);
    try {
      await Hotel.findByIdAndUpdate(hotelid, { $pull: { rooms: id } });
    } catch (err) {
      return next(err);
    }

    res.status(200).json({ success: true, message: "Room has been deleted." });
  } catch (err) {
    next(err);
  }
};


export const getRoom = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: "Room not found" });
    }
    res.status(200).json(room);
  } catch (err) {
    next(err);
  }
};

export const getAllRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find();
    res.status(200).json(rooms);
  } catch (err) {
    next(err);
  }
};
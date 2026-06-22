const express = require("express");
const router = express.Router();

const {
  createHouse,
  addDevice,
  heartbeat,
  getAllHouses,
  getHouseById,
  getDevicesByHouse,
  getDeviceById,
  updateDevice,
  createEmergencyAlert,
  getEmergencyAlertsByHouse,
} = require("../controllers/houseController");

// API 1 - Create House
router.post("/houses", createHouse);

// API 2 - Add Device
router.post("/houses/:house_id/devices", addDevice);

// API 3 - Heartbeat
router.post("/devices/:device_id/heartbeat", heartbeat);

// API 4 - Get All Houses
router.get("/houses", getAllHouses);

// API 5 - Get Single House
router.get("/houses/:house_id", getHouseById);

// API 6 - Get All Devices of a House
router.get("/houses/:house_id/devices", getDevicesByHouse);

// API 7 - Get Single Device
router.get("/devices/:device_id", getDeviceById);

// API 8 - Update Device
router.put("/devices/:device_id", updateDevice);

// API 9 - Create Emergency Alert
router.post(
  "/devices/:device_id/emergency-alert",
  createEmergencyAlert
);

// API 10 - Get Emergency Alerts of a House
router.get(
  "/houses/:house_id/emergency-alerts",
  getEmergencyAlertsByHouse
);

module.exports = router;
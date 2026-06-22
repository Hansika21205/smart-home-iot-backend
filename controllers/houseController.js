const House = require("../models/house");
const Device = require("../models/device");
const EmergencyAlert = require("../models/emergencyAlert");

// API 1 - Create House
const createHouse = async (req, res) => {
  try {
    const house = await House.create(req.body);

    res.status(201).json({
      success: true,
      data: house,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 2 - Add Device
const addDevice = async (req, res) => {
  try {
    const house = await House.findById(req.params.house_id);

    if (!house) {
      return res.status(404).json({
        success: false,
        message: "House not found",
      });
    }

    const device = await Device.create({
      house_id: req.params.house_id,
      device_name: req.body.device_name,
      type: req.body.type,
      location: req.body.location,
      model_number: req.body.model_number,
      status: "offline",
    });

    res.status(201).json({
      success: true,
      data: device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 3 - Heartbeat
const heartbeat = async (req, res) => {
  try {
    const device = await Device.findById(req.params.device_id);

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    device.status = "online";
    device.last_seen = new Date();
    device.current_state = req.body;

    await device.save();

    res.status(200).json({
      success: true,
      message: "Heartbeat received",
      data: device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 4 - Get All Houses
const getAllHouses = async (req, res) => {
  try {
    const houses = await House.find();

    res.status(200).json({
      success: true,
      count: houses.length,
      data: houses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 5 - Get Single House
const getHouseById = async (req, res) => {
  try {
    const house = await House.findById(req.params.house_id);

    if (!house) {
      return res.status(404).json({
        success: false,
        message: "House not found",
      });
    }

    res.status(200).json({
      success: true,
      data: house,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 6 - Get All Devices of a House
const getDevicesByHouse = async (req, res) => {
  try {
    const house = await House.findById(req.params.house_id);

    if (!house) {
      return res.status(404).json({
        success: false,
        message: "House not found",
      });
    }

    const devices = await Device.find({
      house_id: req.params.house_id,
    });

    res.status(200).json({
      success: true,
      count: devices.length,
      data: devices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 7 - Get Single Device
const getDeviceById = async (req, res) => {
  try {
    const device = await Device.findById(req.params.device_id);

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    res.status(200).json({
      success: true,
      data: device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 8 - Update Device
const updateDevice = async (req, res) => {
  try {
    const device = await Device.findByIdAndUpdate(
      req.params.device_id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Device updated successfully",
      data: device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 9 - Create Emergency Alert
const createEmergencyAlert = async (req, res) => {
  try {
    const device = await Device.findById(req.params.device_id);

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    const alert = await EmergencyAlert.create({
      house_id: device.house_id,
      device_id: req.params.device_id,
      alert_type: req.body.alert_type,
      message: req.body.message,
      severity: req.body.severity,
      status: "active",
    });

    res.status(201).json({
      success: true,
      message: "Emergency alert created",
      data: alert,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API 10 - Get Emergency Alerts of a House
const getEmergencyAlertsByHouse = async (req, res) => {
  try {
    const house = await House.findById(req.params.house_id);

    if (!house) {
      return res.status(404).json({
        success: false,
        message: "House not found",
      });
    }

    const alerts = await EmergencyAlert.find({
      house_id: req.params.house_id,
    }).populate("device_id");

    res.status(200).json({
      success: true,
      count: alerts.length,
      data: alerts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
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
};
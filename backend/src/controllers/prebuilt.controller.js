import Prebuilt from "../models/prebuilt.model.js";
import Cable from "../models/cable.model.js";
import Comb from "../models/comb.model.js";
import Connector from "../models/connector.model.js";

const handleError = (res, error) => {
  console.error(error);
  res.status(500).json({ status: "error", message: "Server error" });
};

// Create a prebuilt product
export const createPrebuilt = async (req, res) => {
  try {
    const { name, cable, comb, connector, inStock, image, active } = req.body;

    // Validate references
    const cableDoc = await Cable.findById(cable);
    const combDoc = await Comb.findById(comb);
    const connectorDoc = await Connector.findById(connector);

    if (!cableDoc || !combDoc || !connectorDoc) {
      return res.status(400).json({
        status: "error",
        message: "Invalid cable, comb, or connector ID",
      });
    }

    // Calculate price
    const price =
      (cableDoc.price || cableDoc.options?.[0]?.price || 0) +
      (combDoc.price || 0) +
      (connectorDoc.price || 0);

    const prebuilt = await Prebuilt.create({
      name,
      cable,
      comb,
      connector,
      price,
      inStock,
      image,
      active,
    });

    res.status(201).json({
      status: "success",
      data: { prebuilt },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Update a prebuilt product
export const updatePrebuilt = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, cable, comb, connector, inStock, image, active } = req.body;

    // Validate references
    const cableDoc = await Cable.findById(cable);
    const combDoc = await Comb.findById(comb);
    const connectorDoc = await Connector.findById(connector);

    if (!cableDoc || !combDoc || !connectorDoc) {
      return res.status(400).json({
        status: "error",
        message: "Invalid cable, comb, or connector ID",
      });
    }

    // Calculate price
    const price =
      (cableDoc.price || cableDoc.options?.[0]?.price || 0) +
      (combDoc.price || 0) +
      (connectorDoc.price || 0);

    const prebuilt = await Prebuilt.findByIdAndUpdate(
      id,
      { name, cable, comb, connector, price, inStock, image, active },
      { new: true }
    );

    if (!prebuilt) {
      return res.status(404).json({
        status: "error",
        message: "Prebuilt product not found",
      });
    }

    res.json({
      status: "success",
      data: { prebuilt },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get all prebuilt products
export const getPrebuilts = async (req, res) => {
  try {
    const { active, length } = req.query;
    const query = active !== undefined ? { active: active === "true" } : {};
    if (length) query.length = length;
    const prebuilts = await Prebuilt.find(query)
      .populate("cable")
      .populate("comb")
      .populate("connector")
      .sort({ name: 1 });

    res.json({
      status: "success",
      data: { prebuilts },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get a single prebuilt product
export const getPrebuiltById = async (req, res) => {
  try {
    const { id } = req.params;
    const prebuilt = await Prebuilt.findById(id)
      .populate("cable")
      .populate("comb")
      .populate("connector");

    if (!prebuilt) {
      return res.status(404).json({
        status: "error",
        message: "Prebuilt product not found",
      });
    }

    res.json({
      status: "success",
      data: { prebuilt },
    });
  } catch (error) {
    handleError(res, error);
  }
};

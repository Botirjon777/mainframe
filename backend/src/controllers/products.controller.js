import Comb from "../models/comb.model.js";
import Connector from "../models/connector.model.js";
import Cable from "../models/cable.model.js";
import Product from "../models/product.model.js";

// Helper function to handle errors
const handleError = (res, error, statusCode = 500) => {
  res.status(statusCode).json({
    status: "error",
    message: error.message || "An error occurred",
  });
};

// Create a new Comb
export const createComb = async (req, res) => {
  try {
    const comb = await Comb.create(req.body);
    res.status(201).json({
      status: "success",
      data: { comb },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Create a new Connector
export const createConnector = async (req, res) => {
  try {
    const connector = await Connector.create(req.body);
    res.status(201).json({
      status: "success",
      data: { connector },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Create a new Cable
export const createCable = async (req, res) => {
  try {
    const cable = await Cable.create(req.body);
    res.status(201).json({
      status: "success",
      data: { cable },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Create a new Product
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get all Combs
export const getCombs = async (req, res) => {
  try {
    const { active } = req.query;
    const query = active !== undefined ? { active: active === "true" } : {};
    const combs = await Comb.find(query).sort({ name: 1 });
    res.json({
      status: "success",
      data: { combs },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get single Comb
export const getCombById = async (req, res) => {
  try {
    const comb = await Comb.findById(req.params.id);
    if (!comb) {
      return res
        .status(404)
        .json({ status: "error", message: "Comb not found" });
    }
    res.json({
      status: "success",
      data: { comb },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Update Comb
export const updateComb = async (req, res) => {
  try {
    const comb = await Comb.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!comb) {
      return res
        .status(404)
        .json({ status: "error", message: "Comb not found" });
    }
    res.json({
      status: "success",
      data: { comb },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Delete Comb
export const deleteComb = async (req, res) => {
  try {
    const comb = await Comb.findByIdAndDelete(req.params.id);
    if (!comb) {
      return res
        .status(404)
        .json({ status: "error", message: "Comb not found" });
    }
    res.json({
      status: "success",
      message: "Comb deleted successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get all Connectors
export const getConnectors = async (req, res) => {
  try {
    const { active, type } = req.query;
    const query = {};
    if (active !== undefined) query.active = active === "true";
    if (type) query.type = type;
    const connectors = await Connector.find(query).sort({ name: 1 });
    res.json({
      status: "success",
      data: { connectors },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get single Connector
export const getConnectorById = async (req, res) => {
  try {
    const connector = await Connector.findById(req.params.id);
    if (!connector) {
      return res
        .status(404)
        .json({ status: "error", message: "Connector not found" });
    }
    res.json({
      status: "success",
      data: { connector },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Update Connector
export const updateConnector = async (req, res) => {
  try {
    const connector = await Connector.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!connector) {
      return res
        .status(404)
        .json({ status: "error", message: "Connector not found" });
    }
    res.json({
      status: "success",
      data: { connector },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Delete Connector
export const deleteConnector = async (req, res) => {
  try {
    const connector = await Connector.findByIdAndDelete(req.params.id);
    if (!connector) {
      return res
        .status(404)
        .json({ status: "error", message: "Connector not found" });
    }
    res.json({
      status: "success",
      message: "Connector deleted successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get all Cables
export const getCables = async (req, res) => {
  try {
    const { active, length } = req.query;
    const query = {};
    if (active !== undefined) query.active = active === "true";
    if (length) query.length = length;
    const cables = await Cable.find(query).sort({ name: 1 });
    res.json({
      status: "success",
      data: { cables },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get single Cable
export const getCableById = async (req, res) => {
  try {
    const cable = await Cable.findById(req.params.id);
    if (!cable) {
      return res
        .status(404)
        .json({ status: "error", message: "Cable not found" });
    }
    res.json({
      status: "success",
      data: { cable },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Update Cable
export const updateCable = async (req, res) => {
  try {
    const cable = await Cable.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!cable) {
      return res
        .status(404)
        .json({ status: "error", message: "Cable not found" });
    }
    res.json({
      status: "success",
      data: { cable },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Delete Cable
export const deleteCable = async (req, res) => {
  try {
    const cable = await Cable.findByIdAndDelete(req.params.id);
    if (!cable) {
      return res
        .status(404)
        .json({ status: "error", message: "Cable not found" });
    }
    res.json({
      status: "success",
      message: "Cable deleted successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get all Products
export const getProducts = async (req, res) => {
  try {
    const { active } = req.query;
    const query = active !== undefined ? { active: active === "true" } : {};
    const products = await Product.find(query).sort({ name: 1 });
    res.json({
      status: "success",
      data: { products },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get single Product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ status: "error", message: "Product not found" });
    }
    res.json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Update Product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res
        .status(404)
        .json({ status: "error", message: "Product not found" });
    }
    res.json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ status: "error", message: "Product not found" });
    }
    res.json({
      status: "success",
      message: "Product deleted successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};

// =====================
// Get Comb by Slug
// =====================
export const getCombBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const comb = await Comb.findOne({ slug });
    if (!comb) {
      return res
        .status(404)
        .json({ status: "error", message: "Comb not found" });
    }
    res.json({
      status: "success",
      data: { comb },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// =====================
// Get Connector by Slug
// =====================
export const getConnectorBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const connector = await Connector.findOne({ slug });
    if (!connector) {
      return res
        .status(404)
        .json({ status: "error", message: "Connector not found" });
    }
    res.json({
      status: "success",
      data: { connector },
    });
  } catch (error) {
    handleError(res, error);
  }
};

// =====================
// Get Cable by Slug
// =====================
export const getCableBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const cable = await Cable.findOne({ slug }); // <-- FIXED

    if (!cable) {
      return res
        .status(404)
        .json({ status: "error", message: "Cable not found" });
    }

    res.json({ status: "success", data: { cable } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Server error" });
  }
};

// =====================
// Generic Product by Slug
// =====================
export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await Product.findOne({ slug });
    if (!product) {
      return res
        .status(404)
        .json({ status: "error", message: "Product not found" });
    }
    res.json({
      status: "success",
      data: { product },
    });
  } catch (error) {
    handleError(res, error);
  }
};

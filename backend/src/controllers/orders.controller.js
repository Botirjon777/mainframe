import { Order } from "../models/Order.js";

// Create a new order
export async function createOrder(req, res, next) {
  try {
    const orderData = {
      ...req.body,
      userId: req.user.id,
    };
    
    const order = await Order.create(orderData);
    const populatedOrder = await Order.findById(order._id).populate('userId', 'name email');
    
    res.status(201).json({
      success: true,
      data: populatedOrder,
    });
  } catch (err) {
    next(err);
  }
}

// Get user's orders
export async function myOrders(req, res, next) {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: orders,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all orders
export async function listOrders(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    
    const query = status ? { status } : {};
    const skip = (page - 1) * limit;
    
    const orders = await Order.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Order.countDocuments(query);
    
    res.json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get single order
export async function getOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id).populate('userId', 'name email');
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json({
      success: true,
      data: order,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update order status
export async function updateOrderStatus(req, res, next) {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('userId', 'name email');
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json({
      success: true,
      data: order,
    });
  } catch (err) {
    next(err);
  }
}
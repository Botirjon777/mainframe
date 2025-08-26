// controllers/couponController.js
import Coupon from "../models/Coupon.js";

/**
 * Create new coupon
 */
export const createCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json(coupon);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * Apply a coupon
 */
export const applyCoupon = async (req, res) => {
  try {
    const { code, cartTotal } = req.body;
    const email = req.user.email; // ✅ pull from authenticated user

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      isActive: true,
    });

    if (!coupon)
      return res.status(404).json({ error: "Coupon not found or inactive" });

    // Check validity dates
    const now = new Date();
    if (now < coupon.validFrom || now > coupon.validUntil) {
      return res.status(400).json({ error: "Coupon not valid at this time" });
    }

    // Check usage limits
    if (coupon.usedCount >= coupon.maxUsage) {
      return res.status(400).json({ error: "Coupon has reached max usage" });
    }

    // Check user-specific usage
    const userUsage = coupon.usedBy.find((u) => u.email === email);
    if (userUsage && userUsage.count >= coupon.perUserLimit) {
      return res
        .status(400)
        .json({ error: "You have already used this coupon max times" });
    }

    // Check minimum order amount
    if (cartTotal < coupon.minPrice) {
      return res
        .status(400)
        .json({ error: `Minimum order of $${coupon.minPrice} required` });
    }

    // Calculate discount
    let discount =
      coupon.discountType === "percent"
        ? (cartTotal * coupon.discountValue) / 100
        : coupon.discountValue;

    discount = Math.min(discount, cartTotal); // prevent discount > total

    // Update usage
    coupon.usedCount += 1;
    if (userUsage) {
      userUsage.count += 1;
    } else {
      coupon.usedBy.push({ email, count: 1 });
    }

    await coupon.save();

    res.json({
      success: true,
      discount,
      finalPrice: cartTotal - discount,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      message: "Coupon applied successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all coupons (admin only)
 */
export const getCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find();
    res.json({
      success: true,
      data: coupons,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus, Minus, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export default function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, total, itemCount, removeItem, updateQuantity, clearCart } =
    useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    discountType: string;
    discountValue: number;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState<CheckoutForm>({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "USA",
    },
  });

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(id);
    } else {
      updateQuantity(id, newQuantity);
    }
    // Reset coupon when cart changes
    setAppliedCoupon(null);
  };

  const handleApplyCoupon = async () => {
    if (!user) {
      toast.error("Please login to apply coupon");
      return;
    }

    if (!couponCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    setCouponLoading(true);
    try {
      const response = await apiClient.applyCoupon(couponCode.trim(), total);

      setAppliedCoupon({
        code: couponCode.trim(),
        discount: response.discount,
        discountType: response.discountType,
        discountValue: response.discountValue,
      });

      toast.success(response.message);
      setCouponCode("");
    } catch (error: any) {
      toast.error(error.message || "Failed to apply coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    toast.success("Coupon removed");
  };

  const finalTotal = appliedCoupon ? total - appliedCoupon.discount : total;

  const handleCheckout = async () => {
    if (!user) {
      toast.error("Please login to place an order");
      navigate("/auth");
      return;
    }

    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    // Validate form
    const { name, email, phone, address } = checkoutForm;
    if (
      !name ||
      !email ||
      !phone ||
      !address.street ||
      !address.city ||
      !address.state ||
      !address.zipCode
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      // Create orders for each cart item
      for (const item of items) {
        const orderData = {
          cableType: item.config.cableType,
          cableLength: item.config.cableLength,
          cableModel: item.config.selectedCableOption,
          wireCount: item.config.wireCount,
          wireColors: item.config.cableColors.map((color, index) => ({
            wireIndex: index,
            colorId: `color-${index}`,
            colorName: `Wire ${index + 1}`,
            colorHex: color,
          })),
          combType: item.config.combType,
          combQuantity: item.config.combQuantity,
          combColorId: "comb-color",
          combColorName: "Comb Color",
          connectorType: item.config.selectedCableOption,
          connectorColorId: "connector-color",
          connectorColorName: "Connector Color",
          totalPrice: appliedCoupon
            ? item.price * item.quantity -
              (appliedCoupon.discount * (item.price * item.quantity)) / total
            : item.price * item.quantity,
          customerInfo: {
            name: checkoutForm.name,
            email: checkoutForm.email,
            phone: checkoutForm.phone,
            address: checkoutForm.address,
          },
          couponInfo: appliedCoupon
            ? {
                code: appliedCoupon.code,
                discountType: appliedCoupon.discountType,
                discountValue: appliedCoupon.discountValue,
                discountAmount:
                  (appliedCoupon.discount * (item.price * item.quantity)) /
                  total,
              }
            : undefined,
        };

        await apiClient.createOrder(orderData);
      }

      toast.success("Orders placed successfully!");
      clearCart();
      navigate("/orders");
    } catch (error) {
      console.error("Checkout failed:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
            <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">
              Add some custom cables to get started
            </p>
            <Button onClick={() => navigate("/configurator")}>
              Start Configuring
            </Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Shopping Cart ({itemCount} items)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold">
                          Custom Cable Configuration
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.config.selectedCableOption} -{" "}
                          {item.config.cableLength}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Wire Count
                        </Label>
                        <p className="text-sm">{item.config.wireCount} wires</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Comb Type
                        </Label>
                        <p className="text-sm capitalize">
                          {item.config.combType}
                        </p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <Label className="text-xs text-muted-foreground">
                        Wire Colors
                      </Label>
                      <div className="flex gap-1 mt-1">
                        {item.config.cableColors
                          .slice(0, item.config.wireCount)
                          .map((color, index) => (
                            <div
                              key={index}
                              className="w-4 h-4 rounded-full border border-border"
                              style={{ backgroundColor: color.hex }}
                              title={`Wire ${index + 1}`}
                            />
                          ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Checkout */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="coupon">Have a coupon?</Label>
                    <div className="flex gap-2">
                      <Input
                        id="coupon"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon code"
                        disabled={!!appliedCoupon}
                      />
                      <Button
                        variant="outline"
                        onClick={handleApplyCoupon}
                        disabled={couponLoading || !!appliedCoupon}
                        className="min-w-[80px]"
                      >
                        {couponLoading ? "..." : "Apply"}
                      </Button>
                    </div>
                    {appliedCoupon && (
                      <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-md">
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-700">
                            {appliedCoupon.code} applied
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleRemoveCoupon}
                          className="text-green-700 hover:text-green-800 h-auto p-1"
                        >
                          Remove
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount ({appliedCoupon.code})</span>
                        <span>-${appliedCoupon.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {!showCheckout ? (
                  <Button
                    className="w-full"
                    onClick={() => setShowCheckout(true)}
                    disabled={!user}
                  >
                    {user ? "Proceed to Checkout" : "Login to Checkout"}
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={checkoutForm.name}
                        onChange={(e) =>
                          setCheckoutForm((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={checkoutForm.email}
                        onChange={(e) =>
                          setCheckoutForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={checkoutForm.phone}
                        onChange={(e) =>
                          setCheckoutForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="street">Street Address *</Label>
                      <Input
                        id="street"
                        value={checkoutForm.address.street}
                        onChange={(e) =>
                          setCheckoutForm((prev) => ({
                            ...prev,
                            address: {
                              ...prev.address,
                              street: e.target.value,
                            },
                          }))
                        }
                        placeholder="Enter street address"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={checkoutForm.address.city}
                          onChange={(e) =>
                            setCheckoutForm((prev) => ({
                              ...prev,
                              address: {
                                ...prev.address,
                                city: e.target.value,
                              },
                            }))
                          }
                          placeholder="City"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          value={checkoutForm.address.state}
                          onChange={(e) =>
                            setCheckoutForm((prev) => ({
                              ...prev,
                              address: {
                                ...prev.address,
                                state: e.target.value,
                              },
                            }))
                          }
                          placeholder="State"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="zipCode">ZIP Code *</Label>
                        <Input
                          id="zipCode"
                          value={checkoutForm.address.zipCode}
                          onChange={(e) =>
                            setCheckoutForm((prev) => ({
                              ...prev,
                              address: {
                                ...prev.address,
                                zipCode: e.target.value,
                              },
                            }))
                          }
                          placeholder="ZIP"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Input
                          id="country"
                          value={checkoutForm.address.country}
                          onChange={(e) =>
                            setCheckoutForm((prev) => ({
                              ...prev,
                              address: {
                                ...prev.address,
                                country: e.target.value,
                              },
                            }))
                          }
                          placeholder="Country"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button
                        className="w-full"
                        onClick={handleCheckout}
                        disabled={loading}
                      >
                        {loading ? "Processing..." : "Place Order"}
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => setShowCheckout(false)}
                      >
                        Back to Cart
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

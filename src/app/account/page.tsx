"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  MapPin,
  Package,
  LogOut,
  Edit,
  Plus,
  ArrowLeft,
  Mail,
  Phone,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

interface Order {
  _id: string;
  cableType: string;
  cableLength: string;
  cableModel: string;
  totalPrice: number;
  status: string;
  createdAt: string;
}

export default function Account() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingAddress, setEditingAddress] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [addressData, setAddressData] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });

  // Mock addresses data - in real app this would come from API
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "1",
      name: "Home",
      street: "123 Main St",
      city: "Anytown",
      state: "OH",
      zipCode: "12345",
      country: "United States",
      isDefault: true,
    },
  ]);

  const { data: userData, isLoading: userLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: () => apiClient.me(),
    enabled: !!user,
  });

  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ["user-orders"],
    queryFn: () => apiClient.getMyOrders(),
    select: (response) => response.data,
    enabled: !!user,
  });

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
  }, [user, router]);

  useEffect(() => {
    if (userData) {
      setProfileData({
        name: userData.name || "",
        email: userData.email || "",
        phone: userData.phone || "",
      });
    }
  }, [userData]);

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Logged out",
        description: "You have been logged out successfully.",
      });
      router.push("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleProfileSave = () => {
    // In real app, this would call API to update profile
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully.",
    });
    setEditingProfile(false);
  };

  const handleAddressSave = () => {
    if (newAddress) {
      const newAddr: Address = {
        id: Date.now().toString(),
        ...addressData,
        isDefault: addresses.length === 0,
      };
      setAddresses([...addresses, newAddr]);
      setNewAddress(false);
    } else if (editingAddress) {
      setAddresses(
        addresses.map((addr) =>
          addr.id === editingAddress ? { ...addr, ...addressData } : addr
        )
      );
      setEditingAddress(null);
    }

    setAddressData({
      name: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "United States",
    });

    toast({
      title: "Address saved",
      description: "Your address has been saved successfully.",
    });
  };

  const startEditAddress = (address: Address) => {
    setAddressData({
      name: address.name,
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
    });
    setEditingAddress(address.id);
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-blue-100 text-blue-800",
    processing: "bg-purple-100 text-purple-800",
    shipped: "bg-green-100 text-green-800",
    delivered: "bg-emerald-100 text-emerald-800",
    canceled: "bg-red-100 text-red-800",
  };

  if (userLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading your account...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/")}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Account</h1>
            <p className="text-muted-foreground">
              Manage your account settings and view your orders
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="text-red-600 hover:text-red-700 bg-transparent"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="addresses" className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Addresses
          </TabsTrigger>
          <TabsTrigger value="orders" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Orders
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Profile Information</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditingProfile(!editingProfile)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  {editingProfile ? "Cancel" : "Edit"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) =>
                      setProfileData({ ...profileData, name: e.target.value })
                    }
                    disabled={!editingProfile}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          email: e.target.value,
                        })
                      }
                      disabled={!editingProfile}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          phone: e.target.value,
                        })
                      }
                      disabled={!editingProfile}
                      className="pl-10"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {editingProfile && (
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleProfileSave}>Save Changes</Button>
                  <Button
                    variant="outline"
                    onClick={() => setEditingProfile(false)}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="addresses">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Shipping Addresses</h2>
              <Button onClick={() => setNewAddress(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Address
              </Button>
            </div>

            {(newAddress || editingAddress) && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {newAddress ? "Add New Address" : "Edit Address"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="addressName">Address Name</Label>
                      <Input
                        id="addressName"
                        value={addressData.name}
                        onChange={(e) =>
                          setAddressData({
                            ...addressData,
                            name: e.target.value,
                          })
                        }
                        placeholder="Home, Work, etc."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="street">Street Address</Label>
                      <Input
                        id="street"
                        value={addressData.street}
                        onChange={(e) =>
                          setAddressData({
                            ...addressData,
                            street: e.target.value,
                          })
                        }
                        placeholder="123 Main St"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={addressData.city}
                        onChange={(e) =>
                          setAddressData({
                            ...addressData,
                            city: e.target.value,
                          })
                        }
                        placeholder="Anytown"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={addressData.state}
                        onChange={(e) =>
                          setAddressData({
                            ...addressData,
                            state: e.target.value,
                          })
                        }
                        placeholder="OH"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input
                        id="zipCode"
                        value={addressData.zipCode}
                        onChange={(e) =>
                          setAddressData({
                            ...addressData,
                            zipCode: e.target.value,
                          })
                        }
                        placeholder="12345"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={addressData.country}
                        onChange={(e) =>
                          setAddressData({
                            ...addressData,
                            country: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddressSave}>Save Address</Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setNewAddress(false);
                        setEditingAddress(null);
                        setAddressData({
                          name: "",
                          street: "",
                          city: "",
                          state: "",
                          zipCode: "",
                          country: "United States",
                        });
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid gap-4">
              {addresses.map((address) => (
                <Card key={address.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{address.name}</h3>
                          {address.isDefault && (
                            <Badge variant="secondary">Default</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {address.street}
                          <br />
                          {address.city}, {address.state} {address.zipCode}
                          <br />
                          {address.country}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => startEditAddress(address)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="orders">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Order History</h2>

            {ordersLoading ? (
              <div className="text-center py-8">Loading your orders...</div>
            ) : orders.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Start configuring your custom cables
                  </p>
                  <Button onClick={() => router.push("/configurator")}>
                    Start Configuring
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.slice(0, 5).map((order: Order) => (
                  <Card key={order._id}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold">
                            Order #{order._id.slice(-8).toUpperCase()}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(order.createdAt), "MMM dd, yyyy")}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={`${
                              statusColors[
                                order.status as keyof typeof statusColors
                              ]
                            } border-0 mb-2`}
                          >
                            {order.status.charAt(0).toUpperCase() +
                              order.status.slice(1)}
                          </Badge>
                          <p className="font-semibold">
                            ${order.totalPrice.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <Separator className="mb-4" />
                      <div className="text-sm">
                        <p>
                          <span className="text-muted-foreground">Cable:</span>{" "}
                          {order.cableModel}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Length:</span>{" "}
                          {order.cableLength}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {orders.length > 5 && (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      onClick={() => router.push("/orders")}
                    >
                      View All Orders
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

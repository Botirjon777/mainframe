"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Eye } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    type: string;
    modelName: string;
    slug: string;
    inStock: number;
    active: boolean;
  };
  category: "cables" | "combs" | "connectors";
}

export const ProductCard = ({ product, category }: ProductCardProps) => {
  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    // Create a minimal config for individual products
    const productConfig = {
      selectedCableOption: product.modelName,
      cableType: "extension" as const,
      cableProduct: product.name,
      powerSupplyBrand: "generic",
      powerSupplySeries: "standard",
      cableLength: "36in",
      wireCount: 4,
      cableColors: ["#00ff00", "#ff0000", "#0000ff", "#ffff00"],
      combType: "stealth" as const,
      combQuantity: 1,
      combColor: "#000000",
      connectorOrientation: "inside" as const,
      connectorColor: "#000000",
      motherboardMake: "generic",
      motherboardModel: "standard",
      productType: category,
      productId: product._id,
      productName: product.name,
    };

    addItem(productConfig, product.price);
    toast.success(`${product.name} added to cart`);
  };

  const handleViewDetails = () => {
    navigate(`/products/${category}/${product.slug}`);
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{product.name}</CardTitle>
          <Badge variant={product.active ? "default" : "secondary"}>
            {product.active ? "Active" : "Inactive"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            ${(product.price || 0).toFixed(2)}
          </span>
          <Badge variant={product.inStock > 0 ? "default" : "destructive"}>
            {product.inStock > 0
              ? `${product.inStock} in stock`
              : "Out of stock"}
          </Badge>
        </div>

        <div className="text-sm text-muted-foreground">
          Type: {product.type}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleViewDetails}
            className="flex-1 bg-transparent"
          >
            <Eye className="w-4 h-4 mr-2" />
            View
          </Button>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.active || product.inStock === 0}
            className="flex-1"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

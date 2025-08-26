import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import type { Prebuilt } from "@/types/product";

interface PrebuiltCardProps {
  item: Prebuilt;
  onEdit: (item: Prebuilt) => void;
}

export default function PrebuiltCard({ item, onEdit }: PrebuiltCardProps) {
  return (
    <Card className="shadow-sm border rounded-lg overflow-hidden">
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>{item.name}</CardTitle>
        <Button variant="ghost" size="icon" onClick={() => onEdit(item)}>
          <Edit className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <p className="text-sm text-gray-600">
          Cable: {item.cable?.name || "N/A"}
        </p>
        <p className="text-sm text-gray-600">
          Comb: {item.comb?.name || "N/A"}
        </p>
        <p className="text-sm text-gray-600">
          Connector: {item.connector?.name || "N/A"}
        </p>
        <p className="text-sm text-gray-600">Price: ${item.price.toFixed(2)}</p>
        <p className="text-sm text-gray-600">Stock: {item.inStock}</p>
        <p
          className={`text-sm ${
            item.active ? "text-green-600" : "text-red-600"
          }`}
        >
          {item.active ? "Active" : "Inactive"}
        </p>
        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-32 object-cover rounded mt-2"
          />
        )}
      </CardContent>
    </Card>
  );
}

import { Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Connector } from "@/types/product";

interface ConnectorsCardProps {
  item: Connector;
  onEdit: (item: Connector) => void;
}

export default function ConnectorsCard({ item, onEdit }: ConnectorsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img
        src={item.image || "/placeholder.svg"}
        alt={item.name}
        className="w-full h-32 object-cover rounded mb-3"
      />
      <h2 className="text-lg font-semibold">{item.name}</h2>
      <p className="text-sm text-gray-600">Price: ${item.price}</p>
      <p className="text-sm text-gray-600">Type: {item.type}</p>
      <p className="text-sm text-gray-600">Color: {item.color}</p>
      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
      <Button
        className="mt-3"
        variant="outline"
        size="sm"
        onClick={() => onEdit(item)}
      >
        <Edit className="w-4 h-4 mr-2" /> Edit
      </Button>
    </div>
  );
}

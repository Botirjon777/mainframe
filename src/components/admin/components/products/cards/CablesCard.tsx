import { Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Cable } from "@/types/product";

interface CablesCardProps {
  item: Cable;
  onEdit: (item: Cable) => void;
}

export default function CablesCard({ item, onEdit }: CablesCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img
        src={item.image || "/placeholder.svg"}
        alt={item.name}
        className="w-full h-32 object-cover rounded mb-3"
      />

      <h2 className="text-lg font-semibold">{item.name}</h2>

      <div className="mt-2">
        <p className="text-sm font-medium">Available Options:</p>

        {item.type === "fullLength" ? (
          // 🔹 Show all available length/price options
          item.options?.map((opt) => (
            <p key={opt.length} className="text-sm text-gray-600">
              {opt.length} in — ${opt.price}
            </p>
          ))
        ) : (
          // 🔹 For extension type → only show single length + price
          <p className="text-sm text-gray-600">
            {item.extensionLength} in — ${item.price}
          </p>
        )}
      </div>

      <p className="text-sm text-gray-600">Wire Count: {item.wireCounts}</p>
      <p className="text-sm text-gray-600">Slug: {item.slug}</p>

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

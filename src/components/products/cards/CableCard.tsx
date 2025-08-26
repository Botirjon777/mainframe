// src/components/products/CableCard.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Cable } from "@/types/product";

interface CablesCardProps {
  item: Cable;
}

export default function CableCard({ item }: CablesCardProps) {
  const navigate = useNavigate();

  // Default to first option for full-length
  const [selectedOption, setSelectedOption] = useState(
    item.type === "fullLength"
      ? item.options[0] ?? { length: 0, price: 0 }
      : { length: item.extensionLength ?? 0, price: item.price ?? 0 }
  );

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      {/* Image clickable */}
      <img
        src="/placeholder.svg"
        alt={item.name}
        className="w-full h-32 object-cover rounded mb-3 cursor-pointer"
        onClick={() => navigate(`/products/cables/${item.slug}`)}
      />

      {/* Title clickable */}
      <h2
        className="text-lg font-semibold cursor-pointer"
        onClick={() => navigate(`/products/cables/${item.slug}`)}
      >
        {item.name}
      </h2>

      {/* If Extension → show fixed price */}
      {item.type === "extension" && (
        <div className="mt-2">
          <p className="text-sm text-gray-600">
            Length: {item.extensionLength} in
          </p>
          <p className="text-sm text-gray-600">Price: ${item.price}</p>
        </div>
      )}

      {/* If Full Length → show dropdown */}
      {item.type === "fullLength" && (
        <div className="mt-2">
          <label className="text-sm font-medium">Select Length:</label>
          <select
            className="w-full border rounded px-2 py-1 mt-1"
            value={selectedOption.length}
            onChange={(e) => {
              const newOpt = item.options.find(
                (opt) => String(opt.length) === e.target.value
              );
              if (newOpt) setSelectedOption(newOpt);
            }}
          >
            {item.options.map((opt) => (
              <option key={opt.length} value={opt.length}>
                {opt.length} in
              </option>
            ))}
          </select>

          <p className="mt-2 text-sm text-gray-600">
            Price: ${selectedOption.price}
          </p>
        </div>
      )}

      {/* Extra info */}
      <p className="text-sm text-gray-600 mt-2">
        Wire Count: {item.wireCounts}
      </p>
      <p className="text-sm text-gray-600">Slug: {item.slug}</p>
    </div>
  );
}

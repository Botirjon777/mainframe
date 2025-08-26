// src/components/ConnectorCard.tsx
import { Connector } from "@/types/product";
import { useNavigate } from "react-router-dom";

interface ConnectorCardProps {
  item: Connector;
}

export default function ConnectorCard({ item }: ConnectorCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/products/connectors/${item.slug}`)}
      className="cursor-pointer border rounded p-4 hover:shadow-lg transition"
    >
      <img
        src={item.image || "/placeholder.png"}
        alt={item.name}
        className="mx-auto w-48 h-48 object-cover"
      />
      <h2 className="mt-2 font-semibold text-center">{item.name}</h2>
      <p className="text-center text-gray-500">Type: {item.type}</p>
      <p className="text-center text-gray-600">${item.price}</p>
    </div>
  );
}

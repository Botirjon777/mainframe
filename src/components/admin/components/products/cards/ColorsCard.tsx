import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import type { Color } from "@/types/product";

interface ColorsCardProps {
  item: Color;
  onEdit: (item: Color) => void;
}

export default function ColorsCard({ item, onEdit }: ColorsCardProps) {
  return (
    <Card className="shadow-sm border rounded-lg overflow-hidden">
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>{item.name}</CardTitle>
        <Button variant="ghost" size="icon" onClick={() => onEdit(item)}>
          <Edit className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded"
            style={{ backgroundColor: item.hex }}
          />
          <span>{item.hex}</span>
        </div>
        <p className="text-sm text-gray-500">Category: {item.category}</p>
        {item.pattern && <p className="text-sm">Pattern: {item.pattern}</p>}
        <p
          className={`text-sm ${
            item.active ? "text-green-600" : "text-red-600"
          }`}
        >
          {item.active ? "Active" : "Inactive"}
        </p>
      </CardContent>
    </Card>
  );
}

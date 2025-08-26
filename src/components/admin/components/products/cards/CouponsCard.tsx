import { Coupon } from "@/types/product";
import { Button } from "@/components/ui/button";

export function CouponsCard({
  item,
  onEdit,
}: {
  item: Coupon;
  onEdit: (item: Coupon) => void;
}) {
  const startDate = item.validFrom ? new Date(item.validFrom) : null;
  const endDate = item.validUntil ? new Date(item.validUntil) : null;
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <h2 className="text-lg font-semibold">{item.code}</h2>
      <h3 className="text-lg font-semibold">{item.description}</h3>
      <p>
        Discount Amount:{" "}
        {item.discountType == "percent"
          ? `${item.discountValue}% off`
          : `$${item.discountAmount} off`}
      </p>
      <p>Min order: ${item.minPrice}</p>
      <p>
        Uses: {item.usedCount}/{item.maxUses}
      </p>
      <p>
        Start Date: {startDate ? startDate.toLocaleDateString("en-US") : "—"}
      </p>
      <p>End Date: {endDate ? endDate.toLocaleDateString("en-US") : "—"}</p>
      <p>
        Active:{" "}
        <span className={item.isActive ? "text-green-600" : "text-red-600"}>
          {item.isActive ? "Yes" : "No"}
        </span>
      </p>
      <Button onClick={() => onEdit(item)} size="sm" className="mt-2">
        Edit
      </Button>
    </div>
  );
}

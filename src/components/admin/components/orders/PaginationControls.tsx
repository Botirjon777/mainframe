import { Button } from "@/components/ui/button";

interface PaginationControlsProps {
  page: number;
  pagination: { page: number; pages: number; total: number };
  setPage: (page: number) => void;
}

export function PaginationControls({
  page,
  pagination,
  setPage,
}: PaginationControlsProps) {
  return (
    <div className="flex justify-center items-center gap-2 mt-6">
      <Button
        variant="outline"
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        size="sm"
      >
        Previous
      </Button>
      <span className="text-sm text-muted-foreground">
        Page {page} of {pagination.pages} ({pagination.total} total orders)
      </span>
      <Button
        variant="outline"
        onClick={() => setPage(page + 1)}
        disabled={page === pagination.pages}
        size="sm"
      >
        Next
      </Button>
    </div>
  );
}

import { Button } from "@/components/ui/button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  // Up to five page numbers, centred on the current page where possible.
  const count = Math.min(5, totalPages);
  const first = Math.max(1, Math.min(currentPage - 2, totalPages - count + 1));

  return (
    <nav aria-label="Pages" className="mt-14 flex items-center justify-center gap-2">
      <Button variant="outline" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        Previous
      </Button>
      {Array.from({ length: count }, (_, i) => first + i).map((n) => (
        <Button
          key={n}
          size="icon"
          variant={n === currentPage ? "default" : "ghost"}
          aria-current={n === currentPage ? "page" : undefined}
          aria-label={`Page ${n}`}
          onClick={() => onPageChange(n)}
        >
          {n}
        </Button>
      ))}
      <Button variant="outline" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        Next
      </Button>
    </nav>
  );
};

export default Pagination;

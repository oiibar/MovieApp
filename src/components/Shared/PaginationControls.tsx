import Button from "@/components/UI/Button";

interface Props {
    page: number;
    totalPages: number;
    onPageChange: (newPage: number) => void;
}

function PaginationControls({ page, totalPages, onPageChange }: Props) {
    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center gap-4 mt-4">
            <Button
                text="Previous"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                aria-label="Go to previous page"
            />
            <span className="text-sm">
                Page {page} of {totalPages}
            </span>
            <Button
                text="Next"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
                aria-label="Go to next page"
            />
        </div>
    );
}

export default PaginationControls;

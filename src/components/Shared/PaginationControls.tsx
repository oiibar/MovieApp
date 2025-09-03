import Button from "@/components/UI/Button";

const PaginationControls = ({
    page,
    onPageChange,
}: {
    page: number;
    onPageChange: (newPage: number) => void;
}) => (
    <div className="flex gap-2 mt-4">
        <Button
            text="Previous"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Go to previous page"
        />
        <Button
            text="Next"
            onClick={() => onPageChange(page + 1)}
            aria-label="Go to next page"
        />
    </div>
);

export default PaginationControls;
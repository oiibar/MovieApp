import Button from "@/components/UI/Button";
interface Props {
    page: number;
    onPageChange: (newPage: number) => void;
}

function PaginationControls({page, onPageChange}: Props) {
    console.log(page)
    return (
        <div className="flex gap-2 mt-4">
            <Button
                text="Previous"
                onClick={() => {
                    if(!(page <= 0)) {
                        onPageChange(page - 1)
                    }
                    console.log(page)
                }}
                disabled={page === 1}
                aria-label="Go to previous page"
            />
            <Button
                text="Next"
                onClick={() => {
                    onPageChange(page + 1)
                    console.log(page)
                }}
                aria-label="Go to next page"
            />
        </div>
    )
};

export default PaginationControls;
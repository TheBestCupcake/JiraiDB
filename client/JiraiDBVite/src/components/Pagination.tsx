import { useSearchParams } from "react-router-dom";

function Pagination({pages}: {pages: number}) {

    const [searchParams, setSearchParams] = useSearchParams();
    const handlePageChange = (newPage: number) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', newPage.toString());
            return next;
        });
    }

    const handlePageLimit = (newLimit: number) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('limit', newLimit.toString());
            next.set('page', '1'); // Reset to first page when limit changes
            return next;
        });
    }

    return (
        <div>
            {Array.from({length: pages}, (_, i) => (
                <button key={i} onClick={() => handlePageChange(i + 1)}>{i + 1}</button>
            ))}
            <br/>
            <button onClick={() => handlePageLimit(5)}>5</button>
            <button onClick={() => handlePageLimit(10)}>10</button>
            <button onClick={() => handlePageLimit(20)}>20</button>
        </div>
    );
}

export default Pagination;
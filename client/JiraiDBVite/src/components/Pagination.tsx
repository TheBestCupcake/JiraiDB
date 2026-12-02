import { useSearchParams } from "react-router-dom";

function Pagination(){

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
            return next;
        });
    }

    return (
        <div>
            <button onClick={() => handlePageChange(1)}>1</button>
            <button onClick={() => handlePageChange(2)}>2</button>
            <button onClick={() => handlePageChange(3)}>3</button>
            <br/>
            <button onClick={() => handlePageLimit(5)}>5</button>
            <button onClick={() => handlePageLimit(10)}>10</button>
            <button onClick={() => handlePageLimit(20)}>20</button>
        </div>
    );
}

export default Pagination;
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

    return (
        <div>
            <button onClick={() => handlePageChange(1)}>1</button>
            <button onClick={() => handlePageChange(2)}>2</button>
            <button onClick={() => handlePageChange(3)}>3</button>
        </div>
    );
}

export default Pagination;
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function ItemFilters() {

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (searchTerm.trim()) {
        next.set('q', searchTerm.trim());
      } else {
        next.delete('q');
      }
      return next;
    });
  };

  const handleFilterClick = (categoryValue: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if(categoryValue === 'all') {
        next.delete('category');
      } else {
        next.set('category', categoryValue);
      }
      return next;
    });
  };

  return (
    <div>
        <button onClick={() => handleFilterClick("all")}>All Items</button>
        <button onClick={() => handleFilterClick("category1")}>Category 1</button>
        <button onClick={() => handleFilterClick("category2")}>Category 2</button>
        <button onClick={() => handleFilterClick("category3")}>Category 3</button>

        <br />

        <form onSubmit={handleSearchSubmit}>
          <input
            type="search"
            placeholder="Search"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
            className="searchbar"
          />
          <button type="submit">Search</button>
        </form>
      </div>
  );
}

export default ItemFilters;
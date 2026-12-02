import { useEffect, useState, type FormEvent } from "react";
import { fetchAllItems, fetchItemsByCategory } from "../utils/itemServices";
import ItemGrid from "../components/ItemGrid";
import { Form, Link, useParams, useSearchParams } from "react-router-dom";

interface databaseItem {
  imgKey: string;
  id: string;
  Description: string;
  category: string;
  imgURL: string;
}

function AllItems() {

  const [itemList, setItemList] = useState<databaseItem[]>([]);

  useEffect(() => {
    const getItems = async () => {
      const items = await fetchItemsByCategory("all");
      setItemList(items);
    };

    getItems();
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchParams((prev) => {
      if (searchTerm.trim()) {
        prev.set('q', searchTerm.trim());
      } else {
        prev.delete('q');
      }
      return prev;
    });
  };

  const handleFilterClick = (categoryValue: string) => {
    setSearchParams((prev) => {
      prev.set('category', categoryValue);
      return prev;
    });
  };

  return (
    <div className="allItemsLayout">
      <div>
        <button onClick={() => handleFilterClick("all")}>All Items</button>
        <button onClick={() => handleFilterClick("category1")}>Category 1</button>
        <button onClick={() => handleFilterClick("category2")}>Category 2</button>
        <button onClick={() => handleFilterClick("category3")}>Category 3</button>

        <br />

        <form onSubmit={handleSearchSubmit}>
          <input type="search" placeholder="Search" onChange={(e) => setSearchTerm(e.target.value)} className="searchbar" />
          <button type="submit">Search</button>
        </form>
      </div>

      <ItemGrid itemList={itemList} />

      <div>
        <div>
          <p>
            You searched for <i>{searchParams.get("category")}</i>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AllItems;

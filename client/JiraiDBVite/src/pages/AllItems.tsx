import { useEffect, useState} from "react";
import {fetchItems} from "../utils/itemServices";
import ItemGrid from "../components/ItemGrid";
import {useSearchParams } from "react-router-dom";
import ItemFilters from "../components/ItemFilters";

interface databaseItem {
  imgKey: string;
  id: string;
  Description: string;
  category: string;
  imgURL: string;
}

function AllItems() {

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
      if(categoryValue === 'all') {
        prev.delete('category');
      } else {
        prev.set('category', categoryValue);
      }
      return prev;
    });
  };

  const [itemList, setItemList] = useState<databaseItem[]>([]);

  useEffect(() => {
    const getItems = async () => {
      const params = new URLSearchParams();
      if (searchParams.get("q")) {
        params.append("q", searchParams.get("q")!);
      }
      if (searchParams.get("category")) {
        params.append("category", searchParams.get("category")!);
      }
      const items = await fetchItems(params.toString());
      setItemList(items);
    };

    getItems();
  }, [searchParams]);

  return (
    <div className="allItemsLayout">
      <ItemFilters />

      <ItemGrid itemList={itemList} />

      <div>

      </div>
    </div>
  );
}

export default AllItems;

import { useEffect, useState} from "react";
import {fetchItems} from "../utils/itemServices";
import ItemGrid from "../components/ItemGrid";
import {useSearchParams } from "react-router-dom";
import ItemFilters from "../components/ItemFilters";
import Pagination from "../components/Pagination";

interface databaseItem {
  imgKey: string;
  id: string;
  Description: string;
  category: string;
  imgURL: string;
}

function AllItems() {

  const [searchParams] = useSearchParams();

  const [itemList, setItemList] = useState<databaseItem[]>([]);
  const [pages, setPages] = useState(0);

  useEffect(() => {
    const getItems = async () => {
      const params = new URLSearchParams();
      if (searchParams.get("q")) {
        params.append("q", searchParams.get("q")!);
      }
      if (searchParams.get("category")) {
        params.append("category", searchParams.get("category")!);
      }
      if (searchParams.get("page")) {
        params.append("page", searchParams.get("page")!);
      }
      if (searchParams.get("limit")) {
        params.append("limit", searchParams.get("limit")!);
      }
      const items = await fetchItems(params.toString());
      setItemList(items.itemList);
      setPages(items.pages);
    };

    getItems();
  }, [searchParams]);

  return (
    <div className="allItemsLayout">
      <ItemFilters />

      <ItemGrid itemList={itemList} />

      <div>
        <Pagination pages={pages} />
      </div>
    </div>
  );
}

export default AllItems;

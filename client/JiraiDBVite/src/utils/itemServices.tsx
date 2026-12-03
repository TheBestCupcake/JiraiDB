const apiURL = "http://localhost:3000";

export const fetchItems = async (query: string) => {
  const response = await fetch(`${apiURL}/Clothes?${query}`);

  const items = await response.json();
  return items;
}


export const fetchItemByID = async (id: string) => {
  const response = await fetch(`${apiURL}/Clothes/${id}`);

  const item = await response.json();
  return item[0];
};

export const fetchAllItems = async () => {
  const response = await fetch(`${apiURL}/Clothes?category=all`);

  const items = await response.json();
  return items;
};

export const fetchItemsByCategory = async (category: string) => {
  const response = await fetch(`${apiURL}/Clothes?category=${category}`);

  const items = await response.json();
  return items;
};

export const fetchItemsBySearch = async (searchQuery: string) => {
  console.log(searchQuery);
  const response = await fetch(`${apiURL}/Clothes?search=${searchQuery}`);

  const items = await response.json();
  console.log(items);
  return items;
};

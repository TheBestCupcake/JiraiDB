const apiURL = "http://localhost:3000";

export const fetchItems = async (query: string) => {
  const response = await fetch(`${apiURL}/Clothes?${query}`);

  const items = await response.json();
  return items;
}

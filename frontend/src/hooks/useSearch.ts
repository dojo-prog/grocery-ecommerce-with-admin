import { useState, type ChangeEvent } from "react";

const useSearch = (items: any[], field: string) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const queriedItems = items.filter((i) => {
    const raw = i[field] ?? "";
    const value = raw.toString().toLowerCase();
    return value.includes(searchQuery.toLowerCase());
  });

  return {
    searchQuery,
    handleChange,
    queriedItems,
  };
};

export default useSearch;

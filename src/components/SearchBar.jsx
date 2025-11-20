import React from "react";

export default function SearchBar({ query, setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search by company name..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="flex-1 p-2 border rounded-md"
    />
  );
}

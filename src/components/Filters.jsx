import React from 'react'
import SearchBar from './SearchBar'

export default function Filters({
  query,
  setQuery,
  industry,
  setIndustry,
  location,
  setLocation,
  industries,
  locations,
  sortOrder,
  setSortOrder
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center mb-4">

      
      <input
        className="flex-1 p-2 border rounded-md"
        placeholder="Search by company name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      
      <select
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        className="p-2 border rounded-md"
      >
        {industries.map((ind) => (
          <option key={ind} value={ind}>{ind}</option>
        ))}
      </select>

      
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="p-2 border rounded-md"
      >
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>

      
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="p-2 border rounded-md"
      >
        <option value="none">Sort by Name</option>
        <option value="asc">A → Z</option>
        <option value="desc">Z → A</option>
      </select>

    </div>
  )
}

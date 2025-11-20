import React, { useEffect, useState } from 'react'
import Filters from './components/Filters'
import CompanyList from './components/CompanyList'
export default function App() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('All')
  const [location, setLocation] = useState('All')

  const [sortOrder, setSortOrder] = useState('none')

  
  const [page, setPage] = useState(1)
  const pageSize = 6

  useEffect(() => {
    setLoading(true)
    fetch('/data/companies.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load companies data')
        return res.json()
      })
      .then((data) => setCompanies(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const industries = ['All', ...Array.from(new Set(companies.map(c => c.industry)))]
  const locations = ['All', ...Array.from(new Set(companies.map(c => c.location)))]

 
  const filtered = companies.filter(c => {
  const companyName = c.name || "";      
  const companyIndustry = c.industry || "";
  const companyLocation = c.location || "";

  const matchesQuery = companyName.toLowerCase().includes(query.toLowerCase())
  const matchesIndustry = industry === 'All' || companyIndustry === industry
  const matchesLocation = location === 'All' || companyLocation === location

  return matchesQuery && matchesIndustry && matchesLocation
})


 
  const sorted = [...filtered].sort(
    (a, b) => {
    if (sortOrder === 'asc') return a.name.localeCompare(b.name)
    if (sortOrder === 'desc') return b.name.localeCompare(a.name)
    return 0
  })

 
  const totalPages = Math.ceil(sorted.length / pageSize)
  const start = (page - 1) * pageSize
  const paginatedData = sorted.slice(start, start + pageSize)

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl p-6">
        <h1 className="text-2xl font-semibold mb-4">Companies Directory</h1>

        <Filters
          query={query}
          setQuery={setQuery}
          industry={industry}
          setIndustry={setIndustry}
          location={location}
          setLocation={setLocation}
          industries={industries}
          locations={locations}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        {loading && <p className="mt-6">Loading companies...</p>}
        {error && <p className="mt-6 text-red-600">Error: {error}</p>}

        {!loading && !error && (
          <CompanyList
            companies={paginatedData}
            page={page}
            totalPages={totalPages}
            handlePageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  )
}

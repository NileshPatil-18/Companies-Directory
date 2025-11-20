import React from 'react'

function CompanyCard({ company }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-medium">{company.name}</h3>
      <p className="text-sm text-gray-600">
        {company.industry} • {company.location}
      </p>

      <p className="mt-2 text-sm">
        Employees: {company.employees} • Founded: {company.founded}
      </p>

      <a
        className="mt-3 inline-block text-sm underline text-blue-600"
        href={company.website}
        target="_blank"
        rel="noreferrer"
      >
        Visit website
      </a>
    </div>
  )
}

export default function CompanyList({
  companies,
  page,
  totalPages,
  handlePageChange
}) {
  if (companies.length === 0)
    return <p className="mt-6">No companies match your filters.</p>

  return (
    <>
      
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </div>

     
      <div className="mt-8 flex justify-center items-center gap-3">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className={`px-4 py-2 border rounded-md ${
            page === 1 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Prev
        </button>

        <span className="text-sm font-medium">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className={`px-4 py-2 border rounded-md ${
            page === totalPages ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Next
        </button>
      </div>
    </>
  )
}

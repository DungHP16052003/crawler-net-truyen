"use client"

import "./Pagination.scss"

const Pagination = ({ currentPage, totalPages, onPageChange, itemsPerPage = 5, totalItems }) => {
  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page)
    }
  }

  const renderPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    // First page
    if (startPage > 1) {
      pages.push(
        <button key={1} className={`page-btn ${currentPage === 1 ? "active" : ""}`} onClick={() => handlePageClick(1)}>
          1
        </button>,
      )
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis1" className="ellipsis">
            ...
          </span>,
        )
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button key={i} className={`page-btn ${currentPage === i ? "active" : ""}`} onClick={() => handlePageClick(i)}>
          {i}
        </button>,
      )
    }

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="ellipsis2" className="ellipsis">
            ...
          </span>,
        )
      }
      pages.push(
        <button
          key={totalPages}
          className={`page-btn ${currentPage === totalPages ? "active" : ""}`}
          onClick={() => handlePageClick(totalPages)}
        >
          {totalPages}
        </button>,
      )
    }

    return pages
  }

  if (totalPages <= 1) return null

  return (
    <div className="pagination">
      <div className="pagination-info">
        Hiển thị {Math.min(itemsPerPage, totalItems - (currentPage - 1) * itemsPerPage)} trên {totalItems} truyện
      </div>

      <div className="pagination-controls">
        <button
          className="page-btn prev-btn"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹ Trước
        </button>

        {renderPageNumbers()}

        <button
          className="page-btn next-btn"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Sau ›
        </button>
      </div>
    </div>
  )
}

export default Pagination

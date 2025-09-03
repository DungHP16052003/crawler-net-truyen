"use client"

import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import MangaCard from "../MangaCard/MangaCard"
import Pagination from "../Pagination/Pagination"
import "./MangaSection.scss"

const MangaSection = ({
  name,
  mangas = [],
  viewAllLink,
  icon,
  itemsPerPage = 5,
  enablePagination = true,
}) => {
  const [currentPage, setCurrentPage] = useState(1)

  // ✅ Đảm bảo luôn có array để xử lý
  const mangaList = Array.isArray(mangas) ? mangas : mangas?.data || []

  const paginatedData = useMemo(() => {
    if (!enablePagination) return mangaList

    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return mangaList.slice(startIndex, endIndex)
  }, [mangaList, currentPage, itemsPerPage, enablePagination])

  const totalPages =
    mangaList.length > 0 ? Math.ceil(mangaList.length / itemsPerPage) : 1

  const handlePageChange = (page) => {
    setCurrentPage(page)
    document.querySelector(".manga-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section className="manga-section">
      <div className="section-header">
        <h2 className="section-title">
          {icon && <span className="title-icon">{icon}</span>}
          {name}
        </h2>
        {viewAllLink && (
          <Link to={viewAllLink} className="view-all-link">
            Xem tất cả <span className="arrow">›</span>
          </Link>
        )}
      </div>

      <div className="manga-grid">
        {paginatedData.length > 0 ? (
          paginatedData.map((manga, index) => (
            <MangaCard key={manga.id || index} manga={manga} />
          ))
        ) : (
          <p className="no-data">Không có manga nào để hiển thị</p>
        )}
      </div>

      {enablePagination && mangaList.length > itemsPerPage && (
        <div className="pagination-wrapper">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            totalItems={mangaList.length}
          />
        </div>
      )}
    </section>
  )
}

export default MangaSection

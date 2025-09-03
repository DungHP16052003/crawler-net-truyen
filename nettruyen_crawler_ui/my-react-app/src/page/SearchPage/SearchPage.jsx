"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import MangaCard from "../../component/MangaCard/MangaCard"
import Pagination from "../../component/Pagination/Pagination"
import "./SearchPage.scss"

const SearchPage = () => {
  const [searchParams] = useSearchParams()
  const [searchResults, setSearchResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const itemsPerPage = 12

  const query = searchParams.get("q") || ""

  // Mock search results
  const mockSearchResults = [
    {
      id: 1,
      title: "Bố Làm Simp Chúa, Ta Cần Phải Mạnh",
      chapter: "Chapter 228",
      views: "1 ngày trước",
      image: "/manga-cover-pink-hair-girl.png",
    },
    {
      id: 2,
      title: "Toàn Cầu Băng Phong: Tôi Xây Dựng Thành Phố Tận Thế",
      chapter: "Chapter 633",
      views: "1 tháng trước",
      image: "/manga-ice-apocalypse.png",
    },
    {
      id: 3,
      title: "Vạn Cổ Chí Tôn",
      chapter: "Chapter 432",
      views: "2 ngày trước",
      image: "/manga-cover-ancient-warrior.png",
    },
    // Add more mock results...
  ]

  useEffect(() => {
    if (query) {
      setIsLoading(true)
      // Simulate API call
      setTimeout(() => {
        const filtered = mockSearchResults.filter((manga) => manga.title.toLowerCase().includes(query.toLowerCase()))
        setSearchResults(filtered)
        setTotalResults(filtered.length)
        setIsLoading(false)
        setCurrentPage(1)
      }, 800)
    }
  }, [query])

  const totalPages = Math.ceil(totalResults / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentResults = searchResults.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-header">
          <h1>Kết quả tìm kiếm</h1>
          {query && (
            <p className="search-query">
              Từ khóa: <strong>"{query}"</strong>
              {!isLoading && <span> - {totalResults} kết quả</span>}
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="search-loading">
            <div className="loading-spinner">⏳</div>
            <p>Đang tìm kiếm...</p>
          </div>
        ) : (
          <>
            {currentResults.length > 0 ? (
              <>
                <div className="search-results">
                  {currentResults.map((manga) => (
                    <MangaCard key={manga.id} manga={manga} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="search-pagination">
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                  </div>
                )}
              </>
            ) : (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>Không tìm thấy kết quả</h3>
                <p>Không có truyện nào phù hợp với từ khóa "{query}"</p>
                <p>Hãy thử tìm kiếm với từ khóa khác.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default SearchPage

import { useState, useEffect, useRef } from "react"

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isGenreMenuOpen, setIsGenreMenuOpen] = useState(false)
  const [searchSuggestions, setSearchSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const searchRef = useRef(null)
  const genreRef = useRef(null)

  const mockMangaData = [
    "Bố Làm Simp Chúa, Ta Cần Phải Mạnh",
    "Toàn Cầu Băng Phong: Tôi Xây Dựng Thành Phố Tận Thế",
    "Vạn Cổ Chí Tôn",
    "Quỷ Tiến Hóa",
    "Cầm Kiếm Tuyết Đồi",
    "Chi Yêu, Kiếp Này Em Sẽ Là Hoàng Hậu",
    "Trò Chơi Ranker",
    "Độ Thị Cực Phẩm Y Thần",
    "I Thought She Was A Yandere But She Was Actually My Future Wife",
    "Nhân Vật Ngoài Lề Tiểu Thuyết",
    "Bách Luyện Thành Thần",
    "Solo Leveling",
    "One Piece",
    "Naruto",
  ]

  // Danh sách thể loại dựa trên NetTruyen
  const genres = [
    { name: "Tất cả", slug: "all", color: "#ff6b35" },
    { name: "Action", slug: "action", color: "#4CAF50" },
    { name: "Adventure", slug: "adventure", color: "#2196F3" },
    { name: "Anime", slug: "anime", color: "#E91E63" },
    { name: "Chuyển Sinh", slug: "chuyen-sinh", color: "#FF9800" },
    { name: "Comedy", slug: "comedy", color: "#FFEB3B" },
    { name: "Comic", slug: "comic", color: "#9C27B0" },
    { name: "Cooking", slug: "cooking", color: "#795548" },
    { name: "Cổ Đại", slug: "co-dai", color: "#607D8B" },
    { name: "Đam Mỹ", slug: "dam-my", color: "#E91E63" },
    { name: "Doujinshi", slug: "doujinshi", color: "#FF5722" },
    { name: "Drama", slug: "drama", color: "#9C27B0" },
    { name: "Fantasy", slug: "fantasy", color: "#673AB7" },
    { name: "Gender Bender", slug: "gender-bender", color: "#3F51B5" },
    { name: "Historical", slug: "historical", color: "#795548" },
    { name: "Horror", slug: "horror", color: "#F44336" },
    { name: "Live action", slug: "live-action", color: "#FF9800" },
    { name: "Manga", slug: "manga", color: "#4CAF50" },
    { name: "Manhua", slug: "manhua", color: "#FF6B35" },
    { name: "Manhwa", slug: "manhwa", color: "#2196F3" },
    { name: "Martial Arts", slug: "martial-arts", color: "#FF5722" },
    { name: "Mecha", slug: "mecha", color: "#607D8B" },
    { name: "Mystery", slug: "mystery", color: "#424242" },
    { name: "Ngôn Tình", slug: "ngon-tinh", color: "#E91E63" },
    { name: "Psychological", slug: "psychological", color: "#424242" },
    { name: "Romance", slug: "romance", color: "#E91E63" },
    { name: "School Life", slug: "school-life", color: "#4CAF50" },
    { name: "Sci-fi", slug: "sci-fi", color: "#2196F3" },
    { name: "Shoujo", slug: "shoujo", color: "#E91E63" },
    { name: "Shoujo Ai", slug: "shoujo-ai", color: "#E91E63" },
    { name: "Shounen", slug: "shounen", color: "#FF9800" },
    { name: "Shounen Ai", slug: "shounen-ai", color: "#FF9800" },
    { name: "Slice of Life", slug: "slice-of-life", color: "#4CAF50" },
    { name: "Sports", slug: "sports", color: "#FF5722" },
    { name: "Supernatural", slug: "supernatural", color: "#673AB7" },
    { name: "Thiếu Nhi", slug: "thieu-nhi", color: "#FFEB3B" },
    { name: "Tragedy", slug: "tragedy", color: "#424242" },
    { name: "Trinh Thám", slug: "trinh-tham", color: "#607D8B" },
    { name: "Truyện scan", slug: "truyen-scan", color: "#795548" },
    { name: "Truyện Màu", slug: "truyen-mau", color: "#FF6B35" },
    { name: "Webtoon", slug: "webtoon", color: "#4CAF50" },
    { name: "Xuyên Không", slug: "xuyen-khong", color: "#9C27B0" },
    { name: "Tu Tiên", slug: "tu-tien", color: "#FF9800" }
  ]

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim().length > 0) {
        const filtered = mockMangaData
          .filter((manga) => manga.toLowerCase().includes(searchQuery.toLowerCase()))
          .slice(0, 8)
        setSearchSuggestions(filtered)
        setShowSuggestions(true)
      } else {
        setSearchSuggestions([])
        setShowSuggestions(false)
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
      if (genreRef.current && !genreRef.current.contains(event.target)) {
        setIsGenreMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setIsSearching(true)
      setShowSuggestions(false)

      setTimeout(() => {
        console.log(`Searching for: ${searchQuery.trim()}`)
        setIsSearching(false)
      }, 500)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion)
    setShowSuggestions(false)
    console.log(`Selected suggestion: ${suggestion}`)
  }

  const handleSearchFocus = () => {
    if (searchQuery.trim().length > 0 && searchSuggestions.length > 0) {
      setShowSuggestions(true)
    }
  }

  const handleGenreClick = (genre) => {
    console.log(`Selected genre: ${genre.name}`)
    setIsGenreMenuOpen(false)
  }

  const navItems = [
    { label: "HOT", path: "/hot" },
    { label: "THEO DÕI", path: "/following" },
    { label: "LỊCH SỬ", path: "/history" },
    { label: "THỂ LOẠI", path: "/genres", hasDropdown: true },
    { label: "TÌM TRUYỆN", path: "/search" },
    { label: "MANHUA", path: "/manhua" },
    { label: "MANHWA", path: "/manhwa" },
    { label: "NGÔN TÌNH", path: "/romance" },
    { label: "CON GÁI", path: "/girls" },
    { label: "CON TRAI", path: "/boys" },
    { label: "BLOG", path: "/blog" },
  ]

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-content">
            <a href="/" className="logo">
              <span className="logo-text">NetTruyen</span>
            </a>

            <div className="search-container" ref={searchRef}>
              <div className="search-form">
                <input
                  type="text"
                  placeholder="Tìm truyện..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={handleSearchFocus}
                  className="search-input"
                  disabled={isSearching}
                />
                <button type="button" className="search-btn" disabled={isSearching} onClick={handleSearch}>
                  {isSearching ? <div className="search-loading">⏳</div> : <i className="search-icon">🔍</i>}
                </button>
              </div>

              {showSuggestions && searchSuggestions.length > 0 && (
                <div className="search-suggestions">
                  {searchSuggestions.map((suggestion, index) => (
                    <div key={index} className="suggestion-item" onClick={() => handleSuggestionClick(suggestion)}>
                      <i className="suggestion-icon">📖</i>
                      <span className="suggestion-text">{suggestion}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="header-actions">
              <button className="notification-btn">
                <i className="notification-icon">📍</i>
              </button>
              <button className="message-btn">
                <i className="message-icon">💬</i>
              </button>
              <div className="user-menu">
                <button className="user-btn" onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}>
                  <i className="user-icon">👤</i>
                  <span>Tài khoản</span>
                  <i className="dropdown-icon">▼</i>
                </button>
                {isUserMenuOpen && (
                  <div className="user-dropdown">
                    <a href="/login">Đăng nhập</a>
                    <a href="/register">Đăng ký</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container">
          <div className="nav-content">
            <a href="/" className="home-icon">
              🏠
            </a>
            <ul className="nav-list">
              {navItems.map((item, index) => (
                <li key={index} className="nav-item" ref={item.hasDropdown ? genreRef : null}>
                  {item.hasDropdown ? (
                    <div className="nav-dropdown">
                      <button 
                        className="nav-link dropdown-trigger" 
                        onClick={() => setIsGenreMenuOpen(!isGenreMenuOpen)}
                      >
                        {item.label}
                        <span className="dropdown-arrow">▼</span>
                      </button>
                      {isGenreMenuOpen && (
                        <div className="genre-dropdown">
                          <div className="genre-dropdown-header">
                            <h3>Tất cả thể loại</h3>
                          </div>
                          <div className="genre-grid">
                            {genres.map((genre, genreIndex) => (
                              <div 
                                key={genreIndex} 
                                className="genre-item"
                                onClick={() => handleGenreClick(genre)}
                                style={{ borderLeftColor: genre.color }}
                              >
                                <span className="genre-name">{genre.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <a href={item.path} className="nav-link">
                      {item.label}
                      {item.hasDropdown && <span className="dropdown-arrow">▼</span>}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <style jsx>{`
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .header-top {
          padding: 15px 0;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .logo-text {
          font-size: 28px;
          font-weight: bold;
          color: white;
          text-decoration: none;
        }

        .logo {
          text-decoration: none;
        }

        .search-container {
          flex: 1;
          max-width: 500px;
          position: relative;
        }

        .search-form {
          display: flex;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .search-input {
          flex: 1;
          padding: 12px 20px;
          border: none;
          outline: none;
          font-size: 14px;
        }

        .search-btn {
          background: #ff6b35;
          border: none;
          padding: 12px 20px;
          color: white;
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .search-btn:hover {
          background: #e55a2b;
        }

        .search-suggestions {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          margin-top: 5px;
          max-height: 300px;
          overflow-y: auto;
          z-index: 1001;
        }

        .suggestion-item {
          padding: 12px 20px;
          cursor: pointer;
          border-bottom: 1px solid #f0f0f0;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: background-color 0.2s;
        }

        .suggestion-item:hover {
          background: #f8f9fa;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .notification-btn, .message-btn, .user-btn {
          background: rgba(255,255,255,0.2);
          border: none;
          padding: 10px;
          border-radius: 50%;
          color: white;
          cursor: pointer;
          transition: background-color 0.3s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .user-btn {
          border-radius: 20px;
          padding: 8px 15px;
        }

        .notification-btn:hover, .message-btn:hover, .user-btn:hover {
          background: rgba(255,255,255,0.3);
        }

        .user-menu {
          position: relative;
        }

        .user-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          margin-top: 5px;
          min-width: 250px;
          z-index: 1001;
          overflow: hidden;
        }

        .user-info {
          padding: 15px 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: white;
        }

        .user-details {
          flex: 1;
        }

        .user-name {
          color: white;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 2px;
        }

        .user-email {
          color: rgba(255,255,255,0.8);
          font-size: 12px;
        }

        .dropdown-divider {
          border: none;
          height: 1px;
          background: #f0f0f0;
          margin: 0;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          color: #333;
          text-decoration: none;
          transition: background-color 0.2s;
          border: none;
          background: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
          font-size: 14px;
        }

        .dropdown-item:hover {
          background: #f8f9fa;
        }

        .item-icon {
          font-size: 16px;
          width: 20px;
          text-align: center;
        }

        .login-btn {
          color: #4CAF50 !important;
          font-weight: 500;
        }

        .login-btn:hover {
          background: #e8f5e8 !important;
        }

        .register-btn {
          color: #2196F3 !important;
          font-weight: 500;
        }

        .register-btn:hover {
          background: #e3f2fd !important;
        }

        .logout-btn {
          color: #f44336 !important;
          font-weight: 500;
        }

        .logout-btn:hover {
          background: #ffebee !important;
        }

        .user-dropdown a {
          display: block;
          padding: 12px 20px;
          color: #333;
          text-decoration: none;
          transition: background-color 0.2s;
        }

        .user-dropdown a:hover {
          background: #f8f9fa;
        }

        .header-nav {
          background: rgba(255,255,255,0.1);
          border-top: 1px solid rgba(255,255,255,0.2);
        }

        .nav-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .home-icon {
          background: rgba(255,255,255,0.2);
          padding: 10px;
          border-radius: 50%;
          color: white;
          text-decoration: none;
          transition: background-color 0.3s;
        }

        .home-icon:hover {
          background: rgba(255,255,255,0.3);
        }

        .nav-list {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 5px;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 12px 15px;
          color: white;
          text-decoration: none;
          font-weight: 500;
          font-size: 13px;
          transition: background-color 0.3s;
          border: none;
          background: none;
          cursor: pointer;
        }

        .nav-link:hover, .dropdown-trigger:hover {
          background: rgba(255,255,255,0.2);
          border-radius: 5px;
        }

        .nav-dropdown {
          position: relative;
        }

        .dropdown-trigger {
          width: 100%;
        }

        .genre-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          background: white;
          border-radius: 15px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
          margin-top: 8px;
          width: 600px;
          max-height: 500px;
          overflow-y: auto;
          z-index: 1002;
        }

        .genre-dropdown-header {
          padding: 20px 25px 15px;
          border-bottom: 2px solid #f0f0f0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 15px 15px 0 0;
        }

        .genre-dropdown-header h3 {
          margin: 0;
          color: white;
          font-size: 18px;
          font-weight: 600;
        }

        .genre-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          padding: 0;
        }

        .genre-item {
          padding: 15px 20px;
          cursor: pointer;
          border-bottom: 1px solid #f0f0f0;
          border-left: 4px solid transparent;
          transition: all 0.2s ease;
          background: white;
        }

        .genre-item:hover {
          background: #f8f9fa;
          border-left-width: 6px;
          transform: translateX(2px);
        }

        .genre-item:nth-child(3n+1) {
          border-right: 1px solid #f0f0f0;
        }

        .genre-item:nth-child(3n+2) {
          border-right: 1px solid #f0f0f0;
        }

        .genre-name {
          font-size: 14px;
          font-weight: 500;
          color: #333;
          white-space: nowrap;
        }

        .genre-item:hover .genre-name {
          color: #667eea;
          font-weight: 600;
        }

        .dropdown-arrow {
          font-size: 10px;
          transition: transform 0.3s;
        }

        .nav-item:hover .dropdown-arrow {
          transform: rotate(180deg);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            gap: 15px;
          }
          
          .search-container {
            width: 100%;
            max-width: none;
          }
          
          .nav-list {
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .genre-dropdown {
            width: 350px;
            left: -150px;
          }
          
          .genre-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .genre-dropdown {
            width: 300px;
            left: -120px;
          }
          
          .genre-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </header>
  )
}

export default Header
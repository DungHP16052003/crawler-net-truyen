"use client"

import React from "react"
import { Link } from "react-router-dom"
import "./Sidebar.scss"

const Sidebar = () => {
  const readingHistory = [
    {
      id: 1,
      title: "Nhân Vật Ngoài Lề Tiểu Thuyết",
      chapter: 122,
      image: "/manga-character.png",
    },
  ]

  const topRankings = {
    month: [
      {
        id: 1,
        title: "Bách Luyện Thành Thần",
        chapter: 1295,
        views: "41M",
        image: "/cultivation-manga.png",
      },
    ],
    week: [],
    day: [],
  }

  const [activeTab, setActiveTab] = React.useState("month")

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="section-header">
          <h3 className="section-title">Lịch sử đọc truyện</h3>
          <Link to="/history" className="view-all">
            Xem tất cả
          </Link>
        </div>
        <div className="history-list">
          {readingHistory.map((item) => (
            <div key={item.id} className="history-item">
              <Link to={`/manga/${item.id}`} className="history-link">
                <img src={item.image || "/placeholder.svg"} alt={item.title} className="history-image" />
                <div className="history-info">
                  <h4 className="history-title">{item.title}</h4>
                  <p className="history-chapter">Đọc tiếp Chapter {item.chapter} ›</p>
                </div>
              </Link>
              <button className="remove-btn" title="Xóa">
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="ranking-tabs">
          <button className={`tab ${activeTab === "month" ? "active" : ""}`} onClick={() => setActiveTab("month")}>
            Top Tháng
          </button>
          <button className={`tab ${activeTab === "week" ? "active" : ""}`} onClick={() => setActiveTab("week")}>
            Top Tuần
          </button>
          <button className={`tab ${activeTab === "day" ? "active" : ""}`} onClick={() => setActiveTab("day")}>
            Top Ngày
          </button>
        </div>

        <div className="ranking-content">
          {topRankings[activeTab].length > 0 ? (
            topRankings[activeTab].map((item, index) => (
              <div key={item.id} className="ranking-item">
                <span className="ranking-number">{String(index + 1).padStart(2, "0")}</span>
                <Link to={`/manga/${item.id}`} className="ranking-link">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="ranking-image" />
                  <div className="ranking-info">
                    <h4 className="ranking-title">{item.title}</h4>
                    <p className="ranking-meta">
                      Chapter {item.chapter} • <span className="views">{item.views}</span>
                    </p>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>Chưa có dữ liệu</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

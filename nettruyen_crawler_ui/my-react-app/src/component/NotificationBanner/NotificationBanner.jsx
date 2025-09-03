"use client"

import { useState } from "react"
import "./NotificationBanner.scss"

const NotificationBanner = () => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="notification-banner">
      <div className="container">
        <div className="banner-content">
          <div className="banner-icon">
            <span className="status-dot"></span>
          </div>
          <div className="banner-text">
            <strong>nettruyenhe.com</strong> - Truy cập ngay NetTruyenHE - Website đọc truyện tranh miễn phí, cập nhật
            nhanh nhất! Thoải mái đọc truyện mượt mà mọi lúc mọi nơi, không bỏ lỡ chương mới, lưu lịch sử đọc, kết nối
            cộng đồng yêu thích truyện tranh!
          </div>
          <button className="close-btn" onClick={() => setIsVisible(false)}>
            ×
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotificationBanner

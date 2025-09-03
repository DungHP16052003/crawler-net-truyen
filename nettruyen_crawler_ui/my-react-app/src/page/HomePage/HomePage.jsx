import { useEffect, useState } from "react";
import NotificationBanner from "../../component/NotificationBanner/NotificationBanner";
import MangaSection from "../../component/MangaSection/MangaSection";
import Sidebar from "../../component/SideBar/SideBar";
import ComicService from "../../services/ComicService";
import "./HomePage.scss";

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [comics, setComics] = useState([]);

  useEffect(() => {
    const fetchComics = async () => {
      try {
        const data = await ComicService.getAll(); // ComicService trả về res.data        
        setComics(data.data);
      } catch (err) {
        console.error("Fetch comics error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComics();
  }, []); // ✅ chỉ gọi API 1 lần khi load trang

  // Mock data - Đã sửa đường dẫn ảnh
  const freeManga = [
    { 
      id: 13, 
      name: "One Piece", 
      chapter: 45, 
      timeAgo: "3 ngày trước", 
      thumbnail: "/placeholder-u2l91.png", // Bỏ /public vì React tự hiểu
      views: "1.2M", 
      comments: "850" 
    },
    { 
      id: 14, 
      name: "Harry Potter", 
      chapter: 78, 
      timeAgo: "1 ngày trước", 
      thumbnail: "/placeholder-91zus.png", // Đã có đúng format
      views: "2.1M", 
      comments: "1.2K" 
    },
  ];

  const newReleases = [
    { 
      id: 25, 
      name: "Jujutsu Kaisen", 
      chapter: 245, 
      timeAgo: "30 phút trước", 
      thumbnail: "/jujutsu-kaisen-cover.png", // Đã có đúng format
      views: "850K", 
      comments: "324" 
    },
    { 
      id: 26, 
      name: "Chainsaw Man", 
      chapter: 148, 
      timeAgo: "2 giờ trước", 
      thumbnail: "/chainsaw-man-cover.png", // Sửa từ imathumbnaile thành thumbnail
      views: "1.2M", 
      comments: "567" 
    },
  ];

  const completedManga = [
    { 
      id: 1, 
      name: "Thanh gươm diệt quỷ", 
      chapter: 228, 
      timeAgo: "1 ngày trước", 
      thumbnail: "/placeholder-1183r.png", // Đã có đúng format
      views: "2.5M", 
      likes: "15K" 
    },
    { 
      id: 2, 
      name: "Toàn Cầu Băng Phong: Tôi Xây Dựng Thành Phố Tận Thế", 
      chapter: 633, 
      timeAgo: "1 ngày trước", 
      thumbnail: "/apocalypse-manga-cover.png", // Sửa từ image thành thumbnail
      views: "3.2M", 
      likes: "18K" 
    },
    { 
      id: 3, 
      name: "Vạn Cổ Chí Tôn", 
      chapter: 432, 
      timeAgo: "2 ngày trước", 
      thumbnail: "/cultivation-manga-cover.png", // Đã có đúng format
      views: "4.1M", 
      likes: "22K" 
    },
  ];

  return (
    <div className="home-page">
      <NotificationBanner />

      <div className="container">
        <div className="main-content">
          <div className="content-area">

            {/* Nếu đang load API */}
            {loading ? (
              <p>Đang tải dữ liệu...</p>
            ) : (
              <MangaSection
                title="NetTruyenHE - Truyện từ API"
                mangas={comics}
                viewAllLink="/comics"
                icon="🔥"
              />
            )}

            <MangaSection
              title="NetTruyenHE - Truyện đề cử"
              mangas={comics}
              viewAllLink="/recommended"
              icon="⭐"
            />

            <MangaSection
              title="NetTruyenHE - Đọc truyện tranh miễn phí"
              mangas={freeManga}
              viewAllLink="/free"
              icon="📚"
            />

            <MangaSection
              title="NetTruyenHE - Truyện mới cập nhật"
              mangas={newReleases}
              viewAllLink="/new-releases"
              icon="🆕"
            />

            <MangaSection
              title="NetTruyenHE - Truyện hoàn thành"
              mangas={completedManga}
              viewAllLink="/completed"
              icon="✅"
            />
          </div>

          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
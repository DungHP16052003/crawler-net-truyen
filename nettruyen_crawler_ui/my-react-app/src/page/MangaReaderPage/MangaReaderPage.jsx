import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import comicService from "../../services/ComicService";
import chapterService from "../../services/ChapterService"; // ✅ THÊM MỚI: Import ChapterService để lấy chi tiết chapter
import "./MangaReaderPage.scss";
import { formatImageUrl } from "../../utils/formatImageUrl";

const MangaReaderPage = () => {
  const { slug, chapterId } = useParams();
  const navigate = useNavigate();
  const [manga, setManga] = useState(null);
  const [chapter, setChapter] = useState(null);
  const [chapterImages, setChapterImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);

  // ✅ THÊM MỚI: State để theo dõi ảnh nào đang hiển thị trên màn hình
  const [currentVisiblePage, setCurrentVisiblePage] = useState(1);

  // ✅ THÊM MỚI: Function để cuộn lên đầu trang mượt mà
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  // Fetch manga và chapter data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Bước 1: Gọi API lấy comic theo slug
        const comicResponse = await comicService.getByslug(slug);

        if (!comicResponse) {
          console.error("Không tìm thấy comic với slug:", slug);
          setError("Không tìm thấy truyện");
          return;
        }

        setManga(comicResponse);

        // Bước 2: Tìm chapter trong danh sách chapters của comic
        const foundChapter = comicResponse.chapters?.find(
          (ch) => ch.id.toString() === chapterId
        );

        if (!foundChapter) {
          console.error("Không tìm thấy chapter với id:", chapterId);
          setError("Không tìm thấy chapter");
          return;
        }

        // ✅ THÊM MỚI: Bước 3 - Gọi API lấy chi tiết chapter với danh sách hình ảnh
        const chapterDetailResponse = await chapterService.getById(chapterId);
        
        if (!chapterDetailResponse) {
          console.error("Không thể lấy chi tiết chapter với id:", chapterId);
          setError("Không thể tải chi tiết chapter");
          return;
        }

        setChapter(chapterDetailResponse);

        // ✅ THÊM MỚI: Bước 4 - Parse và set danh sách hình ảnh
        let images = [];
        if (chapterDetailResponse.content) {
          try {
            images = JSON.parse(chapterDetailResponse.content);
            console.log("Danh sách hình ảnh chapter:", images);
          } catch (parseError) {
            console.error("Lỗi khi parse nội dung chapter:", parseError);
            setError("Lỗi khi tải hình ảnh chapter");
            return;
          }
        }

        setChapterImages(images);
        
      } catch (error) {
        console.error("Lỗi khi fetch dữ liệu:", error);
        setError("Có lỗi xảy ra khi tải dữ liệu");
      } finally {
        setLoading(false);
      }
    };

    if (slug && chapterId) {
      fetchData();
    }
  }, [slug, chapterId]);

  // ✅ THÊM MỚI: Effect để cuộn lên đầu khi chuyển chapter
  useEffect(() => {
    // Reset current visible page về 1 khi chuyển chapter
    setCurrentVisiblePage(1);
    
    // Cuộn lên đầu trang khi component được mount hoặc chapterId thay đổi
    scrollToTop();
  }, [chapterId, scrollToTop]);

  // ✅ THÊM MỚI: Intersection Observer để theo dõi ảnh nào đang hiển thị
  useEffect(() => {
    if (chapterImages.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pageNumber = parseInt(entry.target.dataset.pageNumber);
            setCurrentVisiblePage(pageNumber);
          }
        });
      },
      {
        threshold: 0.5, // Khi 50% ảnh hiển thị trên màn hình
        rootMargin: "-50px 0px -50px 0px"
      }
    );

    // Observe tất cả ảnh
    const imageElements = document.querySelectorAll('.manga-page-item');
    imageElements.forEach((img) => observer.observe(img));

    return () => observer.disconnect();
  }, [chapterImages]);

  // ✅ CẬP NHẬT: Navigation handlers với scroll to top
  const goToNextChapter = useCallback(() => {
    if (!manga?.chapters || !chapter) return;

    const currentIndex = manga.chapters.findIndex((ch) => ch.id === chapter.id);
    if (currentIndex > 0) {
      const nextChapter = manga.chapters[currentIndex - 1];
      // Cuộn lên đầu trước khi navigate
      scrollToTop();
      // Delay một chút để đảm bảo scroll hoàn thành trước khi navigate
      setTimeout(() => {
        navigate(`/manga/${slug}/chapter/${nextChapter.id}`);
      }, 100);
    }
  }, [manga, chapter, slug, navigate, scrollToTop]);

  const goToPrevChapter = useCallback(() => {
    if (!manga?.chapters || !chapter) return;

    const currentIndex = manga.chapters.findIndex((ch) => ch.id === chapter.id);
    if (currentIndex < manga.chapters.length - 1) {
      const prevChapter = manga.chapters[currentIndex + 1];
      // Cuộn lên đầu trước khi navigate
      scrollToTop();
      // Delay một chút để đảm bảo scroll hoàn thành trước khi navigate
      setTimeout(() => {
        navigate(`/manga/${slug}/chapter/${prevChapter.id}`);
      }, 100);
    }
  }, [manga, chapter, slug, navigate, scrollToTop]);

  // ✅ THÊM MỚI: Cuộn đến ảnh cụ thể
  const scrollToPage = (pageNumber) => {
    const element = document.querySelector(`[data-page-number="${pageNumber}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // ✅ THÊM MỚI: Keyboard navigation cho scroll
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case "ArrowUp":
          if (currentVisiblePage > 1) {
            scrollToPage(currentVisiblePage - 1);
          }
          break;
        case "ArrowDown":
          if (currentVisiblePage < chapterImages.length) {
            scrollToPage(currentVisiblePage + 1);
          }
          break;
        case "Home":
          scrollToPage(1);
          break;
        case "End":
          scrollToPage(chapterImages.length);
          break;
        case "f":
        case "F":
          setFullscreen((prev) => !prev);
          break;
        case "Escape":
          setFullscreen(false);
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentVisiblePage, chapterImages.length]);

  const toggleFullscreen = () => {
    setFullscreen((prev) => !prev);
  };

  // ✅ THÊM MỚI: Handler cho click vào navigation link với scroll to top
  const handleChapterNavigation = (e, chapterLink) => {
    e.preventDefault();
    scrollToTop();
    setTimeout(() => {
      navigate(chapterLink);
    }, 100);
  };

  if (loading) {
    return (
      <div className="manga-reader-page">
        <div className="loading">Đang tải chapter...</div>
      </div>
    );
  }

  if (error || !chapter || !manga) {
    return (
      <div className="manga-reader-page">
        <div className="error">{error || "Không tìm thấy chapter"}</div>
        <Link to={`/manga/${slug}`} className="back-link">
          ← Quay lại trang manga
        </Link>
      </div>
    );
  }

  const currentChapterIndex =
    manga.chapters?.findIndex((ch) => ch.id === chapter.id) || 0;
  const nextChapter =
    currentChapterIndex > 0 ? manga.chapters[currentChapterIndex - 1] : null;
  const prevChapter =
    currentChapterIndex < manga.chapters?.length - 1
      ? manga.chapters[currentChapterIndex + 1]
      : null;

  return (
    <div className={`manga-reader-page webtoon-style ${fullscreen ? "fullscreen" : ""}`}>
      {!fullscreen && (
        <div className="reader-header">
          <div className="header-left">
            <Link to={`/manga/${slug}`} className="back-btn">
              ← Quay lại
            </Link>
            <div className="manga-info">
              <h1 className="manga-title">{manga.name}</h1>
              <h2 className="chapter-title">{chapter.name}</h2>
            </div>
          </div>

          <div className="header-right">
            <div className="page-indicator">
              <span className="current-page">{currentVisiblePage}</span>
              <span className="divider">/</span>
              <span className="total-pages">{chapterImages.length}</span>
            </div>
            <button
              className="fullscreen-btn"
              onClick={toggleFullscreen}
              title="Chế độ toàn màn hình (F)"
            >
              🔳
            </button>
          </div>
        </div>
      )}

      {/* ✅ THÊM MỚI: Thanh điều hướng nhanh bên trái */}
      {!fullscreen && chapterImages.length > 0 && (
        <div className="page-navigator">
          <div className="navigator-content">
            <div className="page-list">
              {chapterImages.map((_, index) => (
                <button
                  key={index}
                  className={`page-nav-btn ${currentVisiblePage === index + 1 ? 'active' : ''}`}
                  onClick={() => scrollToPage(index + 1)}
                  title={`Trang ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="reader-content">
        {/* ✅ SỬA: Container cho tất cả ảnh, hiển thị theo chiều dọc */}
        <div className="manga-pages-container">
          {chapterImages.length > 0 ? (
            chapterImages.map((imageUrl, index) => (
              <div
                key={index}
                className="manga-page-item"
                data-page-number={index + 1}
              >
                <div className="page-number-badge">
                  {index + 1}
                </div>
                <img
                  src={formatImageUrl(imageUrl)}
                  alt={`${chapter.name} - Trang ${index + 1}`}
                  className="manga-image"
                  loading={index < 3 ? "eager" : "lazy"} // Load 3 ảnh đầu ngay lập tức
                  onError={(e) => {
                    e.target.style.display = 'block';
                    e.target.alt = `Lỗi tải ảnh trang ${index + 1}`;
                  }}
                />
              </div>
            ))
          ) : (
            <div className="no-images">
              <p>Chapter này chưa có hình ảnh</p>
            </div>
          )}
        </div>

        {/* ✅ CẬP NHẬT: Navigation chapter ở cuối với scroll to top */}
        <div className="chapter-navigation-bottom">
          <div className="chapter-nav-container">
            {prevChapter && (
              <a
                href={`/manga/${slug}/chapter/${prevChapter.id}`}
                className="chapter-nav-btn prev-chapter"
                onClick={(e) => handleChapterNavigation(e, `/manga/${slug}/chapter/${prevChapter.id}`)}
              >
                <span className="nav-arrow">←</span>
                <div className="nav-text">
                  <span className="nav-label">Chapter trước</span>
                  <span className="nav-title">{prevChapter.name}</span>
                </div>
              </a>
            )}

            <div className="current-chapter-info">
              <div className="chapter-complete">
                <h3>Đã hoàn thành chapter</h3>
                <p>{chapter.name}</p>
                <div className="chapter-stats">
                  {chapterImages.length} trang
                </div>
              </div>
            </div>

            {nextChapter && (
              <a
                href={`/manga/${slug}/chapter/${nextChapter.id}`}
                className="chapter-nav-btn next-chapter"
                onClick={(e) => handleChapterNavigation(e, `/manga/${slug}/chapter/${nextChapter.id}`)}
              >
                <div className="nav-text">
                  <span className="nav-label">Chapter tiếp theo</span>
                  <span className="nav-title">{nextChapter.name}</span>
                </div>
                <span className="nav-arrow">→</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ✅ SỬA: Fullscreen overlay đơn giản hơn */}
      {fullscreen && (
        <div className="fullscreen-overlay">
          <div className="fullscreen-header">
            <div className="fs-manga-info">
              <span className="fs-manga-title">{manga.name}</span>
              <span className="fs-chapter-title">{chapter.name}</span>
            </div>
            <div className="fs-page-info">
              {currentVisiblePage} / {chapterImages.length}
            </div>
            <button
              className="fs-exit-btn"
              onClick={() => setFullscreen(false)}
              title="Thoát toàn màn hình (Esc)"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ✅ SỬA: Cập nhật hướng dẫn */}
      <div className="reader-instructions">
        <p>
          💡 Cuộn xuống để đọc • Phím ↑ ↓ để điều hướng • F để toàn màn hình • Home/End để đầu/cuối
        </p>
      </div>

      {/* ✅ THÊM MỚI: Nút quay lên đầu */}
      <button
        className="scroll-to-top"
        onClick={scrollToTop}
        title="Quay lên đầu"
      >
        ↑
      </button>
    </div>
  );
};

export default MangaReaderPage;
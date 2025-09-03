import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import comicService from "../../services/ComicService";
import "./MangaDetailPage.scss";
import { formatImageUrl } from "../../utils/formatImageUrl";

const MangaDetailPage = () => {
  const { slug } = useParams();
  const [manga, setManga] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMangaDetails = async () => {
      setLoading(true);
      try {
        const comicResponse = await comicService.getByslug(slug); // gọi API backend
        setManga(comicResponse); // ⚡ chỉ lấy data
      } catch (err) {
        setError("Không thể tải dữ liệu truyện");
      } finally {
        setLoading(false);
      }
    };

    fetchMangaDetails();
  }, [slug]);

  const handleFollow = () => {
    setManga((prev) => ({
      ...prev,
      followers: (prev.followers || 0) + 1,
    }));
  };

  if (loading) {
    return (
      <div className="manga-detail-page">
        <div className="loading">Đang tải...</div>
      </div>
    );
  }

  if (error || !manga) {
    return (
      <div className="manga-detail-page">
        <div className="error">{error || "Không tìm thấy truyện"}</div>
      </div>
    );
  }

  return (
    <div className="manga-detail-page">
      <div className="breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span className="separator">›</span>
        <Link to="/category">Thể loại</Link>
        <span className="separator">›</span>
        <span className="current">{manga.name}</span>
      </div>

      <div className="manga-detail-container">
        <div className="manga-content">
          <div className="manga-header">
            <h1 className="manga-title">{manga.name}</h1>
            <p className="last-update">
              (Cập nhật lúc: {manga.lastUpdate || "Chưa rõ"})
            </p>
          </div>

          <div className="manga-info-section">
            <div className="manga-cover">
              <img
                src={formatImageUrl(manga.thumbnail)}
                alt={manga.name}
                style={{ maxWidth: "200px", borderRadius: "8px" }}
              />{" "}
            </div>

            <div className="manga-details">
              <div className="detail-row">
                <span className="label">👤 Tác giả</span>
                <span className="value">{manga.author || "Đang cập nhật"}</span>
              </div>

              <div className="detail-row">
                <span className="label">📊 Tình trạng</span>
                <span className="value">{manga.status || "Đang cập nhật"}</span>
              </div>

              <div className="detail-row">
                <span className="label">🏷️ Thể loại</span>
                <div className="genres">
                  {manga.genres?.map((genre, index) => (
                    <Link
                      key={index}
                      to={`/genre/${genre}`}
                      className="genre-tag"
                    >
                      {genre}
                    </Link>
                  )) || "Chưa có"}
                </div>
              </div>

              <div className="description">
                <p>{manga.description || "Chưa có mô tả"}</p>
              </div>

              <div className="rating-section">
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star ${
                        star <= Math.floor(manga.rating || 0) ? "filled" : ""
                      } ${
                        star === Math.ceil(manga.rating || 0) &&
                        (manga.rating || 0) % 1 !== 0
                          ? "half"
                          : ""
                      }`}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
                <span className="rating-text">
                  {manga.rating || 0}/5 - {manga.totalRatings || 0} Lượt đánh
                  giá
                </span>
              </div>

              <div className="action-buttons">
                <button className="follow-btn" onClick={handleFollow}>
                  ❤️ Theo dõi
                </button>
                <span className="followers-count">
                  {manga.followers || 0} Người Đã Theo Dõi
                </span>
              </div>

              <div className="reading-buttons">
                <Link
                  to={`/manga/${manga.slug}/chapter/${
                    manga.chapters?.at(-1)?.id
                  }`}
                  className="read-btn primary"
                >
                  Đọc từ đầu
                </Link>
                <Link
                  to={`/manga/${manga.slug}/chapter/${manga.chapters?.[0]?.id}`}
                  className="read-btn secondary"
                >
                  Đọc mới nhất
                </Link>
              </div>
            </div>
          </div>

          <div className="chapter-list-section">
            <h2 className="section-title">📋 Danh sách chương</h2>
            <div className="chapter-table">
              <div className="table-header">
                <span className="col-chapter">Số chương</span>
                <span className="col-update">Cập nhật</span>
              </div>
              <div className="table-body">
                {manga.chapters?.map((chapter, index) => (
                  <div key={chapter.id} className="chapter-row">
                    <Link
                      to={`/manga/${manga.slug}/chapter/${chapter.id}`}
                      className="chapter-link"
                    >
                      {chapter.name}
                    </Link>
                    <span className="chapter-time">
                      {chapter.updatedAt || "Chưa rõ"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MangaDetailPage;

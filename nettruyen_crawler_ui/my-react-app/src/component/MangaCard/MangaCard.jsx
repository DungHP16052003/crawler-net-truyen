import { Link } from "react-router-dom";
import "./MangaCard.scss";
import { formatImageUrl } from "../../utils/formatImageUrl";

const MangaCard = ({ manga }) => {
  return (
    <div className="manga-card">
      <Link to={`/manga/${manga.slug}`} className="manga-link">
        <div className="manga-image">
          <img
            src={formatImageUrl(manga.thumbnail)}
            alt={manga.name}
            style={{ maxWidth: "200px", borderRadius: "8px" }}
          />{" "}
          <div className="manga-overlay">
            <div className="manga-stats">
              {manga.views && (
                <span className="stat-item">
                  <i className="icon">👁</i>
                  {manga.views}
                </span>
              )}
              {manga.likes && (
                <span className="stat-item">
                  <i className="icon">❤</i>
                  {manga.likes}
                </span>
              )}
              {manga.comments && (
                <span className="stat-item">
                  <i className="icon">💬</i>
                  {manga.comments}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="manga-info">
          <h3 className="manga-title">{manga.name}</h3>
          <div className="manga-meta">
            <span className="chapter">Chapter {manga.chapter}</span>
            <span className="time">{manga.timeAgo}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default MangaCard;

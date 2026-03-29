import { useLocation, Link } from "react-router-dom";
import "./Detail.css";

function Detail() {
  const location = useLocation();
  const post = location.state?.post;

  // kalau user langsung buka /detail tanpa klik
  if (!post) {
    return (
      <div className="detail-container">
        <h2>Data tidak ditemukan 😢</h2>
        <Link to="/">Kembali ke Home</Link>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <Link to="/" className="back-btn">
        ← Back
      </Link>

      <div className="detail-card">
        {/* 🖼️ gambar */}
        <div className="image-wrapper">
          <img src={post.image} alt={post.title} className="detail-img" />
        </div>

        {/* 📄 konten */}
        <div className="detail-content">
          <h1 className="detail-title">{post.title}</h1>

          <p className="detail-headline">{post.headline}</p>

          {post.premium_badge === "premium" && <span className="premium">Premium</span>}

          <div className="detail-info">
            <p>
              <b>Category:</b> {post.category}
            </p>
            <p>
              <b>Published:</b> {post.pusblised_at}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detail;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // ✅ pagination state (dipindah ke dalam function)
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 8;

  useEffect(() => {
    const fetchAllData = async () => {
      let allPosts = [];

      const category = "indonesia";
      const subCategories = ["politics", "jakarta", "society", "archipelago"];

      for (let sub of subCategories) {
        let page = 1;

        while (page <= 3) {
          try {
            const res = await fetch(
              `https://jakpost.vercel.app/api/category/${category}/${sub}/page/${page}`
            );
            const data = await res.json();

            if (!data.posts || data.posts.length === 0) break;

            allPosts = [...allPosts, ...data.posts];
            page++;
          } catch (err) {
            console.log("stop di", sub, "page", page);
            break;
          }
        }
      }

      setPosts(allPosts);
      setLoading(false);
    };

    fetchAllData();
  }, []);

  // 🔍 SEARCH + FILTER
  const filteredPosts = posts.filter((post) => {
    const matchSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "all" ||
      post.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchSearch && matchCategory;
  });

  // ✅ PAGINATION LOGIC
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>Indonesia News</h1>

      {/* 🔍 SEARCH */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search news..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="Politics">Politics</option>
          <option value="Jakarta">Jakarta</option>
          <option value="Society">Society</option>
          <option value="Archipelago">Archipelago</option>
        </select>
      </div>

      <h2 className="section-title">All News</h2>

      {/* 📰 LIST DATA */}
      <div className="news-list">
        {currentPosts.map((post, index) => (
          <div key={index} className="news-card">
            <img
              src={post.image}
              alt={post.title}
              className="news-img"
            />

            <Link to="/detail" state={{ post }} className="news-title">
              <h3>{post.title}</h3>
            </Link>

            <p>{post.headline}</p>

            {post.premium_badge === "premium" && (
              <span className="premium">Premium</span>
            )}
          </div>
        ))}
      </div>

      {/* 🔥 PAGINATION BUTTON */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span>Page {currentPage}</span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={indexOfLastPost >= filteredPosts.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;
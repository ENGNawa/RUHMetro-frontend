import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPosts, deletePost } from "../../utilities/posts";
import { getAccessToken } from "../../utilities/auth";

const myPostsStyles = `
.my-posts-page {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px 40px;
  font-family: "Tajawal", system-ui, sans-serif;
  color: #062b21;
}

.my-posts-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.my-posts-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: #062b21;
  margin: 0;
}

.add-post-btn {
  padding: 10px 20px;
  border-radius: 999px;
  background-color: #c8f0d9;
  color: #062b21;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid #062b21;
  transition: all 0.2s ease;
}

.add-post-btn:hover {
  background-color: #062b21;
  color: #ffffff;
}

.my-posts-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* كرت البوست */
.post-card {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 16px 18px;
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  border: 1px solid #e3ebe7;
}

.post-info {
  flex: 1;
}

.post-title {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 4px;
  color: #062b21;
}

.post-body-preview {
  margin: 0 0 8px;
  font-size: 13px;
  color: #4a5a54;
  max-height: 40px;
  overflow: hidden;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
  color: #4a5a54;
}

.post-meta span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* الأزرار */
.post-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.post-actions button {
  padding: 6px 14px;
  border-radius: 999px;
  border: none;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* View / Edit */
.view-btn {
  background-color: #c8f0d9;
  color: #062b21;
}

.view-btn:hover {
  background-color: #062b21;
  color: #ffffff;
}

/* Delete */
.delete-btn {
  background-color: #ffdddd;
  color: #8b0b0b;
}

.delete-btn:hover {
  background-color: #e43e3e;
  color: #ffffff;
}

/* في حال ما فيه بوستات */
.empty-state {
  padding: 20px;
  text-align: center;
  font-size: 14px;
  color: #65756e;
  background-color: #f6faf8;
  border-radius: 16px;
  border: 1px dashed #c2d6cc;
}

/* موبايل */
@media (max-width: 768px) {
  .my-posts-page {
    margin-top: 24px;
  }

  .my-posts-header h1 {
    font-size: 24px;
  }

  .post-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .post-actions {
    flex-direction: row;
  }
}
`;

export default function MyPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  // جلب بوستات المستخدم
  const fetchMyPosts = async () => {
    try {
      const hasToken = !!getAccessToken();
      const params = hasToken ? { mine: true } : {};
      const data = await getPosts(params);

      // دعم حالتين: list مباشرة أو {results: []}
      const list = Array.isArray(data) ? data : data.results || [];
      setPosts(list);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  // حذف بوست
  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this post?");
    if (!ok) return;
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting post:", err);
      alert("Failed to delete post");
    }
  };

  useEffect(() => {
    fetchMyPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <>
        <style>{myPostsStyles}</style>
        <p style={{ textAlign: "center", marginTop: 40 }}>Loading...</p>
      </>
    );
  }

  return (
    <>
      <style>{myPostsStyles}</style>

      <div className="my-posts-page">
        <div className="my-posts-header">
          <h1>My Posts</h1>
          <Link to="/posts/new" className="add-post-btn">
            + Add Post
          </Link>
        </div>

        <div className="my-posts-list">
          {posts && posts.length > 0 ? (
            posts.map((post) => {
              const createdAt = post.created_at
                ? new Date(post.created_at).toLocaleString()
                : "";

              const placeName =
                post.place?.name || post.place_name || "";
              const stationName =
                post.station?.name || post.station?.code || post.station_name || "";

              return (
                <div key={post.id} className="post-card">
                  <div className="post-info">
                    <h2 className="post-title">
                      {post.title || "Untitled Post"}
                    </h2>

                    {post.body && (
                      <p className="post-body-preview">
                        {post.body.length > 120
                          ? post.body.slice(0, 120) + "..."
                          : post.body}
                      </p>
                    )}

                    <div className="post-meta">
                      {placeName && (
                        <span>📍 {placeName}</span>
                      )}
                      {stationName && (
                        <span>🚇 {stationName}</span>
                      )}
                      {typeof post.avg_rating === "number" && (
                        <span>⭐ {post.avg_rating.toFixed(1)}</span>
                      )}
                      {typeof post.comments_count === "number" && (
                        <span>💬 {post.comments_count}</span>
                      )}
                      {createdAt && (
                        <span>🕒 {createdAt}</span>
                      )}
                    </div>
                  </div>

                  <div className="post-actions">
                    <button
                      className="view-btn"
                      onClick={() => nav(`/posts/${post.id}`)}
                    >
                      View
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="empty-state">
              You don’t have any posts yet. Start sharing your Metro spots ✨
            </p>
          )}
        </div>
      </div>
    </>
  );
}
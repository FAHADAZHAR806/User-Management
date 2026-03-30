import { useEffect, useState, useRef } from "react";
import { useUsers } from "../context/UserContext";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";

const LIMIT = 21;

export default function UserList() {
  const { users, loading, total, fetchUsers } = useUsers();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);
  const [initialLoad, setInitialLoad] = useState(true);

  const totalPages = Math.ceil(total / LIMIT);

  useEffect(() => {
    const skip = (page - 1) * LIMIT;
    fetchUsers(skip, LIMIT, query).then(() => setInitialLoad(false));
  }, [page, query, fetchUsers]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setQuery(search.trim());
  };

  const handleClear = () => {
    setSearch("");
    setQuery("");
    setPage(1);
    searchRef.current?.focus();
  };

  if (initialLoad && loading) return <Loader message="Fetching users…" />;

  const pageNumbers = [];
  for (let i = 1; i <= Math.min(totalPages, 7); i++) pageNumbers.push(i);

  return (
    <div className="page-content">
      <div className="page-wrapper">
        {/* Header */}
        <div className="users-header">
          <div>
            <h1 className="users-title">All Users</h1>
            <p className="users-count">
              {query
                ? `${total} result${total !== 1 ? "s" : ""} for "${query}"`
                : `${total} user${total !== 1 ? "s" : ""} total`}
            </p>
          </div>

          {/* Search */}
          <form className="search-bar" onSubmit={handleSearch}>
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                ref={searchRef}
                className="form-input"
                placeholder="Search users…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Search
            </button>
            {query && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleClear}
              >
                Clear
              </button>
            )}
          </form>
        </div>

        {/* Inline loading indicator */}
        {loading && !initialLoad && (
          <div
            style={{
              textAlign: "center",
              padding: "1rem 0",
              color: "var(--text-muted)",
            }}
          >
            <span
              className="spinner-sm"
              style={{ borderTopColor: "var(--accent)" }}
            />{" "}
            Loading…
          </div>
        )}

        {/* Grid */}
        {!loading && users.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h2 className="empty-title">No users found</h2>
            <p className="empty-sub">Try a different search term.</p>
          </div>
        ) : (
          <div className="users-grid">
            {users.map((u, i) => (
              <UserCard
                key={u.id}
                user={u}
                style={{ animationDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              ‹
            </button>

            {pageNumbers.map((n) => (
              <button
                key={n}
                className={`page-btn${page === n ? " active" : ""}`}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}

            {totalPages > 7 && page < totalPages && (
              <>
                <span style={{ color: "var(--text-muted)" }}>…</span>
                <button
                  className={`page-btn${page === totalPages ? " active" : ""}`}
                  onClick={() => setPage(totalPages)}
                >
                  {totalPages}
                </button>
              </>
            )}

            <button
              className="page-btn"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

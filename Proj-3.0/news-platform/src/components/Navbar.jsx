import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ currentPage, onNavigate, onSearch }) {
  const { savedArticles } = useApp();
  const { user, menus, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      onSearch(searchVal.trim());
      onNavigate("search");
    }
  };

  const fallbackLinks = [
    { id: "home", label: "Home" },
    { id: "explore", label: "Explore" },
    { id: "sources", label: "Sources" },
    { id: "saved", label: "Saved" },
  ];

  const navLinks = (menus?.length ? menus : fallbackLinks).map((item) => ({
    id: item.id,
    label: item.id === "saved" ? `Saved${savedArticles.length ? ` (${savedArticles.length})` : ""}` : item.label,
  }));

  const go = (page) => {
    onNavigate(page);
    setMenuOpen(false);
    setUserOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <button className="logo" onClick={() => go("home")}>
          <span className="logo-icon">NF</span>
          <span className="logo-text">NewsFlow</span>
        </button>

        {user && (
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button className={`nav-link ${currentPage === link.id ? "active" : ""}`} onClick={() => go(link.id)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        )}

        {user && (
          <form className="nav-search" onSubmit={handleSearch}>
            <input value={searchVal} onChange={(e) => setSearchVal(e.target.value)} placeholder="Search news" className="nav-search-input" />
            <button type="submit" className="nav-search-btn">Search</button>
          </form>
        )}

        <div className="nav-auth">
          {user ? (
            <div className="nav-user" onClick={() => setUserOpen((value) => !value)}>
              <div className="nav-avatar">{user.avatar}</div>
              <span className="nav-username">{user.name?.split(" ")[0]}</span>
              <span className="role-chip">{user.roleName}</span>
              <span className="nav-caret">v</span>

              {userOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <div className="user-dropdown-avatar">{user.avatar}</div>
                    <div>
                      <div className="user-dropdown-name">{user.name}</div>
                      <div className="user-dropdown-email">{user.email}</div>
                    </div>
                  </div>
                  <div className="user-dropdown-divider" />
                  {navLinks.map((link) => (
                    <button key={link.id} className="user-dropdown-item" onClick={() => go(link.id)}>{link.label}</button>
                  ))}
                  <div className="user-dropdown-divider" />
                  <button className="user-dropdown-item logout" onClick={() => { logout(); setUserOpen(false); }}>Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-auth-btns">
              <button className="nav-signin-btn" onClick={() => go("signin")}>Sign In</button>
              <button className="nav-signup-btn" onClick={() => go("signup")}>Get Started</button>
            </div>
          )}
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {user ? (
            <>
              <div className="mobile-user-info">
                <div className="nav-avatar">{user.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{user.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>{user.roleName}</div>
                </div>
              </div>
              {navLinks.map((link) => <button key={link.id} className="mobile-link" onClick={() => go(link.id)}>{link.label}</button>)}
              <form className="mobile-search" onSubmit={(e) => { handleSearch(e); setMenuOpen(false); }}>
                <input value={searchVal} onChange={(e) => setSearchVal(e.target.value)} placeholder="Search news" className="nav-search-input" />
                <button type="submit" className="nav-search-btn">Search</button>
              </form>
              <button className="mobile-link" style={{ color: "#ef4444" }} onClick={() => { logout(); setMenuOpen(false); }}>Sign Out</button>
            </>
          ) : (
            <div className="mobile-auth-btns">
              <button className="nav-signin-btn" style={{ width: "100%" }} onClick={() => go("signin")}>Sign In</button>
              <button className="nav-signup-btn" style={{ width: "100%" }} onClick={() => go("signup")}>Get Started</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

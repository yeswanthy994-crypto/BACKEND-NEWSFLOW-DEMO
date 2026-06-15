import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import SourcesPage from "./pages/SourcesPage";
import SavedPage from "./pages/SavedPage";
import SearchPage from "./pages/SearchPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import RoleDashboard from "./pages/RoleDashboard";
import AdminPage from "./pages/AdminPage";
import EditorPage from "./pages/EditorPage";

function InnerApp() {
  const { user, initializing, hasRole } = useAuth();
  const [page, setPage] = useState("signin");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = (nextPage) => {
    if (!user && nextPage !== "signin" && nextPage !== "signup") {
      setPage("signin");
      return;
    }
    if (nextPage === "admin" && !hasRole(3)) {
      setPage("home");
      return;
    }
    if (nextPage === "editor" && !hasRole(2)) {
      setPage("home");
      return;
    }
    setPage(nextPage);
  };

  const handleSearch = (query) => {
    if (!user) {
      setPage("signin");
      return;
    }
    setSearchQuery(query);
    setPage("search");
  };

  if (initializing) {
    return (
      <div className="auth-page">
        <div className="auth-right" style={{ width: "100%" }}>
          <div className="auth-card">
            <div className="auth-card-header">
              <h1 className="auth-card-title">Checking session</h1>
              <p className="auth-card-sub">Please wait while NewsFlow verifies your login.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (page === "signup") {
      return <SignUpPage onNavigate={navigate} />;
    }
    return <SignInPage onNavigate={navigate} />;
  }

  const renderPage = () => {
    switch (page) {
      case "explore":
        return <ExplorePage />;
      case "sources":
        return <SourcesPage />;
      case "saved":
        return <SavedPage />;
      case "search":
        return <SearchPage query={searchQuery} />;
      case "admin":
        return hasRole(3) ? <AdminPage /> : <RoleDashboard onNavigate={navigate} />;
      case "editor":
        return hasRole(2) ? <EditorPage /> : <RoleDashboard onNavigate={navigate} />;
      default:
        return (
          <>
            <RoleDashboard onNavigate={navigate} />
            <HomePage onNavigate={navigate} />
          </>
        );
    }
  };

  return (
    <div className="app">
      <Navbar
        currentPage={page === "signin" || page === "signup" ? "home" : page}
        onNavigate={navigate}
        onSearch={handleSearch}
      />
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-logo">NewsFlow</span>
          <span className="footer-copy">2026 - Aggregating the world's stories</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <InnerApp />
      </AppProvider>
    </AuthProvider>
  );
}

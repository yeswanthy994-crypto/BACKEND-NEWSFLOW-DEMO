import { useAuth } from "../context/AuthContext";

export default function RoleDashboard({ onNavigate }) {
  const { user, menus } = useAuth();
  const roleCards = [
    { role: 1, title: "Reader", text: "Browse stories, save articles, and use semantic search.", action: "Explore", page: "explore" },
    { role: 2, title: "Editor", text: "Create and manage news articles in the Node.js MongoDB service.", action: "Open Editorial Desk", page: "editor" },
    { role: 3, title: "Admin", text: "Manage users, roles, and access from the Spring Boot RBAC service.", action: "Manage Users", page: "admin" },
  ].filter((card) => Number(user?.role || 1) >= card.role);

  return (
    <section className="role-panel">
      <div>
        <p className="eyebrow">Signed in as {user?.roleName}</p>
        <h1 className="page-title">Welcome, {user?.name}</h1>
        <p className="page-subtitle">Your dashboard changes according to the role returned by Spring Boot RBAC.</p>
      </div>

      <div className="role-menu-strip">
        {(menus || []).map((item) => <span key={item.id}>{item.label}</span>)}
      </div>

      <div className="role-grid">
        {roleCards.map((card) => (
          <article className="role-card" key={card.title}>
            <span className="role-number">Role {card.role}</span>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
            <button className="auth-submit-btn" onClick={() => onNavigate(card.page)}>{card.action}</button>
          </article>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { API_BASE_URL, useAuth } from "../context/AuthContext";

const blankUser = { name: "", phone: "", email: "", password: "", role: 1, status: 1 };

async function readJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.code === 500 || data.success === false) throw new Error(data.message || "Request failed");
  return data;
}

export default function AdminPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(blankUser);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadUsers = async () => {
    if (!token) return;
    const data = await fetch(`${API_BASE_URL}/auth/users/1/20`, { headers: { Token: token } }).then(readJson);
    setUsers(data.users || []);
  };

  useEffect(() => { loadUsers().catch((e) => setMessage(e.message)); }, [token]);

  const submit = async (e) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const path = editingId ? `/auth/users/${editingId}` : "/auth/users";
    try {
      const payload = { ...form, role: Number(form.role), status: Number(form.status) };
      await fetch(`${API_BASE_URL}${path}`, {
        method,
        headers: { "Content-Type": "application/json", Token: token },
        body: JSON.stringify(payload),
      }).then(readJson);
      setForm(blankUser);
      setEditingId(null);
      setMessage(editingId ? "User updated" : "User created");
      await loadUsers();
    } catch (e) {
      setMessage(e.message);
    }
  };

  const edit = (user) => {
    setEditingId(user.id);
    setForm({ name: user.name, phone: user.phone || "", email: user.email, password: "", role: user.role, status: user.status });
  };

  const remove = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/auth/users/${id}`, { method: "DELETE", headers: { Token: token } }).then(readJson);
      setMessage("User deleted");
      await loadUsers();
    } catch (e) {
      setMessage(e.message);
    }
  };

  return (
    <div className="page admin-page">
      <section className="section-header-block">
        <p className="eyebrow">Admin only</p>
        <h1 className="page-title">User Manager</h1>
        <p className="page-subtitle">Create users and assign Reader, Editor, or Admin roles.</p>
      </section>

      <form className="manager-form" onSubmit={submit}>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" required />
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" type="email" required />
        <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={editingId ? "New password optional" : "Password"} type="password" required={!editingId} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="1">Reader</option>
          <option value="2">Editor</option>
          <option value="3">Admin</option>
        </select>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </select>
        <button className="auth-submit-btn" type="submit">{editingId ? "Update User" : "Create User"}</button>
      </form>

      {message && <p className="manager-message">{message}</p>}

      <div className="manager-table">
        {users.map((user) => (
          <div className="manager-row" key={user.id}>
            <div><strong>{user.name}</strong><span>{user.email}</span></div>
            <span>{user.role === 3 ? "Admin" : user.role === 2 ? "Editor" : "Reader"}</span>
            <span>{user.status === 1 ? "Active" : "Inactive"}</span>
            <button onClick={() => edit(user)}>Edit</button>
            <button className="danger" onClick={() => remove(user.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

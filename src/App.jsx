import { useState } from 'react'
import './App.css'

const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'Editor', status: 'Active' },
  { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'Admin', status: 'Active' },
]

const menuItems = [
  { icon: '📊', label: 'Dashboard', active: true },
  { icon: '👥', label: 'Users' },
  { icon: '📦', label: 'Products' },
  { icon: '📝', label: 'Orders' },
  { icon: '📈', label: 'Reports' },
  { icon: '⚙️', label: 'Settings' },
]

export default function App() {
  const [activeMenu, setActiveMenu] = useState('Dashboard')
  const [search, setSearch] = useState('')

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <div className="admin-logo">⚡ AdminPanel</div>
        <nav>
          {menuItems.map((m) => (
            <button
              key={m.label}
              className={activeMenu === m.label ? 'active' : ''}
              onClick={() => setActiveMenu(m.label)}
            >
              {m.icon} {m.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <h1>{activeMenu}</h1>
          <div className="admin-user">
            <span>Admin User</span>
            <div className="avatar">A</div>
          </div>
        </header>

        <div className="admin-stats">
          <div className="stat"><span>Total Users</span><strong>5,284</strong></div>
          <div className="stat"><span>Active Today</span><strong>1,847</strong></div>
          <div className="stat"><span>Revenue</span><strong>$92,481</strong></div>
          <div className="stat"><span>Pending</span><strong>23</strong></div>
        </div>

        <div className="admin-content">
          <div className="toolbar">
            <input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="add-btn">+ Add User</button>
          </div>

          <table className="admin-table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className={`role ${u.role.toLowerCase()}`}>{u.role}</span></td>
                  <td><span className={`status ${u.status.toLowerCase()}`}>{u.status}</span></td>
                  <td>
                    <button className="action edit">Edit</button>
                    <button className="action delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// client/src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('');
    const [editingUser, setEditingUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        fetch('/api/users')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error('Lỗi khi lấy người dùng:', err));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingUser) {
            fetch(`/api/users/${editingUser.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, role }),
            })
                .then(res => res.json())
                .then(() => {
                    fetchUsers();
                    resetForm();
                })
                .catch(err => console.error('Lỗi khi cập nhật:', err));
            return;
        }

        fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, role }),
        })
            .then(res => res.json())
            .then(() => {
                fetchUsers();
                resetForm();
            })
            .catch(err => console.error('Lỗi khi thêm người dùng:', err));
    };

    const resetForm = () => {
        setName('');
        setEmail('');
        setRole('');
        setEditingUser(null);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = (userId) => {
        if (window.confirm('Bạn có chắc muốn xóa user này?')) {
            fetch(`/api/users/${userId}`, { method: 'DELETE' })
                .then(() => fetchUsers())
                .catch(err => console.error('Lỗi khi xóa:', err));
        }
    };

    return (
        <div className="app">
            <nav className="navbar">
                <div className="brand">
                    <span className="brand-logo">CT</span>
                    Cong Thanh DevOps 2027
                </div>
                <a className="nav-link" href="/">Trang chủ</a>
            </nav>

            <main className="container">
                <header className="page-header">
                    <h1>Quản lý người dùng</h1>
                    <p>{users.length} người dùng</p>
                </header>

                <form className="card form" onSubmit={handleSubmit}>
                    <h2>{editingUser ? 'Sửa người dùng' : 'Thêm người dùng mới'}</h2>
                    <div className="form-grid">
                        <input
                            type="text"
                            placeholder="Tên người dùng"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <select value={role} onChange={(e) => setRole(e.target.value)} required>
                            <option value="">Chọn vai trò</option>
                            <option value="Admin">Quản trị viên</option>
                            <option value="User">Người dùng</option>
                        </select>
                    </div>
                    <div className="form-actions">
                        {editingUser && (
                            <button type="button" className="btn btn-ghost" onClick={resetForm}>
                                Hủy
                            </button>
                        )}
                        <button type="submit" className="btn btn-primary">
                            {editingUser ? 'Cập nhật' : 'Thêm người dùng'}
                        </button>
                    </div>
                </form>

                <div className="card">
                    {users.length === 0 ? (
                        <p className="empty">Chưa có người dùng nào.</p>
                    ) : (
                        <ul className="user-list">
                            {users.map(user => (
                                <li key={user.id} className={`user-item ${editingUser?.id === user.id ? 'active' : ''}`}>
                                    <div className="avatar">{user.name?.charAt(0).toUpperCase()}</div>
                                    <div className="user-info">
                                        <strong>{user.name}</strong>
                                        <span>{user.email}</span>
                                    </div>
                                    <span className={`badge ${user.role === 'Admin' ? 'badge-admin' : ''}`}>
                                        {user.role}
                                    </span>
                                    <div className="actions">
                                        <button className="btn btn-sm" onClick={() => handleEdit(user)}>Sửa</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user.id)}>Xóa</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;

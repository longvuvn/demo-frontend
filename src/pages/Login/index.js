import React, { useState } from 'react'
import useAuth from '../../hooks/auth/useAuth'
import { useNavigate } from 'react-router-dom';
import './style.css'

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const ok = await login({ username, password });
      if (ok) {
        navigate('/dashboard');
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không đúng');
      }
    } catch (err) {
      setError('Lỗi khi đăng nhập');
    } finally {
      setLoading(false);
    }
  };
    return (
        <div className="login_page">
        <h2>Đăng nhập</h2>

        <form onSubmit={handleSubmit} className="login_form">
            <label>
            Tên đăng nhập
            <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                type="text"
                name="username"
            />
            </label>

            <label>
            Mật khẩu
            <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type="password"
                name="password"
            />
            </label>

            <button type="submit" disabled={loading}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
            {error && <div>{error}</div>}
        </form>
        </div>
  );
}

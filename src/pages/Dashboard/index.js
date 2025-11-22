import React from 'react'
import useAuth from '../../hooks/auth/useAuth'

export default function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <div>
            <h2>Hello {user?.username}</h2>
            <button onClick={logout}>Đăng Xuất</button>
        </div>
    )
}

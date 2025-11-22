import React from 'react'
import useAuth from '../../hooks/auth/useAuth'
import { Navigate} from 'react-router-dom'
export default function PrivateRoute({ children, allowedRoles }) {
    const {user } = useAuth();

    if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
        return (
        <div style={{ maxWidth: 720, margin: '2rem auto', padding: 20 }}>
            <h3>Bạn không có quyền truy cập</h3>
            <p>Tài khoản của bạn không đủ quyền để xem trang này.</p>
        </div>
        )
    }
    return user ? children : <Navigate to="/login" replace />
}

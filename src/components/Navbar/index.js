import Reacts from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './style.css'
import useAuth from '../../hooks/auth/useAuth';
export default function Navbar() {
    const {isAuthenticated} = useAuth();
    const navigate = useNavigate()

    const protect = (e, to) => {
        if (!isAuthenticated) {
        e.preventDefault()
        navigate('/login', { state: { from: to } })
        }
    }
    return (
    <nav className='nav'>
      <div className='nav_container'>
        <Link to="/home" className='nav_link' onClick={(e) => protect(e, '/home')}>
          Home Page
        </Link>
        <Link to="/contact" className='nav_link' onClick={(e) => protect(e, '/contact')}>
          Contact Page
        </Link>
      </div>
    </nav>
  )
}

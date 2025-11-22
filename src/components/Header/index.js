import React from 'react'
import useTheme from '../../hooks/theme/useTheme'
import './style.css'
export default function Header({ title }) {
    const { theme, toggleTheme } = useTheme();
    return (
        <header className={`header ${theme}`}>
            <h2>{title}</h2>
            <button onClick={toggleTheme}>
                Chuyen sang {theme === 'light' ? "Dark mode" : "Light mode"}
            </button>
        </header>
    )
}

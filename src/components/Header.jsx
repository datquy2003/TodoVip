import React from 'react'
export default function Header({ theme, onToggleTheme }){
  return (<header className="container">
    <h1>My Todos</h1>
    <button className="theme-btn" aria-label="Đổi giao diện" onClick={onToggleTheme}>
      <span className="theme-icon">{theme==='dark'?'☀️':'🌙'}</span>
      <span className="theme-text">{theme==='dark'?'Light':'Dark'}</span>
    </button>
  </header>)
}
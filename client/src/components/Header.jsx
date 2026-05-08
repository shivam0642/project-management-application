import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header(){
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  return (
    <header className="app-header" role="banner">
      <Link className="brand" to="/" aria-label="Project Manager home">Project Manager</Link>
      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/projects">Projects</NavLink>
      </nav>
      <div className="user">
        {user ? <><span className="user-name">{user.name}</span><button type="button" onClick={logout}>Sign out</button></> : <Link to="/login">Sign in</Link>}
      </div>
    </header>
  )
}

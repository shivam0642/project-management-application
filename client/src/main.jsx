import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import './styles.css'
import Header from './components/Header'

function App(){
  const token = localStorage.getItem('token')
  return (
    <BrowserRouter>
      <a className="skip-link" href="#app-main">Skip to content</a>
      {token && <Header />}
      <main id="app-main" style={{paddingTop: token ? 84 : 0}}>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/" element={token ? <Dashboard/> : <Navigate to="/login" />} />
          <Route path="/projects" element={token ? <Projects/> : <Navigate to="/login" />} />
          <Route path="/projects/:id" element={token ? <ProjectDetail/> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)

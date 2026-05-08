import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import Loader from '../components/Loader'

export default function Dashboard(){
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  useEffect(()=>{
    api.get('/projects').then(r=>setProjects(r.data)).catch(()=>{}).finally(()=>setLoading(false))
  },[])

  return (
    <div className="container">
      <header>
        <h1>Dashboard</h1>
      </header>
      <main>
        <section className="card" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)'}}>
          <h3 style={{marginBottom: 8}}>Welcome back, {user?.name}!</h3>
          <p>You're managing <span style={{color: '#60a5fa', fontWeight: 600}}>{projects.length}</span> project{projects.length !== 1 ? 's' : ''} total</p>
        </section>

        {projects.length > 0 && (
          <section className="card" style={{marginTop: 20}}>
            <h3>Recent Projects</h3>
            {loading ? (
              <Loader/>
            ) : (
              <div style={{display: 'grid', gap: 12, marginTop: 12}}>
                {projects.slice(0, 5).map(p=> (
                  <Link 
                    key={p._id} 
                    to={`/projects/${p._id}`}
                    style={{
                      padding: 14,
                      background: 'rgba(59, 130, 246, 0.05)',
                      border: '1px solid rgba(59, 130, 246, 0.15)',
                      borderRadius: 8,
                      color: '#60a5fa',
                      textDecoration: 'none',
                      fontSize: 14,
                      fontWeight: 500,
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                      e.target.style.borderColor = 'rgba(59, 130, 246, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(59, 130, 246, 0.05)';
                      e.target.style.borderColor = 'rgba(59, 130, 246, 0.15)';
                    }}
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {!loading && projects.length === 0 && (
          <section className="card" style={{marginTop: 20, textAlign: 'center', padding: 40}}>
            <h3 style={{color: '#cbd5e1', marginBottom: 12}}>No projects yet</h3>
            <p>Get started by creating your first project</p>
            <Link to="/projects"><button style={{marginTop: 12}}>Create Project</button></Link>
          </section>
        )}

        <section className="card" style={{marginTop: 20}}>
          <h3>Quick Actions</h3>
          <div style={{display: 'flex', gap: 12, marginTop: 12}}>
            <Link to="/projects" style={{textDecoration: 'none'}}><button>View All Projects</button></Link>
          </div>
        </section>
      </main>
    </div>
  )
}

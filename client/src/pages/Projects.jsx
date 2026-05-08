import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import ProjectForm from '../components/ProjectForm'
import Loader from '../components/Loader'

export default function Projects(){
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    setError(null)
    setLoading(true)
    try{
      const r = await api.get('/projects')
      setProjects(r.data)
    }catch(err){
      setError('Failed to load projects')
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{ load() },[])

  return (
    <div className="container">
      <header>
        <h1>Projects</h1>
        <a href="/">Dashboard</a>
      </header>
      <main>
        <section className="card">
          <h3>Create Project</h3>
          <ProjectForm onCreated={load} />
        </section>

        <section className="card" style={{marginTop:12}}>
          <h3>Your Projects</h3>
          {loading ? <Loader/> : error ? <div className="error">{error}</div> : (
            <ul>
              {projects.map(p=> (
                <li key={p._id}><Link to={`/projects/${p._id}`}>{p.title}</Link></li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}

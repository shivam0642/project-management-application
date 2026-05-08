import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Loader from '../components/Loader'
import TaskForm from '../components/TaskForm'
import TaskItem from '../components/TaskItem'
import ProjectEditForm from '../components/ProjectEditForm'

export default function ProjectDetail(){
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(false)
  const navigate = useNavigate()

  const load = async () => {
    setError(null)
    setLoading(true)
    try{
      const [pRes, tRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks/project/${id}`)
      ])
      setProject(pRes.data)
      setTasks(tRes.data)
    }catch(err){
      setError('Failed to load project')
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ load() },[id])

  if (loading) return <div className="container"><Loader/></div>
  if (error) return <div className="container"><div className="error">{error}</div></div>

  return (
    <div className="container">
      <header>
        <h1>{project.title}</h1>
        <a href="/projects">Back</a>
      </header>
      <main>
        <p>{project.description}</p>
        <section className="card">
          <h3>
            {editing ? 'Edit Project' : 'Project'}
            <div style={{float:'right'}}>
              {!editing && <button onClick={()=>setEditing(true)}>Edit</button>}
              {project?.owner && (JSON.parse(localStorage.getItem('user') || 'null')?.id === project.owner._id) && (
                <button onClick={async ()=>{
                  if (!confirm('Delete this project?')) return
                  try{
                    await api.delete(`/projects/${id}`)
                    navigate('/projects')
                  }catch(err){ }
                }} style={{marginLeft:8,color:'#a00'}}>Delete</button>
              )}
            </div>
          </h3>
          {editing ? (
            <ProjectEditForm project={project} onSaved={(p)=>{ setProject(p); setEditing(false); }} onCancel={()=>setEditing(false)} />
          ) : (
            <>
              <p>{project.description}</p>
            </>
          )}
        </section>

        <section className="card" style={{marginTop:12}}>
          <h3>Create Task</h3>
          <TaskForm projectId={id} onCreated={load} />
        </section>

        <section style={{marginTop:12}}>
          <h3>Tasks</h3>
          {tasks.length === 0 ? <div>No tasks</div> : (
            <div>
              {tasks.map(t=> <TaskItem key={t._id} task={t} onUpdated={load} />)}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

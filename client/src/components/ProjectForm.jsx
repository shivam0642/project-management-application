import React, { useState } from 'react'
import api from '../services/api'
import Loader from './Loader'

export default function ProjectForm({ onCreated }){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!title) return setError('Title is required')
    setLoading(true)
    try{
      await api.post('/projects', { title, description })
      setTitle('')
      setDescription('')
      if (onCreated) onCreated()
    }catch(err){
      setError(err.response?.data?.message || 'Create failed')
    }finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit}>
      {error && <div className="error">{error}</div>}
      <label htmlFor="project-title">Project Title</label>
      <input 
        id="project-title"
        placeholder="My new project"
        value={title} 
        onChange={e=>setTitle(e.target.value)} 
        disabled={loading}
      />
      <label htmlFor="project-desc">Description (Optional)</label>
      <textarea 
        id="project-desc"
        placeholder="Add a description..."
        value={description} 
        onChange={e=>setDescription(e.target.value)} 
        disabled={loading}
        style={{minHeight: 80}}
      />
      <button type="submit" disabled={loading}>{loading ? <Loader small/> : 'Create Project'}</button>
    </form>
  )
}

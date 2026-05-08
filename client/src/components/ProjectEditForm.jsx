import React, { useState } from 'react'
import api from '../services/api'
import Loader from './Loader'

export default function ProjectEditForm({ project, onSaved, onCancel }){
  const [title, setTitle] = useState(project.title || '')
  const [description, setDescription] = useState(project.description || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!title) return setError('Title is required')
    setLoading(true)
    try{
      const res = await api.put(`/projects/${project._id}`, { title, description })
      if (onSaved) onSaved(res.data)
    }catch(err){
      setError(err.response?.data?.message || 'Save failed')
    }finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit}>
      {error && <div className="error">{error}</div>}
      <label>Title</label>
      <input value={title} onChange={e=>setTitle(e.target.value)} />
      <label>Description</label>
      <input value={description} onChange={e=>setDescription(e.target.value)} />
      <div style={{display:'flex', gap:8}}>
        <button disabled={loading}>{loading ? <Loader small/> : 'Save'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

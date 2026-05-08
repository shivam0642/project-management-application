import React, { useState } from 'react'
import api from '../services/api'
import Loader from './Loader'

export default function TaskForm({ projectId, onCreated }){
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!title) return setError('Title is required')
    setLoading(true)
    try{
      await api.post('/tasks', { title, project: projectId, dueDate })
      setTitle('')
      setDueDate('')
      if (onCreated) onCreated()
    }catch(err){
      setError(err.response?.data?.message || 'Create failed')
    }finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit}>
      {error && <div className="error">{error}</div>}
      <label>Title</label>
      <input value={title} onChange={e=>setTitle(e.target.value)} />
      <label>Due date</label>
      <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      <button disabled={loading}>{loading ? <Loader small/> : 'Add Task'}</button>
    </form>
  )
}

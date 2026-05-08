import React, { useState } from 'react'
import api from '../services/api'
import Loader from './Loader'

export default function TaskItem({ task, onUpdated }){
  const [loading, setLoading] = useState(false)

  const setStatus = async (status) => {
    if (status === task.status) return
    setLoading(true)
    try{
      await api.put(`/tasks/${task._id}`, { status })
      if (onUpdated) onUpdated()
    }catch(err){
      // silent
    }finally{ setLoading(false) }
  }

  const remove = async () => {
    if (!confirm('Delete this task?')) return
    setLoading(true)
    try{
      await api.delete(`/tasks/${task._id}`)
      if (onUpdated) onUpdated()
    }catch(err){
      // silent
    }finally{ setLoading(false) }
  }

  return (
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'6px 0'}}>
      <div>
        <div style={{fontWeight:600}}>{task.title}</div>
        <div style={{fontSize:12, color:'#666'}}>{task.assignee?.name || 'Unassigned'}</div>
      </div>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <span style={{fontSize:13}}>{task.status}</span>
        <div>
          <button onClick={()=>setStatus('todo')} disabled={loading}>todo</button>
          <button onClick={()=>setStatus('in-progress')} disabled={loading}>in-progress</button>
          <button onClick={()=>setStatus('done')} disabled={loading}>done</button>
          <button onClick={remove} disabled={loading} style={{marginLeft:8,color:'#a00'}}>Delete</button>
        </div>
        {loading && <Loader small />}
      </div>
    </div>
  )
}

import React, { useState } from 'react'
import api from '../services/api'
import Loader from '../components/Loader'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!email || !password) return setError('Email and password are required')
    setLoading(true)
    try{
      const res = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      window.location.href = '/'
    }catch(err){
      setError(err.response?.data?.message || 'Login failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="center" style={{background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'}}>
      <div className="card" style={{width: 440, maxWidth: '100%'}}>
        <div style={{textAlign: 'center', marginBottom: 32}}>
          <div style={{fontSize: 32, fontWeight: 700, color: '#60a5fa', marginBottom: 12, letterSpacing: '-0.5px'}}>
            Project Manager
          </div>
          <p style={{margin: 0, color: '#cbd5e1', fontSize: 15, fontWeight: 500}}>
            Sign in to manage your projects
          </p>
        </div>
        
        {error && <div className="error">{error}</div>}
        
        <form onSubmit={submit}>
          <label htmlFor="email">Email Address</label>
          <input 
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            disabled={loading}
          />
          
          <label htmlFor="password">Password</label>
          <input 
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            disabled={loading}
          />
          
          <button type="submit" disabled={loading} style={{width: '100%', marginTop: 20, marginRight: 0}}>
            {loading ? <Loader small/> : 'Sign In'}
          </button>
        </form>
        
        <div style={{
          marginTop: 24, 
          padding: 16, 
          background: 'rgba(59, 130, 246, 0.08)', 
          border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: 8, 
          fontSize: 13, 
          color: '#cbd5e1',
          lineHeight: 1.7
        }}>
          <div style={{fontWeight: 600, color: '#60a5fa', marginBottom: 8}}>Demo Credentials:</div>
          <div>Email: <span style={{fontFamily: 'monospace', color: '#e0e7ff'}}>admin@example.com</span></div>
          <div>Password: <span style={{fontFamily: 'monospace', color: '#e0e7ff'}}>password</span></div>
        </div>
      </div>
    </div>
  )
}


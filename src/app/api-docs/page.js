'use client'

import { useEffect, useState } from 'react'

export default function SwaggerUI() {
  const [spec, setSpec] = useState(null)

  useEffect(() => {
    fetch('/api/swagger')
      .then(res => res.json())
      .then(data => setSpec(data))
  }, [])

  if (!spec) return <div style={{ padding: '2rem' }}>Loading...</div>

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>API Documentation</h1>
      <div style={{ 
        marginTop: '2rem',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '1.5rem',
        background: '#f9fafb'
      }}>
        <h2>{spec.info.title}</h2>
        <p>{spec.info.description}</p>
        <p><strong>Version:</strong> {spec.info.version}</p>
        
        <div style={{ marginTop: '2rem' }}>
          <h3>Endpoints</h3>
          {Object.entries(spec.paths).map(([path, methods]) => (
            <div key={path} style={{ 
              marginTop: '1rem',
              padding: '1rem',
              background: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '4px'
            }}>
              <h4 style={{ margin: '0' }}>{path}</h4>
              {Object.entries(methods).map(([method, details]) => (
                <div key={method} style={{ marginTop: '0.5rem' }}>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem',
                    background: method === 'get' ? '#10b981' : '#3b82f6',
                    color: '#fff',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginRight: '0.5rem'
                  }}>
                    {method}
                  </span>
                  <span>{details.summary}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
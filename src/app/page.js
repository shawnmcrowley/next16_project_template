//app/page.js
 
'use client'

import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', background: 'white', borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', overflow: 'hidden' }}>
        
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, #000 0%, #333 100%)', color: 'white', padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
          <h1 style={{ margin: '0', fontSize: '2.5rem' }}>Next.js 16 PWA Template</h1>
          <p style={{ margin: '1rem 0 0', opacity: 0.9 }}>PWA • Swagger UI • Logging • Production Ready</p>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', borderBottom: '2px solid #e5e7eb', background: '#f9fafb' }}>
          {['overview', 'structure', 'features', 'api'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                padding: '1rem',
                border: 'none',
                background: activeTab === tab ? 'white' : 'transparent',
                borderBottom: activeTab === tab ? '3px solid #667eea' : 'none',
                cursor: 'pointer',
                fontWeight: activeTab === tab ? 'bold' : 'normal',
                textTransform: 'capitalize',
                fontSize: '1rem'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ padding: '2rem' }}>
          {activeTab === 'overview' && (
            <div>
              <h2 style={{ marginTop: 0 }}>🎉 Welcome to Your Next.js 16 Template!</h2>
              <p style={{ fontSize: '1.125rem', color: '#666', lineHeight: '1.8' }}>
                This template is now running successfully! You have a production-ready Next.js 16 application with PWA support, 
                automatic API documentation, structured logging, and custom error pages.
              </p>

              <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0fdf4', border: '2px solid #86efac', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 1rem', color: '#166534' }}>✅ Quick Links</h3>
                <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#166534' }}>
                  <li><a href="/api-docs" style={{ color: '#166534', fontWeight: 'bold' }}>API Documentation (Swagger UI)</a></li>
                  <li><a href="/api/health" style={{ color: '#166534', fontWeight: 'bold' }}>Health Check Endpoint</a></li>
                  <li><a href="/api/users" style={{ color: '#166534', fontWeight: 'bold' }}>Users API Example</a></li>
                  <li><a href="/generator" style={{ color: '#166534', fontWeight: 'bold' }}>Template Generator</a></li>                  
                </ul>
              </div>

              <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#fef3c7', border: '2px solid #fbbf24', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 1rem', color: '#92400e' }}>🚀 Next Steps</h3>
                <ol style={{ margin: 0, paddingLeft: '1.5rem', color: '#78350f', lineHeight: '2' }}>
                  <li>Explore the project structure in the "Structure" tab</li>
                  <li>Check out the built-in features in the "Features" tab</li>
                  <li>Test the API endpoints in the "API" tab</li>
                  <li>Customize the PWA manifest in <code style={{ background: '#fff', padding: '0.125rem 0.5rem', borderRadius: '3px' }}>public/manifest.json</code></li>
                  <li>Start building your application!</li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'structure' && (
            <div>
              <h2 style={{ marginTop: 0 }}>📁 Project Structure</h2>
              <div style={{ background: '#1f2937', color: '#f3f4f6', padding: '1.5rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.875rem', overflowX: 'auto' }}>
                <pre style={{ margin: 0 }}>{String.raw`my-nextjs-app/
├── app/
│   ├── api/              
│   │   ├── health/       
│   │   │   └── route.js     # Health check endpoint
│   │   ├── users/        
│   │   │   └── route.js     # Users CRUD example
│   │   └── swagger/      
│   │       └── route.js     # API spec generator
│   ├── api-docs/         
│   │   └── page.js          # Swagger UI interface
│   ├── layout.js            # Root layout with PWA
│   ├── page.js              # This home page!
│   ├── error.js             # Error boundary
│   └── not-found.js         # 404 page
├── lib/
│   ├── logger.js            # Optional logging utility
│   └── swagger.js           # Optional Swagger helpers
├── public/
│   ├── manifest.json        # PWA manifest
│   └── sw.js                # Service worker
├── next.config.js           # Next.js config
├── jsconfig.json            # Path aliases
└── package.json             # Dependencies`}</pre>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h3>🔑 Key Directories</h3>
                <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                  {[
                    { name: 'app/', desc: 'Next.js App Router - all pages and API routes' },
                    { name: 'app/api/', desc: 'API routes that become REST endpoints' },
                    { name: 'lib/', desc: 'Shared utilities and helper functions' },
                    { name: 'public/', desc: 'Static files served at root level' }
                  ].map(dir => (
                    <div key={dir.name} style={{ padding: '1rem', background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                      <code style={{ fontWeight: 'bold', color: '#667eea' }}>{dir.name}</code>
                      <p style={{ margin: '0.5rem 0 0', color: '#666' }}>{dir.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div>
              <h2 style={{ marginTop: 0 }}>✨ Built-in Features</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                {[
                  { icon: '📱', title: 'Progressive Web App', desc: 'Full PWA support with service workers, offline mode, and installability. Check public/manifest.json to customize.' },
                  { icon: '📚', title: 'Swagger UI', desc: 'Automatic API documentation generated from your routes. Visit /api-docs to see it in action.' },
                  { icon: '📝', title: 'Structured Logging', desc: 'JSON-formatted logs with timestamps and severity levels. Each API route includes inline logging.' },
                  { icon: '❌', title: 'Error Handling', desc: 'Custom error boundaries and 404 pages included. Try visiting /invalid-page to see it.' },
                  { icon: '⚡', title: 'Zero Config', desc: 'Works out of the box with no additional dependencies or configuration needed.' },
                  { icon: '🔒', title: 'Production Ready', desc: 'Optimized build configuration with SWC minification and React strict mode enabled.' }
                ].map(feature => (
                  <div key={feature.title} style={{ padding: '1.5rem', background: '#f9fafb', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{feature.icon}</div>
                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>{feature.title}</h3>
                    <p style={{ margin: 0, color: '#666', lineHeight: '1.6' }}>{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div>
              <h2 style={{ marginTop: 0 }}>🔌 API Endpoints</h2>
              <p style={{ color: '#666', marginBottom: '2rem' }}>
                Test these endpoints directly or view full documentation at <a href="/api-docs" style={{ color: '#667eea', fontWeight: 'bold' }}>/api-docs</a>
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { method: 'GET', path: '/api/health', desc: 'Health check endpoint - returns service status and uptime', color: '#10b981' },
                  { method: 'GET', path: '/api/users', desc: 'Get all users - returns a list of example users', color: '#10b981' },
                  { method: 'POST', path: '/api/users', desc: 'Create user - send JSON body with name and email', color: '#3b82f6' }
                ].map(endpoint => (
                  <div key={`${endpoint.method}-${endpoint.path}`} style={{ padding: '1.5rem', background: 'white', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                      <span style={{ 
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        background: endpoint.color,
                        color: 'white',
                        borderRadius: '4px',
                        fontSize: '0.875rem',
                        fontWeight: 'bold'
                      }}>
                        {endpoint.method}
                      </span>
                      <code style={{ fontSize: '1rem', fontWeight: 'bold' }}>{endpoint.path}</code>
                    </div>
                    <p style={{ margin: '0.5rem 0 1rem', color: '#666' }}>{endpoint.desc}</p>
                    <a 
                      href={endpoint.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        background: '#667eea',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontSize: '0.875rem'
                      }}
                    >
                      Test Endpoint →
                    </a>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#eff6ff', border: '2px solid #3b82f6', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 0.75rem', color: '#1e40af' }}>💡 Creating New Endpoints</h3>
                <p style={{ margin: 0, color: '#1e40af', lineHeight: '1.6' }}>
                  To create a new API endpoint, add a <code style={{ background: '#fff', padding: '0.125rem 0.5rem', borderRadius: '3px' }}>route.js</code> file 
                  in <code style={{ background: '#fff', padding: '0.125rem 0.5rem', borderRadius: '3px' }}>app/api/your-endpoint/</code>. 
                  Export async functions named GET, POST, PUT, DELETE, etc. They'll automatically become REST endpoints!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
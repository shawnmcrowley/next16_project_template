 export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Welcome to ${projectName}</h1>
      <p>Your Next.js 16 PWA is ready!</p>
      <ul>
        <li><a href="/api-docs">API Documentation (Swagger UI)</a></li>
        <li><a href="/api/health">Health Check API</a></li>
        <li><a href="/api/users">Users API Example</a></li>
      </ul>
    </main>
  )
}

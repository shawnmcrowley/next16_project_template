// Logger utility inline to avoid imports
function log(level, message, meta = {}) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...meta
  }
  console.log(JSON.stringify(logEntry))
}

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
]

export async function GET() {
  log('INFO', 'GET /api/users called')
  return Response.json({ users })
}

export async function POST(request) {
  try {
    const body = await request.json()
    log('INFO', 'POST /api/users called', { body })
    
    const newUser = {
      id: users.length + 1,
      ...body
    }
    
    users.push(newUser)
    return Response.json({ user: newUser }, { status: 201 })
  } catch (error) {
    log('ERROR', 'Error creating user', { error: error.message })
    return Response.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
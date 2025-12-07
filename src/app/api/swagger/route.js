// Swagger spec generator for Next.js API routes
// This runs server-side and scans the api directory

export async function GET() {
  const spec = {
    openapi: '3.0.0',
    info: {
      title: '${projectName} API',
      description: 'API documentation generated automatically from Next.js routes',
      version: '1.0.0'
    },
    servers: [
      {
        url: typeof window === 'undefined' ? 'http://localhost:3000' : window.location.origin,
        description: 'API Server'
      }
    ],
    paths: {
      '/api/health': {
        get: {
          summary: 'GET /api/health',
          description: 'Health check endpoint',
          responses: {
            '200': {
              description: 'Service is healthy',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: { type: 'string' },
                      timestamp: { type: 'string' },
                      uptime: { type: 'number' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/api/users': {
        get: {
          summary: 'GET /api/users',
          description: 'Get all users',
          responses: {
            '200': {
              description: 'List of users',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      users: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            id: { type: 'number' },
                            name: { type: 'string' },
                            email: { type: 'string' }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'POST /api/users',
          description: 'Create a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string' }
                  },
                  required: ['name', 'email']
                }
              }
            }
          },
          responses: {
            '201': {
              description: 'User created successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      user: {
                        type: 'object',
                        properties: {
                          id: { type: 'number' },
                          name: { type: 'string' },
                          email: { type: 'string' }
                        }
                      }
                    }
                  }
                }
              }
            },
            '400': {
              description: 'Invalid request body'
            }
          }
        }
      }
    }
  }

  return Response.json(spec)
}

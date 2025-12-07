// lib/swagger.js
// Swagger specification generator
// This file provides utilities for generating OpenAPI specs
// Note: In production, you would scan the file system server-side

export function createSwaggerSpec(projectName = 'API') {
  return {
    openapi: '3.0.0',
    info: {
      title: `${projectName} API`,
      description: 'API documentation generated automatically from Next.js routes',
      version: '1.0.0'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    paths: {}
  }
}

export function addEndpoint(spec, path, method, config) {
  if (!spec.paths[path]) {
    spec.paths[path] = {}
  }
  spec.paths[path][method.toLowerCase()] = config
  return spec
}
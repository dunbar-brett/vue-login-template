/**
 * Mock API server that stores users in data/users.json.
 * Replace this with your real API when ready.
 */
import fs from 'fs'
import path from 'path'
import http from 'http'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function readUsers() {
  ensureDataDir()
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2))
    return []
  }
  const raw = fs.readFileSync(USERS_FILE, 'utf-8')
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function writeUsers(users) {
  ensureDataDir()
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8')
}

function createToken() {
  return `tk_${Date.now()}_${Math.random().toString(36).slice(2)}`
}

const tokens = new Map() // token -> userId (in-memory for mock; use DB in production)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function runServer(port = 3001) {
  const server = http.createServer((req, res) => {
      const url = new URL(req.url || '', `http://localhost:${port}`)
      const method = req.method

      if (method === 'OPTIONS') {
        res.writeHead(204, corsHeaders)
        res.end()
        return
      }

      const send = (status, body) => {
        res.writeHead(status, { 'Content-Type': 'application/json', ...corsHeaders })
        res.end(JSON.stringify(body))
      }

      const sendError = (status, message) => {
        res.writeHead(status, { 'Content-Type': 'application/json', ...corsHeaders })
        res.end(JSON.stringify({ message }))
      }

      const bodyPromise =
        method === 'POST' && (url.pathname === '/api/auth/login' || url.pathname === '/api/auth/register')
          ? new Promise((resolve, reject) => {
              let data = ''
              req.on('data', (chunk) => (data += chunk))
              req.on('end', () => {
                try {
                  resolve(data ? JSON.parse(data) : {})
                } catch {
                  reject(new Error('Invalid JSON'))
                }
              })
              req.on('error', reject)
            })
          : Promise.resolve(null)

      if (url.pathname === '/api/auth/register' && method === 'POST') {
        bodyPromise
          .then((body) => {
            if (!body || !body.email || !body.password || !body.name) {
              return sendError(400, 'Email, password and name are required')
            }
            const users = readUsers()
            if (users.some((u) => u.email.toLowerCase() === body.email.toLowerCase())) {
              return sendError(409, 'Email already registered')
            }
            const user = {
              id: `user_${Date.now()}`,
              email: body.email,
              name: body.name,
              password: body.password,
              createdAt: new Date().toISOString(),
            }
            users.push(user)
            writeUsers(users)
            const token = createToken()
            tokens.set(token, user.id)
            send(201, {
              user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
              },
              token,
            })
          })
          .catch(() => sendError(400, 'Invalid request body'))
        return
      }

      if (url.pathname === '/api/auth/login' && method === 'POST') {
        bodyPromise
          .then((body) => {
            if (!body || !body.email || !body.password) {
              return sendError(400, 'Email and password are required')
            }
            const users = readUsers()
            const user = users.find(
              (u) =>
                u.email.toLowerCase() === body.email.toLowerCase() &&
                u.password === body.password
            )
            if (!user) {
              return sendError(401, 'Invalid email or password')
            }
            const token = createToken()
            tokens.set(token, user.id)
            send(200, {
              user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
              },
              token,
            })
          })
          .catch(() => sendError(400, 'Invalid request body'))
        return
      }

      if (url.pathname === '/api/auth/me' && method === 'GET') {
        const authHeader = req.headers.authorization
        const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null
        if (!token) return sendError(401, 'Unauthorized')
        const userId = tokens.get(token)
        if (!userId) return sendError(401, 'Invalid or expired token')
        const users = readUsers()
        const user = users.find((u) => u.id === userId)
        if (!user) return sendError(401, 'User not found')
        send(200, {
          id: user.id,
          email: user.email,
          name: user.name,
          createdAt: user.createdAt,
        })
        return
      }

      sendError(404, 'Not found')
    })

  server.listen(port, () => {
    console.log(`Mock API server running at http://localhost:${port}`)
    console.log(`User data is stored in: ${USERS_FILE}`)
  })
}

runServer(Number(process.env.PORT) || 3001)

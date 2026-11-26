
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import { errorHandler } from './middlewares/error.middleware.js'

import authRoutes from './routes/auth.routes.js'
import roomRoutes from './routes/room.routes.js'
import complaintRoutes from './routes/complaint.routes.js'
import visitorRoutes from './routes/visitor.routes.js'
import noticeRoutes from './routes/notice.routes.js'
import qrRoutes from './routes/qr.routes.js'
import analyticsRoutes from './routes/analytics.routes.js'
import messRoutes from './routes/mess.routes.js'
import feeRoutes from './routes/fee.routes.js'
import messageRoutes from './routes/message.routes.js'
import curfewRoutes from './routes/curfew.routes.js'
import roomRequestRoutes from './routes/roomRequest.routes.js'
import teacherRoutes from './routes/teacher.routes.js'

const app = express()

// Trust Proxy (Deployment)
app.set('trust proxy', 1)

// Allowed Frontend Origins
const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean)

// CORS Configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }

    return callback(new Error('Not allowed by CORS'))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}

app.use(cors(corsOptions))

// Body Parser
app.use(express.json({ limit: '16kb' }))
app.use(express.urlencoded({
  extended: true,
  limit: '16kb'
}))

// Cookie Parser
app.use(cookieParser())

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ ok: true })
})

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Hostel API Running!',
    timestamp: new Date().toISOString()
  })
})

// All Routes
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/rooms', roomRoutes)
app.use('/api/v1/complaints', complaintRoutes)
app.use('/api/v1/visitors', visitorRoutes)
app.use('/api/v1/notices', noticeRoutes)
app.use('/api/v1/qr', qrRoutes)
app.use('/api/v1/analytics', analyticsRoutes)
app.use('/api/v1/mess', messRoutes)
app.use('/api/v1/fees', feeRoutes)
app.use('/api/v1/messages', messageRoutes)
app.use('/api/v1/curfew', curfewRoutes)
app.use('/api/v1/room-requests', roomRequestRoutes)
app.use('/api/v1/teachers', teacherRoutes)

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found!`
  })
})

// Global Error Handler
app.use(errorHandler)

export { app }

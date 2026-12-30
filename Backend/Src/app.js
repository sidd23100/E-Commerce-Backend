import express from 'express'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(express.json())

export { app }

// =========================== ========================== //

// ================= Custom Error Middleware ============

import { errorMiddleware } from './Middleware/error.middleware.js'

app.use(errorMiddleware)



// ==============  User Routes ============== 

import { router } from './Routes/routes.js'

app.use('/api/v1.0/user', router)

// ================= Admin Route =============

import adminRoutes from './Admin/Routes/admin.routes.js'

app.use('/api/v1.0/admin', adminRoutes)



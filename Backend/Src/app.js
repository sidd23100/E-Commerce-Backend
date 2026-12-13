import express from 'express'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(express.json())

export { app }


import { router } from './Routes/user.routes.js'

app.use('/api/v1', router)
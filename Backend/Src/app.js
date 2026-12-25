import express from 'express'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(express.json())

export { app }


import { router } from './Routes/routes.js'
// import { errorMiddleware } from './Middleware/error.middleware.js'

// app.get('/test', (req, res)=> {
//     res.status(200).json(
//         {message : "testing successfully"}
//     )
// })

app.use('/api/v1', router)

// app.use(errorMiddleware)
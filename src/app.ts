import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import supplyRoutes from './routes/supply.routes.js'

const app = express()

//Middlewares
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.use('/api/supplies', supplyRoutes)

app.get('/health', (req, res) => res.status(200).send('OK'))

const PORT = Number(process.env.PORT) || 3000

app.listen(PORT, '0.0.0.0', () => console.log(`Store server running on port ${PORT}`))

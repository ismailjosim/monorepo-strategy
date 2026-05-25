import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
const app = express()
const port = process.env.PORT || 5000

app.get('/', (req, res) => {
	res.send('Hello, World!')
})

app.get('/health', (req, res) => {
	res.status(200).json({
		status: 'ok',
		timestamp: new Date().toISOString(),
		uptime: process.uptime(),
		memoryUsage: process.memoryUsage(),
	})
})

app.listen(port, () => {
	console.log(`Server is running on port ${port}`)
})

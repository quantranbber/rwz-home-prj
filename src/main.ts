import express, {Application} from 'express'
import {AppDataSource} from './configs/database.config'
import routes from './routes'

const app: Application = express()
const port: number = 3000

app.use(express.json())
app.use('/health', (_req, res) => res.send('success'))
app.use('/', routes)

AppDataSource.initialize()
	.then(() => {
		app.listen(port, () => {
			console.log(`Server running at http://localhost:${port}`)
		})
	})
	.catch(error => console.log('Database connection error:', error))

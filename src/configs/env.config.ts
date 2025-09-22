import * as dotenv from 'dotenv'

dotenv.config()

export const env = {
	APP: {
		ENV: process.env.APP_ENV || 'local',
		JWT_SECRET: process.env.JWT_SECRET,
	},
	DATABASE: {
		MYSQL: {
			HOST: process.env.POSTGRES_HOST || 'localhost',
			PORT: +process.env.POSTGRES_PORT || 3306,
			USER: process.env.DB_USERNAME || 'root',
			PASSWORD: process.env.DB_PASSWORD || 'root',
			NAME: process.env.DB_NAME || 'mydb',
		},
	},
}

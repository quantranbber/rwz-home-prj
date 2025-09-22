import entities from '@/typeorm/entities'
import {DataSource} from 'typeorm'
import {env} from './env.config'

export const AppDataSource = new DataSource({
	type: 'mysql',
	host: env.DATABASE.MYSQL.HOST,
	port: env.DATABASE.MYSQL.PORT,
	username: env.DATABASE.MYSQL.USER,
	password: env.DATABASE.MYSQL.PASSWORD,
	database: env.DATABASE.MYSQL.NAME,
	entities,
	synchronize: false,
	logging: env.APP.ENV === 'local',
	migrations: ['src/typeorm/migrations/**/*{.ts,.js}'],
})

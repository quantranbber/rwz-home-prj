import {AppDataSource} from '@/configs/database.config'
import {UserEntity} from '@/orm/entities/user.entity'
import moment from 'moment'
import {Repository} from 'typeorm'

export class UserRepository {
	private repository: Repository<UserEntity>

	constructor() {
		this.repository = AppDataSource.getRepository(UserEntity)
	}

	async getUserById(id: string) {
		return this.repository.findOneBy({id})
	}

	async getUserByUsername(username: string) {
		return this.repository.findOneBy({username})
	}

	async checkExistUsername(username: string) {
		return this.repository.existsBy({username})
	}

	async create(username: string, password: string) {
		return this.repository.save({username, password})
	}

	async saveVerificationCode(id: string, code: string) {
		await this.repository.update(
			{id},
			{
				verificationCode: code,
				verificationExpiredAt: moment().add(15, 'm').toDate(),
			},
		)
	}

	async changePassword(id: string, password: string) {
		await this.repository.update(
			{id},
			{password, verificationCode: null, verificationExpiredAt: null},
		)
	}
}

import {env} from '@/configs/env.config'
import {HttpStatusCode, ResponseMessage} from '@/constants/common.constant'
import {HandledException} from '@/models/handled.exception'
import {UserEntity} from '@/typeorm/entities/user.entity'
import {generateVerificationCode} from '@/utils/common.utils'
import * as bcrypt from 'bcrypt'
import * as jwt from 'jsonwebtoken'
import moment from 'moment'
import {UserRegistrationDto} from '../models/user.dto'
import {UserRepository} from '../repositories/user.repository'

export class UserService {
	private userRepository: UserRepository

	constructor() {
		this.userRepository = new UserRepository()
	}

	async getUserById(id: string): Promise<UserEntity | null> {
		const user = await this.userRepository.getUserById(id)
		user.password = undefined

		return user
	}

	async register(request: UserRegistrationDto) {
		const hashedPass = await this.hashPassword(request.password)

		const user = await this.userRepository.create(request.username, hashedPass)

		return {
			token: this.generateJwt(user),
		}
	}

	async forgotPassword(userId: string) {
		const verificationCode = generateVerificationCode()

		await this.userRepository.saveVerificationCode(userId, verificationCode)
	}

	async changePassword(
		userId: string,
		verificationCode: string,
		password: string,
	) {
		const user = await this.userRepository.getUserById(userId)
		if (
			verificationCode !== user.verificationCode ||
			moment(user.verificationExpiredAt).isBefore(new Date())
		) {
			throw new HandledException(
				HttpStatusCode.BAD_REQUEST,
				ResponseMessage.INVALID_VERIFICATION_CODE,
			)
		}
		const newPassword = await this.hashPassword(password)

		await this.userRepository.changePassword(userId, newPassword)
	}

	private async hashPassword(password: string) {
		try {
			const salt = await bcrypt.genSalt(10)

			return bcrypt.hash(password, salt)
		} catch (error) {
			throw new Error(`Error when hashing password: ${error}`)
		}
	}

	private generateJwt(payload: UserEntity): string {
		return jwt.sign(
			{id: payload.id, username: payload.username},
			env.APP.JWT_SECRET,
			{expiresIn: '1h'},
		)
	}
}

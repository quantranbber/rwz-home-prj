import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {HandledException} from '@/models/handled.exception'
import {
	comparePassword,
	generateJwt,
	generateVerificationCode,
	hashPassword,
} from '@/utils/common.utils'
import moment from 'moment'
import {UserRegistrationDto} from '../models/user.dto'
import {UserRepository} from '../repositories/user.repository'

export class UserService {
	private repository: UserRepository

	constructor() {
		this.repository = new UserRepository()
	}

	async login(username: string, password: string) {
		const user = await this.repository.getUserByUsername(username)
		if (!user) {
			throw new HandledException(
				HttpStatusCode.UNAUTHORIZED,
				ResponseMessage.UNAUTHORIZED,
			)
		}
		const isMatch = await comparePassword(password, user.password)
		if (!isMatch) {
			throw new HandledException(
				HttpStatusCode.UNAUTHORIZED,
				ResponseMessage.UNAUTHORIZED,
			)
		}

		return {
			token: generateJwt(user),
		}
	}

	async getUserById(id: string) {
		return this.repository.getUserById(id)
	}

	async register(request: UserRegistrationDto) {
		const isExists = await this.repository.checkExistUsername(request.username)
		if (isExists) {
			throw new HandledException(
				HttpStatusCode.BAD_REQUEST,
				ResponseMessage.USERNAME_ALREADY_EXISTS,
			)
		}
		const hashedPass = await hashPassword(request.password)

		const user = await this.repository.create(request.username, hashedPass)

		return {
			token: generateJwt(user),
		}
	}

	async forgotPassword(userId: string) {
		const verificationCode = generateVerificationCode()

		await this.repository.saveVerificationCode(userId, verificationCode)
	}

	async changePassword(
		userId: string,
		verificationCode: string,
		password: string,
	) {
		const user = await this.repository.getUserById(userId)
		if (
			verificationCode !== user.verificationCode ||
			moment(user.verificationExpiredAt).isBefore(new Date())
		) {
			throw new HandledException(
				HttpStatusCode.BAD_REQUEST,
				ResponseMessage.INVALID_VERIFICATION_CODE,
			)
		}
		const newPassword = await hashPassword(password)

		await this.repository.changePassword(userId, newPassword)
	}
}

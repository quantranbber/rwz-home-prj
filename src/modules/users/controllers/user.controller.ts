import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {AuthRequest} from '@/models/auth.request'
import {HandledException} from '@/models/handled.exception'
import {HttpResponse} from '@/models/response.dto'
import {Request, Response} from 'express'
import {UserService} from '../services/user.service'

export class UserController {
	private userService: UserService

	constructor() {
		this.userService = new UserService()
	}

	async getMe(req: AuthRequest, res: Response) {
		return res.json(
			new HttpResponse({
				message: ResponseMessage.SUCCESS,
				data: req.user,
			}).build(),
		)
	}

	async login(req: Request, res: Response) {
		try {
			const data = await this.userService.login(
				req.body.username,
				req.body.password,
			)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS, data}).build(),
			)
		} catch (err) {
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}

	async register(req: Request, res: Response) {
		try {
			const data = await this.userService.register(req.body)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS, data}).build(),
			)
		} catch (err) {
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}

	async getUserById(req: AuthRequest, res: Response) {
		try {
			const user = await this.userService.getUserById(req.user.id)

			return res.json(
				new HttpResponse({
					message: ResponseMessage.SUCCESS,
					data: user,
				}).build(),
			)
		} catch (err) {
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}))
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}

	async forgotPassword(req: AuthRequest, res: Response) {
		try {
			await this.userService.forgotPassword(req.user.id)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS}).build(),
			)
		} catch (err) {
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}

	async changePassword(req: AuthRequest, res: Response) {
		try {
			await this.userService.changePassword(
				req.user.id,
				req.body.verificationCode,
				req.body.password,
			)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS}).build(),
			)
		} catch (err) {
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}
}

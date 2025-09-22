import {HttpStatusCode, ResponseMessage} from '@/constants/common.constant'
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

	async getUserById(req: Request, res: Response): Promise<void> {
		try {
			const user = await this.userService.getUserById(req.params.id)

			if (!user) {
				res
					.json(HttpStatusCode.BAD_REQUEST)
					.json(new HttpResponse({message: ResponseMessage.NOT_FOUND}))
			}
			res.json(
				new HttpResponse({
					message: ResponseMessage.SUCCESS,
					data: user,
				}).build(),
			)
		} catch (err) {
			if (err instanceof HandledException) {
				res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}))
			}
			res
				.status(HttpStatusCode.INTERNAL_SERVER_ERROR)
				.json(
					new HttpResponse({message: ResponseMessage.INTERNAL_SERVER_ERROR}),
				)
		}
	}

	async register(req: Request, res: Response): Promise<void> {
		try {
			const data = await this.userService.register(req.body)

			res.json(new HttpResponse({message: ResponseMessage.SUCCESS, data}))
		} catch (err) {
			if (err instanceof HandledException) {
				res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}))
			}
			res
				.status(HttpStatusCode.INTERNAL_SERVER_ERROR)
				.json(
					new HttpResponse({message: ResponseMessage.INTERNAL_SERVER_ERROR}),
				)
		}
	}

	async forgotPassword(req: AuthRequest, res: Response): Promise<void> {
		try {
			await this.userService.forgotPassword(req.user.id)

			res.json(new HttpResponse({message: ResponseMessage.SUCCESS}))
		} catch (err) {
			if (err instanceof HandledException) {
				res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}))
			}
			res
				.status(HttpStatusCode.INTERNAL_SERVER_ERROR)
				.json(
					new HttpResponse({message: ResponseMessage.INTERNAL_SERVER_ERROR}),
				)
		}
	}

	async changePassword(req: AuthRequest, res: Response): Promise<void> {
		try {
			await this.userService.changePassword(
				req.user.id,
				req.body.verificationCode,
				req.body.password,
			)

			res.json(new HttpResponse({message: ResponseMessage.SUCCESS}))
		} catch (err) {
			if (err instanceof HandledException) {
				res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}))
			}
			res
				.status(HttpStatusCode.INTERNAL_SERVER_ERROR)
				.json(
					new HttpResponse({message: ResponseMessage.INTERNAL_SERVER_ERROR}),
				)
		}
	}
}

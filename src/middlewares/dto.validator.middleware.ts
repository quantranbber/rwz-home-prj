import {ResponseMessage} from '@/constants/common.constant'
import {HttpResponse} from '@/models/response.dto'
import {plainToInstance} from 'class-transformer'
import {ValidationError, validate} from 'class-validator'
import {NextFunction, Request, Response} from 'express'

export function validateDto(dtoClass: any) {
	return async (req: Request, res: Response, next: NextFunction) => {
		if (!req.body) {
			return res.status(400).json(
				new HttpResponse({
					message: ResponseMessage.VALIDATION_ERROR,
				}),
			)
		}
		const dto = plainToInstance(dtoClass, req.body)
		const errors = await validate(dto)

		if (errors.length > 0) {
			const errorMessages = errors.map((err: ValidationError) => ({
				property: err.property,
				errors: Object.values(err.constraints || {}),
			}))
			return res.status(400).json(
				new HttpResponse({
					message: ResponseMessage.VALIDATION_ERROR,
					data: errorMessages,
				}),
			)
		}

		req.body = dto
		next()
	}
}

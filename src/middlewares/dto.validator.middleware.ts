import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {HttpResponse} from '@/models/response.dto'
import {plainToInstance} from 'class-transformer'
import {ValidationError, validate} from 'class-validator'
import {NextFunction, Request, Response} from 'express'

export function validateDto(type: 'body' | 'query', dtoClass: any) {
	return async (req: Request, res: Response, next: NextFunction) => {
		let dto: any
		let errors: any[]
		switch (type) {
			case 'body':
				if (!req.body) {
					return res.status(HttpStatusCode.BAD_REQUEST).json(
						new HttpResponse({
							message: ResponseMessage.VALIDATION_ERROR,
						}).build(),
					)
				}
				dto = plainToInstance(dtoClass, req.body)
				errors = await validate(dto)

				if (errors.length > 0) {
					const errorMessages = errors.map((err: ValidationError) => ({
						property: err.property,
						errors: Object.values(err.constraints || {}),
					}))
					return res.status(HttpStatusCode.BAD_REQUEST).json(
						new HttpResponse({
							message: ResponseMessage.VALIDATION_ERROR,
							data: errorMessages,
						}).build(),
					)
				}

				req.body = dto
				break
			case 'query':
				dto = plainToInstance(dtoClass, req.query)
				errors = await validate(dto)

				if (errors.length > 0) {
					const errorMessages = errors.map((err: ValidationError) => ({
						property: err.property,
						errors: Object.values(err.constraints || {}),
					}))
					return res.status(HttpStatusCode.BAD_REQUEST).json(
						new HttpResponse({
							message: ResponseMessage.VALIDATION_ERROR,
							data: errorMessages,
						}).build(),
					)
				}

				break
		}

		next()
	}
}

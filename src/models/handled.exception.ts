import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'

export class HandledException extends Error {
	statusCode: HttpStatusCode
	message: ResponseMessage

	constructor(statusCode: HttpStatusCode, message: ResponseMessage) {
		super()
		this.statusCode = statusCode
		this.message = message
	}
}

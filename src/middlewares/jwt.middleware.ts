import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {AuthRequest} from '@/models/auth.request'
import {HttpResponse} from '@/models/response.dto'
import {decodeToken} from '@/utils/common.utils'
import {NextFunction, Request, Response} from 'express'

export function auth(req: Request, res: Response, next: NextFunction) {
	try {
		// biome-ignore lint/complexity/useLiteralKeys: <explanation>
		const authHeader = req.headers['authorization'] as string
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			return res
				.status(HttpStatusCode.UNAUTHORIZED)
				.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}).build())
		}

		const token = authHeader.split(' ')[1]
		if (!token) {
			return res
				.status(HttpStatusCode.UNAUTHORIZED)
				.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}).build())
		}

		const decoded = decodeToken(token)
		if (!decoded) {
			return res
				.status(HttpStatusCode.UNAUTHORIZED)
				.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}).build())
		}
		;(req as unknown as AuthRequest).user = decoded
		next()
	} catch (_error) {
		return res
			.status(HttpStatusCode.UNAUTHORIZED)
			.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}).build())
	}
}

import {env} from '@/configs/env.config'
import {ResponseMessage} from '@/constants/common.constant'
import {AuthRequest, JwtPayload} from '@/models/auth.request'
import {HttpResponse} from '@/models/response.dto'
import {NextFunction, Request, Response} from 'express'
import * as jwt from 'jsonwebtoken'

export function auth(req: Request, res: Response, next: NextFunction) {
	try {
		// biome-ignore lint/complexity/useLiteralKeys: <explanation>
		const authHeader = req.headers['authorization'] as string
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			return res
				.status(401)
				.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}))
		}

		const token = authHeader.split(' ')[1]
		if (!token) {
			return res
				.status(401)
				.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}))
		}

		const decoded = jwt.verify(token, env.APP.JWT_SECRET) as JwtPayload
		;(req as unknown as AuthRequest).user = decoded
		next()
	} catch (_error) {
		return res
			.status(401)
			.json(new HttpResponse({message: ResponseMessage.UNAUTHORIZED}))
	}
}

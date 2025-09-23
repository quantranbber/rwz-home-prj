import crypto from 'crypto'
import {env} from '@/configs/env.config'
import {UserEntity} from '@/orm/entities/user.entity'
import * as bcrypt from 'bcrypt'
import * as jwt from 'jsonwebtoken'
import type {StringValue} from 'ms'

export function generateVerificationCode(length = 4): string {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
	let result = ''
	const bytes = crypto.randomBytes(length)

	for (let i = 0; i < length; i++) {
		result += chars[bytes[i] % chars.length]
	}

	return result
}

export function generateJwt(payload: UserEntity): string {
	return jwt.sign(
		{id: payload.id, username: payload.username},
		env.APP.JWT_SECRET,
		{expiresIn: env.APP.JWT_EXPIRE_TIME as StringValue},
	)
}

export function decodeToken(token: string): UserEntity {
	let result: UserEntity
	try {
		result = jwt.verify(token, env.APP.JWT_SECRET) as UserEntity
	} catch (_err) {
		result = null
	}

	return result
}

export async function hashPassword(password: string): Promise<string> {
	const salt = await bcrypt.genSalt(10)

	return bcrypt.hash(password, salt)
}

export async function comparePassword(
	password: string,
	hashed: string,
): Promise<boolean> {
	return bcrypt.compare(password, hashed)
}

import crypto from 'crypto'

export function generateVerificationCode(length = 4): string {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
	let result = ''
	const bytes = crypto.randomBytes(length)

	for (let i = 0; i < length; i++) {
		result += chars[bytes[i] % chars.length]
	}

	return result
}

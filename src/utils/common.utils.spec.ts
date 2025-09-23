import {UserEntity} from '@/orm/entities/user.entity'
import {expect} from 'chai'
import {describe, it} from 'mocha'
import {
	decodeToken,
	generateJwt,
	generateVerificationCode,
} from './common.utils'

describe('CommonUtils', () => {
	describe('generateVerificationCode', () => {
		it('should return exact length', () => {
			const code = generateVerificationCode()
			expect(code.length === 4).to.be.true
		})
	})

	describe('generateJwt', () => {
		it('should generate new token when payload is valid', () => {
			const date = new Date()
			const mockUserEntity: UserEntity = {
				id: 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569',
				username: 'test',
				password:
					'$2b$10$Is7bK0.dYbZyp9.pqOfB2.3c9dAoFxdXdDEvcjqcVWrX0n4IR2V9a',
				createdAt: date,
				updatedAt: date,
				verificationCode: null,
				verificationExpiredAt: null,
			}
			const jwt = generateJwt(mockUserEntity)
			expect(jwt).to.not.null
		})
	})

	describe('decodeToken', () => {
		it('should decode jwt successful and return result equal to mock decoded', () => {
			const jwt =
				'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjlmODlhMjk3LWZmMTAtNGFhZC05MTBkLWY0NTYxYjY3OGY5YSIsInVzZXJuYW1lIjoiMTMyMyIsImlhdCI6MTc1ODYzMjA2MiwiZXhwIjoyMDAwMDAwMDAwMH0.HbExN7gVNhkL_RMPgzyBQ1GtdXjcny8jGVCmH-sYvsg'
			const mockDecoded = {
				id: '9f89a297-ff10-4aad-910d-f4561b678f9a',
				username: '1323',
			}
			const result = decodeToken(jwt)
			expect(result.username).to.equal(mockDecoded.username)
			expect(result.id).to.equal(mockDecoded.id)
		})

		it('should return null when token is invalid', () => {
			const jwt =
				'JhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjQ2NDIwYTYxLWIwYmItNGM1Yi1hNjgxLTI2ZTBmOWE4MTAxZiIsInVzZXJuYW1lIjoiMTMyMyIsImlhdCI6MTc1ODU2MTEzMiwiZXhwIjoxNzU4NTY0NzMyfQ.bfsIq_4k0hHYL1X0eZDn76Gi3SzTG2dcsWt4D6A_rpc'
			const result = decodeToken(jwt)
			expect(result).to.be.null
		})

		it('should return null when token has different secret', () => {
			const jwt =
				'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjQ2NDIwYTYxLWIwYmItNGM1Yi1hNjgxLTI2ZTBmOWE4MTAxZiIsInVzZXJuYW1lIjoiMTMyMyIsImlhdCI6MTc1ODU2MTEzMiwiZXhwIjoxNzU4NTY0NzMyfQ.mSuX2jXBKeFeqoXo_9bQpe6alefhSldL_CNOFROvRK4'
			const result = decodeToken(jwt)
			expect(result).to.be.null
		})
	})
})

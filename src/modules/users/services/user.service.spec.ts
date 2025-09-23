import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {HandledException} from '@/models/handled.exception'
import {errorAssertion} from '@/utils/unit-test.utils'
import {expect} from 'chai'
import {describe, it} from 'mocha'
import sinon from 'sinon'
import {UserService} from './user.service'

describe('UserService', () => {
	// const commonService: any = {};
	const repository: any = {}
	const mockUserEntity: any = {
		username: 'test',
		password: '$2b$10$Is7bK0.dYbZyp9.pqOfB2.3c9dAoFxdXdDEvcjqcVWrX0n4IR2V9a',
	}
	// const userRepository: any = {};

	repository.getUserByUsername = sinon.stub()
	//   repository.getUsers = sinon.stub();
	//   repository.getUserById = sinon.stub();
	// userRepository.getUserById = sinon.stub();

	const service: UserService = new UserService()

	describe('login()', () => {
		describe('login() successfull call', () => {
			it('returns token when orm return entity', done => {
				const request = {
					username: 'test',
					password: '123',
				}
				const mockEntityResult = mockUserEntity
				service.repository = {
					getUserByUsername: sinon.fake.resolves(mockEntityResult),
				} as any
				service
					.login(request.username, request.password)
					.then(response => {
						expect(response.token).to.be.not.null
						done()
					})
					.catch(error => done(error))
			})
		})

		describe('login() unsuccessfull call', () => {
			it('throws handled error when orm return null result', done => {
				const request = {
					username: 'test',
					password: '123',
				}
				const mockEntityResult = null
				service.repository = {
					getUserByUsername: sinon.fake.resolves(mockEntityResult),
				} as any
				service.login(request.username, request.password).catch(error => {
					done(
						errorAssertion(
							error,
							HandledException,
							HttpStatusCode.UNAUTHORIZED,
							ResponseMessage.UNAUTHORIZED,
						),
					)
				})
			})

			it('throws handled error when password does not match', done => {
				const request = {
					username: 'test',
					password: '1234',
				}
				const mockEntityResult = mockUserEntity
				service.repository = {
					getUserByUsername: sinon.fake.resolves(mockEntityResult),
				} as any
				service.login(request.username, request.password).catch(error => {
					done(
						errorAssertion(
							error,
							HandledException,
							HttpStatusCode.UNAUTHORIZED,
							ResponseMessage.UNAUTHORIZED,
						),
					)
				})
			})
		})
	})

	describe('getUserById()', () => {
		describe('getUserById() successfull call', () => {
			it('returns entity when orm return entity', done => {
				const id = 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569'
				const mockEntityResult = mockUserEntity
				service.repository = {
					getUserById: sinon.fake.resolves(mockEntityResult),
				} as any
				service
					.getUserById(id)
					.then(response => {
						expect(response).to.deep.equal(mockEntityResult)
						done()
					})
					.catch(error => done(error))
			})
		})
	})

	describe('register()', () => {
		describe('register() successfull call', () => {
			it('returns entity when orm return entity', done => {
				const request = {
					username: 'test',
					password: '123',
				}
				const mockEntityResult = mockUserEntity
				service.repository = {
					checkExistUsername: sinon.fake.resolves(false),
					create: sinon.fake.resolves(mockEntityResult),
				} as any
				service
					.register(request)
					.then(response => {
						expect(response.token).to.be.not.null
						done()
					})
					.catch(error => done(error))
			})
		})

		describe('register() unsuccessfull call', () => {
			it('throws handled error when orm check existed user', done => {
				const request = {
					username: 'test',
					password: '123',
				}
				service.repository = {
					checkExistUsername: sinon.fake.resolves(true),
				} as any
				service.register(request).catch(error => {
					done(
						errorAssertion(
							error,
							HandledException,
							HttpStatusCode.BAD_REQUEST,
							ResponseMessage.USERNAME_ALREADY_EXISTS,
						),
					)
				})
			})
		})
	})

	describe('forgotPassword()', () => {
		describe('forgotPassword() successfull call', () => {
			it('persist verification code success when repository return success', done => {
				const id = 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569'
				service.repository = {
					saveVerificationCode: sinon.fake.resolves(undefined),
				} as any
				service
					.forgotPassword(id)
					.then(response => {
						expect(response).to.not.throws
						done()
					})
					.catch(error => done(error))
			})
		})
	})

	describe('changePassword()', () => {
		describe('changePassword() successfull call', () => {
			it('change password success when verification code matchs', done => {
				const request = {
					userId: 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569',
					verificationCode: '1234',
					password: '1234',
				}
				const mockEntityResult = mockUserEntity
				mockEntityResult.verificationCode = '1234'
				mockEntityResult.verificationExpiredAt = '2099-10-23 11:00:00'
				service.repository = {
					getUserById: sinon.fake.resolves(mockEntityResult),
					changePassword: sinon.fake.resolves(undefined),
				} as any
				service
					.changePassword(
						request.userId,
						request.verificationCode,
						request.password,
					)
					.then(response => {
						expect(response).to.not.throws
						done()
					})
					.catch(error => done(error))
			})
		})
		describe('changePassword() unsuccessfull call', () => {
			it('throws error when verification code does not matchs', done => {
				const request = {
					userId: 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569',
					verificationCode: '4567',
					password: '4567',
				}
				const mockEntityResult = mockUserEntity
				mockEntityResult.verificationCode = '1234'
				mockEntityResult.verificationExpiredAt = '2099-10-23 11:00:00'
				service.repository = {
					getUserById: sinon.fake.resolves(mockEntityResult),
				} as any
				service
					.changePassword(
						request.userId,
						request.verificationCode,
						request.password,
					)
					.catch(error => {
						done(
							errorAssertion(
								error,
								HandledException,
								HttpStatusCode.BAD_REQUEST,
								ResponseMessage.INVALID_VERIFICATION_CODE,
							),
						)
					})
			})
			it('throws error when verification code expired', done => {
				const request = {
					userId: 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569',
					verificationCode: '1234',
					password: '4567',
				}
				const mockEntityResult = mockUserEntity
				mockEntityResult.verificationCode = '1234'
				mockEntityResult.verificationExpiredAt = '2001-10-23 11:00:00'
				service.repository = {
					getUserById: sinon.fake.resolves(mockEntityResult),
				} as any
				service
					.changePassword(
						request.userId,
						request.verificationCode,
						request.password,
					)
					.catch(error => {
						done(
							errorAssertion(
								error,
								HandledException,
								HttpStatusCode.BAD_REQUEST,
								ResponseMessage.INVALID_VERIFICATION_CODE,
							),
						)
					})
			})
		})
	})
})

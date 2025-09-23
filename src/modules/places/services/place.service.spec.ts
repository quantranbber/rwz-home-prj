import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {HandledException} from '@/models/handled.exception'
import {errorAssertion} from '@/utils/unit-test.utils'
import {expect} from 'chai'
import {describe, it} from 'mocha'
import sinon from 'sinon'
import {ListFavoritesDto, ListPlacesDto} from '../models/place.model'
import {PlaceService} from './place.service'

describe('PlaceService', () => {
	const uuid = 'ec91d41e-6e14-4aa2-abea-1e7e3c38c569'
	const mockPlaces = {
		totalItems: 1,
		items: [
			{
				id: uuid,
				name: 'Bệnh viện TW',
				distance: 1,
			},
		],
	}

	const service: PlaceService = new PlaceService()

	describe('listPlaces()', () => {
		describe('listPlaces() successfull call', () => {
			it('returns valid list places', done => {
				const dto: ListPlacesDto = {
					page: 0,
					limit: 10,
					lat: 21.009884451651843,
					long: 105.83266622588772,
				}
				service.repository = {
					listPlaces: sinon.fake.resolves(mockPlaces),
				} as any
				service
					.listPlaces(uuid, dto)
					.then(response => {
						expect(response).to.be.equal(mockPlaces)
						done()
					})
					.catch(error => done(error))
			})
		})
	})

	describe('listFavourites()', () => {
		describe('listFavourites() successfull call', () => {
			it('returns valid list places', done => {
				const dto: ListFavoritesDto = {
					page: 0,
					limit: 10,
				}
				service.repository = {
					listFavourites: sinon.fake.resolves(mockPlaces),
				} as any
				service
					.listFavourites(uuid, dto)
					.then(response => {
						expect(response).to.be.equal(mockPlaces)
						done()
					})
					.catch(error => done(error))
			})
		})
	})

	describe('favouritePlace()', () => {
		describe('favouritePlace() successfull call', () => {
			it('run success when validations passed', done => {
				const userId = uuid
				const placeId = uuid
				service.repository = {
					checkExistFavourite: sinon.fake.resolves(false),
					checkExistById: sinon.fake.resolves(true),
					saveFavourite: sinon.fake.resolves({id: uuid}),
				} as any
				service
					.favouritePlace(userId, placeId)
					.then(response => {
						expect(response).to.not.throws
						done()
					})
					.catch(error => done(error))
			})
		})

		describe('favouritePlace() unsuccessfull call', () => {
			it('throws handled error when place id not present in database', done => {
				const userId = uuid
				const placeId = uuid
				service.repository = {
					checkExistFavourite: sinon.fake.resolves(false),
					checkExistById: sinon.fake.resolves(false),
				} as any
				service.favouritePlace(userId, placeId).catch(error => {
					done(
						errorAssertion(
							error,
							HandledException,
							HttpStatusCode.BAD_REQUEST,
							ResponseMessage.INVALID_PLACE_ID,
						),
					)
				})
			})
			it('throws handled error when place already favourited', done => {
				const userId = uuid
				const placeId = uuid
				service.repository = {
					checkExistFavourite: sinon.fake.resolves(true),
					checkExistById: sinon.fake.resolves(true),
				} as any
				service.favouritePlace(userId, placeId).catch(error => {
					done(
						errorAssertion(
							error,
							HandledException,
							HttpStatusCode.BAD_REQUEST,
							ResponseMessage.PLACE_ALREADY_FAVOURITES,
						),
					)
				})
			})
		})
	})
})

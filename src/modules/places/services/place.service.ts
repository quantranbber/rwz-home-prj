import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {HandledException} from '@/models/handled.exception'
import {ListFavoritesDto, ListPlacesDto} from '../models/place.model'
import {PlaceRepository} from '../repositories/place.repository'

export class PlaceService {
	private repository: PlaceRepository

	constructor() {
		this.repository = new PlaceRepository()
	}

	async listPlaces(userId: string, dto: ListPlacesDto) {
		return this.repository.listPlaces(userId, dto)
	}

	async listFavourites(userId: string, dto: ListFavoritesDto) {
		return this.repository.listFavourites(userId, dto)
	}

	async favouritePlace(userId: string, placeId: string) {
		const [isFavourite, isExistedPlace] = await Promise.all([
			this.repository.checkExistFavourite(userId, placeId),
			this.repository.checkExistById(placeId),
		])

		if (!isExistedPlace) {
			throw new HandledException(
				HttpStatusCode.BAD_REQUEST,
				ResponseMessage.INVALID_PLACE_ID,
			)
		}

		if (isFavourite) {
			throw new HandledException(
				HttpStatusCode.BAD_REQUEST,
				ResponseMessage.PLACE_ALREADY_FAVOURITES,
			)
		}

		return this.repository.saveFavourite(userId, placeId)
	}
}

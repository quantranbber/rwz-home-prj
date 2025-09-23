import {HttpStatusCode, ResponseMessage} from '@/enums/common.enum'
import {AuthRequest} from '@/models/auth.request'
import {HandledException} from '@/models/handled.exception'
import {HttpResponse} from '@/models/response.dto'
import {plainToInstance} from 'class-transformer'
import {Response} from 'express'
import {ListFavoritesDto, ListPlacesDto} from '../models/place.model'
import {PlaceService} from '../services/place.service'

export class PlaceController {
	private placeService: PlaceService

	constructor() {
		this.placeService = new PlaceService()
	}

	async listPlaces(req: AuthRequest, res: Response) {
		try {
			const data = await this.placeService.listPlaces(
				req.user.id,
				plainToInstance(ListPlacesDto, req.query),
			)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS, data}).build(),
			)
		} catch (err) {
			console.log(err)
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}

	async listFavourites(req: AuthRequest, res: Response) {
		try {
			const data = await this.placeService.listFavourites(
				req.user.id,
				plainToInstance(ListFavoritesDto, req.query),
			)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS, data}).build(),
			)
		} catch (err) {
			console.log(err)
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}

	async favouritePlace(req: AuthRequest, res: Response) {
		try {
			const data = await this.placeService.favouritePlace(
				req.user.id,
				req.params.id,
			)

			return res.json(
				new HttpResponse({message: ResponseMessage.SUCCESS, data}).build(),
			)
		} catch (err) {
			console.log(err)
			if (err instanceof HandledException) {
				return res
					.status(err.statusCode)
					.json(new HttpResponse({message: err.message}).build())
			}
			return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(
				new HttpResponse({
					message: ResponseMessage.INTERNAL_SERVER_ERROR,
				}).build(),
			)
		}
	}
}

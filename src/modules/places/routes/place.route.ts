import {validateDto} from '@/middlewares/dto.validator.middleware'
import {auth} from '@/middlewares/jwt.middleware'
import {Router} from 'express'
import {PlaceController} from '../controllers/place.controller'
import {ListFavoritesDto, ListPlacesDto} from '../models/place.model'

const router = Router()
const placeController = new PlaceController()

router.get('', auth, validateDto('query', ListPlacesDto), (req, res) =>
	placeController.listPlaces(req, res),
)

router.get(
	'/favourites',
	auth,
	validateDto('query', ListFavoritesDto),
	(req, res) => placeController.listFavourites(req, res),
)

router.post('/:id/favourite', auth, (req, res) =>
	placeController.favouritePlace(req, res),
)

export default router

import {Router} from 'express'
import placeRoutes from './modules/places/routes/place.route'
import userRoutes from './modules/users/routes/user.route'

const router = Router()
router.use('/users', userRoutes)
router.use('/places', placeRoutes)

export default router

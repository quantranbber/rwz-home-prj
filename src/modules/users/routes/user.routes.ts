import {validateDto} from '@/middlewares/dto.validator.middleware'
import {auth} from '@/middlewares/jwt.middleware'
import {Router} from 'express'
import {UserController} from '../controllers/user.controller'
import {ChangePasswordDto, UserRegistrationDto} from '../models/user.dto'

const router = Router()
const userController = new UserController()

router.post('', validateDto(UserRegistrationDto), (req, res) =>
	userController.register(req, res),
)
router.get('/me', auth, (req, res) => userController.getUserById(req, res))
router.put('/forgot-password', auth, (req, res) =>
	userController.forgotPassword(req, res),
)
router.put(
	'/change-password',
	auth,
	validateDto(ChangePasswordDto),
	(req, res) => userController.changePassword(req, res),
)

export default router

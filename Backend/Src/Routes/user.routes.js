import Router from 'express'
import { changePasswordController, userloginController, userRegisterController } from '../Controller/user.controller.js'
import { verifyJWT } from '../Middleware/auth.middleware.js'

const router = Router()

router.route('/user/register').post(userRegisterController)
router.route('/user/login').post(userloginController)
router.route('/user/change-password').patch(verifyJWT, changePasswordController)
// router.route('/user/forgot-password')

export { router }
import Router from 'express'
import { changePasswordController, userAddressRegisterController, userloginController, userRegisterController } from '../Controller/user.controller.js'
import { verifyJWT } from '../Middleware/auth.middleware.js'

const router = Router()

router.route('/user/register').post(userRegisterController)
router.route('/user/login').post(userloginController)
router.route('/user/change-password').patch(verifyJWT, changePasswordController)
// router.route('/user/forgot-password')
router.route('/user/address/register').post(verifyJWT, userAddressRegisterController)

export { router }
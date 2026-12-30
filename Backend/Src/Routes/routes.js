import Router from 'express'
import { allUserAddresses, changePasswordController, deleteUserAddress, updateUserAddress, userAddressRegisterController, userloginController, userRegisterController } from '../Controller/user.controller.js'
import { verifyJWT } from '../Middleware/auth.middleware.js'

const router = Router()

// User Routes
router.route('/register').post(userRegisterController)
router.route('/login').post(userloginController)
router.route('/change-password').patch(verifyJWT, changePasswordController)
// router.route('/user/forgot-password').post() 
router.route('/address').post(verifyJWT, userAddressRegisterController)
router.route('/address').get(verifyJWT, allUserAddresses)
router.route('/address/:addressId').patch(verifyJWT, updateUserAddress )
router.route('/address/:addressId').delete(verifyJWT, deleteUserAddress)

export { router }
import Router from 'express'
import { allUserAddresses, changePasswordController, deleteUserAddress, updateUserAddress, userAddressRegisterController, userloginController, userRegisterController } from '../Controller/user.controller.js'
import { accessRoleBased, verifyJWT } from '../Middleware/auth.middleware.js'
import { addProductCategory, addProductController, addProductType } from '../Controller/product.controller.js'

const router = Router()

// User Routes
router.route('/user/register').post(userRegisterController)
router.route('/user/login').post(userloginController)
router.route('/user/change-password').patch(verifyJWT, changePasswordController)
// router.route('/user/forgot-password').post()
router.route('/user/address/register').post(verifyJWT, userAddressRegisterController)
router.route('/user/addresses').get(verifyJWT, allUserAddresses)
router.route('/user/address/update/:addressId').patch(verifyJWT, updateUserAddress )
router.route('/user/address/delete/:addressid').delete(verifyJWT, deleteUserAddress)



// Admin access routes (Product)

router.route('/product').post(verifyJWT, accessRoleBased("Admin"), addProductController)
router.route('/product/categories').post(verifyJWT, accessRoleBased("Admin"), addProductCategory)
// router.route('/product/categories').get()
// router.route('/product/categories/:id').get()
// router.route('/product/categories/:id').patch()
// router.route('/product/categories/:id'.delete()
router.route('/product/types').post(verifyJWT, accessRoleBased("Admin"), addProductType)
// router.route('/product/types').get()
// router.route('/produc/type/:id').patch()
// router.route('/product/types').delete()

export { router }
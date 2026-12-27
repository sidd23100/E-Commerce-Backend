import Router from 'express'
import { allUserAddresses, changePasswordController, deleteUserAddress, updateUserAddress, userAddressRegisterController, userloginController, userRegisterController } from '../Controller/user.controller.js'
import { accessRoleBased, verifyJWT } from '../Middleware/auth.middleware.js'
import { addProductCategory, addProductController, addProductType, deleteProductCategory, deleteProductType, getAllProductCategories, getAllProductType, updateProductCategory, updateProductType } from '../Controller/product.controller.js'

const router = Router()

// User Routes
router.route('/user/register').post(userRegisterController)
router.route('/user/login').post(userloginController)
router.route('/user/change-password').patch(verifyJWT, changePasswordController)
// router.route('/user/forgot-password').post() 
router.route('/user/address').post(verifyJWT, userAddressRegisterController)
router.route('/user/address').get(verifyJWT, allUserAddresses)
router.route('/user/address/:addressId').patch(verifyJWT, updateUserAddress )
router.route('/user/address/:addressId').delete(verifyJWT, deleteUserAddress)



// Admin access routes (Product)

router.route('/product').post(verifyJWT, accessRoleBased("Admin"), addProductController)





// ===============  Product Categories Routes ==================== // 

router.route('/categories').post(verifyJWT, accessRoleBased("Admin"), addProductCategory)
router.route('/categories').get(verifyJWT, accessRoleBased("Admin", "Customer"), getAllProductCategories)
router.route('/categories/:Id').patch(verifyJWT, accessRoleBased("Admin"), updateProductCategory)
router.route('/categories/:Id').delete(verifyJWT, accessRoleBased("Admin"), deleteProductCategory)
// router.route('/product/categories/:id').get()





// ============= product Types Routes ======================= // 

router.route('/types').post(verifyJWT, accessRoleBased("Admin"), addProductType)
router.route('/types').get(verifyJWT, accessRoleBased("Admin","Customer"), getAllProductType)
router.route('/types/:Id').patch(verifyJWT, accessRoleBased("Admin"), updateProductType)
router.route('/types/:Id').delete(verifyJWT, accessRoleBased("Admin"), deleteProductType)

export { router }
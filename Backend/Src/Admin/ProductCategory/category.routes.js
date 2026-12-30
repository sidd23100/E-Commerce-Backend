import { Router } from "express"
import { accessRoleBased, verifyJWT } from "../../Middleware/auth.middleware.js"
import { addProductCategory, deleteProductCategory, getAllProductCategories, updateProductCategory } from "../ProductCategory/category.controller.js"

const router = Router()

router.route('/').post(verifyJWT, accessRoleBased("Admin"), addProductCategory)
router.route('/').get(verifyJWT, accessRoleBased("Admin"), getAllProductCategories)
router.route('/:Id').patch(verifyJWT, accessRoleBased("Admin"), updateProductCategory)
router.route('/:Id').delete(verifyJWT, accessRoleBased("Admin"), deleteProductCategory)


export default router 
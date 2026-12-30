import { Router } from "express"
import { accessRoleBased, verifyJWT } from "../../Middleware/auth.middleware.js"
import { addProductType, deleteProductType, getAllProductType, updateProductType } from "./types.controller.js"

const router = Router()

router.route().post(verifyJWT, accessRoleBased("Admin"), addProductType)
router.route().get(verifyJWT, accessRoleBased("Admin"), getAllProductType)
router.route('/:id').patch(verifyJWT, accessRoleBased("Admin"), updateProductType)
router.route('/:id').delete(verifyJWT, accessRoleBased("Admin"), deleteProductType)

export default router
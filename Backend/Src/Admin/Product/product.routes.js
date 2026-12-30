import { Router } from "express"
import { accessRoleBased, verifyJWT } from "../../Middleware/auth.middleware.js"
import { addProductController } from "./product.controller.js"

const router = Router()

router.route().post(verifyJWT, accessRoleBased("Admin"), addProductController)

export default router 
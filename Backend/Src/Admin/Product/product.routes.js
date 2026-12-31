import { Router } from "express"
import { activeProducts, addProductController, draftProducts, inActiveProducts } from "./product.controller.js"

const router = Router()

router.route('/').post(addProductController)
router.route('/active').get(activeProducts)
router.route('/inactive').get(inActiveProducts)
router.route('/draft').get(draftProducts)
export default router 
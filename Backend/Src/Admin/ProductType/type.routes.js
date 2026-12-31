import { Router } from "express"
import { addProductType, deleteProductType, getAllProductType, updateProductType } from "./types.controller.js"

const router = Router()

router.route().post(addProductType)
router.route().get(getAllProductType)
router.route('/:id').patch(updateProductType)
router.route('/:id').delete(deleteProductType)

export default router
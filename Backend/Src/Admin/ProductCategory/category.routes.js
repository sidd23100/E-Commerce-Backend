import { Router } from "express"
import { addProductCategory, deleteProductCategory, getAllProductCategories, updateProductCategory } from "../ProductCategory/category.controller.js"

const router = Router()

router.route('/').post(addProductCategory)
router.route('/').get(getAllProductCategories)
router.route('/:Id').patch(updateProductCategory)
router.route('/:Id').delete(deleteProductCategory)


export default router 
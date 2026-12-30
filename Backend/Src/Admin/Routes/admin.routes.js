import { Router } from 'express'


import productRoutes from '../Product/product.routes.js'
import categoriesRoutes from '../ProductCategory/category.routes.js'
import typesRoutes from '../ProductType/type.routes.js'


const router = Router()

router.use('/products', productRoutes)
router.use('/categories', categoriesRoutes)
router.use('/types', typesRoutes)

export default router
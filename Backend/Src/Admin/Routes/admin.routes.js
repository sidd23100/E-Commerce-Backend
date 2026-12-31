import { Router } from 'express'


import productRoutes from '../Product/product.routes.js'
import categoriesRoutes from '../ProductCategory/category.routes.js'
import typesRoutes from '../ProductType/type.routes.js'
import { accessRoleBased, verifyJWT } from '../../Middleware/auth.middleware.js'


const router = Router()

router.use('/products', verifyJWT, accessRoleBased("Admin"), productRoutes)
router.use('/categories', verifyJWT, accessRoleBased("Admin"), categoriesRoutes)
router.use('/types', verifyJWT, accessRoleBased("Admin"), typesRoutes)

export default router
import { activeProductServices, addProductService, archievedProductServices, discontinuedProductServices, draftProductServices, inActiveProductServices } from "../Product/product.service.js"
import { appResponse } from "../../utils/appResponse.js"
import { asyncHandler } from "../../utils/asyncHandler.js"


const addProductController = asyncHandler(async(req, res) => {
    const product = await addProductService(req.body)

    res.status(201).json(
        new appResponse(201, 'Product Created', product)
    )
})

const activeProducts = asyncHandler(async(req, res) => {
    const products = await activeProductServices()

    const price = products.map(p => p.price)
    console.log(price.toString())
    
    res.status(200).json(
        new appResponse(200, 'active products', products)
    )
})

const inActiveProducts = asyncHandler(async() => {
    const products = await inActiveProductServices()

    res.status(200).json(
        new appResponse(200, 'in-active products', products)
    )
})

const draftProducts = asyncHandler(async() => {
    const products = await draftProductServices()

    res.status(200).json(
        new appResponse(200, 'draft products', products)
    )
})

const discontinuedProducts = asyncHandler(async() => {
    const products = await discontinuedProductServices()

    res.status(200).json(
        new appResponse(200, 'discontinued products', products)
    )
})

const archievedProducts = asyncHandler(async() => {
    const products = await archievedProductServices()

    res.status(200).json(
        new appResponse(200, 'archieved products', products)
    )
})

export { addProductController, activeProducts, inActiveProducts, draftProducts, discontinuedProducts, archievedProducts }
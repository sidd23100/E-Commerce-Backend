import { addProductService } from "../Product/product.service.js"
import { appResponse } from "../../utils/appResponse.js"
import { asyncHandler } from "../../utils/asyncHandler.js"


const addProductController = asyncHandler(async(req, res) => {
    const product = await addProductService(req.body)

    res.status(201).json(
        new appResponse(201, 'Product Created', product)
    )
})

export { addProductController }
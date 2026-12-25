import { addProductCategoryService, addProductService, addProductTypeService } from "../Services/product.services.js";
import { appResponse } from "../utils/appResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const addProductController = asyncHandler(async(req, res) => {
    const product = await addProductService(req.body)

    res.status(201).json(
        new appResponse(201, 'Product Created', product)
    )
})

const addProductCategory = asyncHandler(async(req, res) => {
    const productCategory = await addProductCategoryService(req.body)

    res.status(201).json(
        new appResponse(201,'category added', productCategory)
    )
})

const addProductType = asyncHandler(async(req, res) => {
    const productType = await addProductTypeService(req.body)

    res.status(201).json(201, 'product type added', productType)
})
export { addProductController, addProductCategory, addProductType }
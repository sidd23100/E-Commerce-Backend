import { addProductTypeService, getAllProductTypesServices,  deleteProductTypeService,  updateProductTypeService } from "../ProductType/type.services.js"
import { asyncHandler } from "../../utils/asyncHandler.js"
import { appResponse } from "../../utils/appResponse.js"


const addProductType = asyncHandler(async(req, res) => {
    const productType = await addProductTypeService(req.body)

    res.status(201).json(
        new appResponse(201, 'Product type added..', productType)
    )
})

const updateProductType = asyncHandler(async(req, res) => {
    const { Id } = req.params
    const type = await updateProductTypeService(req.body, Id)

    res.status(200).json(
        new appResponse(200, 'Product Type Updated..', type)
    )
})

const getAllProductType = asyncHandler(async(req, res) => {
    const types = await getAllProductTypesServices()

    res.status(200).json(
        new appResponse(200, 'fetched Successfully', types)
    )
})

const deleteProductType = asyncHandler(async(req, res) => {
    const { Id } = req.params

    const type = await deleteProductTypeService(Id)

    res.status(200).json(
        new appResponse(200, 'type deleted..', type)
    )

})


export { addProductType, updateProductType, getAllProductType, deleteProductType}
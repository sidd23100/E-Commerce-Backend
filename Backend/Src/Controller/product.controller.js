import { addProductCategoryService, addProductService, addProductTypeService, allProductCategoriesService, allProductTypesServices, deleteProductCategoriesService, deleteProductTypeService, updateProductCategoryService, updateProductTypeService } from "../Services/product.services.js";
import { appResponse } from "../utils/appResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// =================  Product Controller Starts =============== //
const addProductController = asyncHandler(async(req, res) => {
    const product = await addProductService(req.body)

    res.status(201).json(
        new appResponse(201, 'Product Created', product)
    )
})

// =================  Product Controller Ends =============== //



// =================  Product Categories Controller Starts =============== //

const addProductCategory = asyncHandler(async(req, res) => {
    const productCategory = await addProductCategoryService(req.body)

    res.status(201).json(
        new appResponse(201,'category added', productCategory)
    )
})

const getAllProductCategories = asyncHandler(async(req, res) => {
    const categories = await allProductCategoriesService()

    res.status(200).json(
        new appResponse(200, 'fetched successfully', categories)
    )
})

const updateProductCategory = asyncHandler(async(req, res) => {

    const { Id } = req.params

        const category = await updateProductCategoryService(req.body, Id)

        res.status(200).json(
            new appResponse(200, 'category updated successfully..', category)
        )
})

const getAllProductCategory = asyncHandler(async(req, res) => {

})

const deleteProductCategory = asyncHandler(async(req, res) => {

    const { Id } = req.params
    const category = await deleteProductCategoriesService(Id)

    res.status(200).json(
        new appResponse(200, 'category deleted..',category)
    )
})

// =================  Product Categories Controller Ends =============== //




// =================  Product Type Controller Starts =============== //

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
    const types = await allProductTypesServices()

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


// =================  Product Type Controller Ends =============== //

export { addProductController, addProductCategory, getAllProductCategories, updateProductCategory, deleteProductCategory, addProductType, updateProductType, deleteProductType, getAllProductType }
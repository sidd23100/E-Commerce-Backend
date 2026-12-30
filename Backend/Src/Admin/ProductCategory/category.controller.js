import { asyncHandler } from "../../utils/asyncHandler.js"
import { addProductCategoryService, getAllProductCategoriesService, deleteProductCategoriesService, updateProductCategoryService, } from "../ProductCategory/category.service.js"
import { appResponse } from "../../utils/appResponse.js"


const addProductCategory = asyncHandler(async(req, res) => {
    const productCategory = await addProductCategoryService(req.body)

    res.status(201).json(
        new appResponse(201,'category added', productCategory)
    )
})


const getAllProductCategories = asyncHandler(async(req, res) => {
    const categories = await getAllProductCategoriesService()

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


const deleteProductCategory = asyncHandler(async(req, res) => {

    const { Id } = req.params
    const category = await deleteProductCategoriesService(Id)

    res.status(200).json(
        new appResponse(200, 'category deleted..',category)
    )
})

export { addProductCategory, updateProductCategory, getAllProductCategories, deleteProductCategory}
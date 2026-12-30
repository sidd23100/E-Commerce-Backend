import { ProductCategory } from "../../Model/Product/category.model.js"
import { appError } from "../../utils/appError.js"

// =========================Product Categories Service  Ends ================== //

const addProductCategoryService = async (categoryDetails) => {
    const { name, isActive } = categoryDetails

    const existedCategory = await ProductCategory.findOne({ name: name })

    if (existedCategory) {
        throw new appError(400, 'category already existed', existedCategory)
    }

    const productCategory = await ProductCategory.create(
        {
            name,
            isActive
        },
    )

    return productCategory
}

const getAllProductCategoriesService = async () => {
    const categories = await ProductCategory.find()

    if (categories.length === 0) {
        throw new appError(404, 'Categories not found..')
    }

    return categories
}

const updateProductCategoryService = async (categoryDetails, categoryId) => {
    const { name, isActive } = categoryDetails

    const category = await ProductCategory.findOneAndUpdate(
        { _id: categoryId },
        {
            $set: {
                name,
                isActive
            }
        },
        {
            runValidator: true,
            returnDocument: 'after'
        }
    )

    if (!category) {
        throw new appError(404, 'category not found')
    }

    return category
}

const deleteProductCategoriesService = async (categoryId) => {
    const category = await ProductCategory.findOneAndDelete(
        { _id: categoryId }
    )

    if (!category) {
        throw new appError(404, "Category not found")
    }

    return category
}

export { addProductCategoryService, updateProductCategoryService, deleteProductCategoriesService, getAllProductCategoriesService}
import { ProductCategory } from "../Model/Product/category.model.js"
import { Product } from "../Model/Product/product.model.js"
import { ProductType } from "../Model/Product/type.model.js"
import { appError } from "../utils/appError.js"

// ==================   Product Service Starts ================== //
const addProductService = async(productDetails) => {

    const { name, description, image, size, colors, price, stockQuantity, category, type } = productDetails

    const productCategory = await ProductCategory.findOne({ name : category  })
    const productType = await ProductType.findOne({ name : type })

    if(!productCategory){
        throw new appError(400, 'category not found')
    }

    if(!productType){
        throw new appError(400, 'product type not found')
    }

    if(price < 0 || price === undefined || price === null || typeof price !== 'number' || !Number.isFinite(price)){
        throw new appError(400, 'price must be positive')
    }

    const newProduct = await Product.create(
        {
            name,
            description,
            image,
            size,
            colors,
            price,
            stockQuantity,
            category : productCategory._id,
            type : productType._id
        }
    )

    return newProduct
}

// ========================= Product Service  Ends ================== //



// =========================Product Categories Service  Ends ================== //

const addProductCategoryService = async(categoryDetails) => {
    const { name, isActive } = categoryDetails

    const existedCategory = await ProductCategory.findOne({ name :  name })

    if(existedCategory){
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

const allProductCategoriesService = async() => {
    const categories = await ProductCategory.find()

    if(categories.length === 0){
        throw new appError(404, 'Categories not found..')
    }

    return categories
}

const updateProductCategoryService = async(categoryDetails, categoryId) => {
    const { name, isActive } = categoryDetails

    const category = await ProductCategory.findOneAndUpdate(
        { _id : categoryId },
        {
            $set : {
                name,
                isActive
            }
        },
        {
            runValidator : true,
            returnDocument : 'after'
        }
    )

    if(!category){
        throw new appError(404, 'category not found')
    }

    return category
}

const deleteProductCategoriesService = async(categoryId) => {
    const category = await ProductCategory.findOneAndDelete(
        {_id : categoryId }
    )

    if(!category){
        throw new appError(404, "Category not found")
    }

    return category
}

// ========================= Product Categories Service  Ends ================== //


// ========================= Product Types Service  Ends ================== //


const addProductTypeService = async(typeDetails) => {
    const { name, isActive } = typeDetails

    const existedType = await ProductType.findOne({ name : name })

    if(existedType){
        throw new appError(400, 'type already existed', existedType)
    }

    const productType = await ProductType.create({
        name,
        isActive
    })

    return productType
}

const allProductTypesServices = async() => {

    const types = await ProductType.find()

    if(types.length === 0){
        throw new appError(404, 'No product type found')
    }

    return types
}

const updateProductTypeService = async(typeDetails, typeId) => {

    const { name, isActive } = typeDetails

    const productType = await ProductType.findOneAndUpdate(
        { _id : typeId},
        { 
            $set : {
                ...(name !== undefined && { name }),
                ...(isActive !== undefined && { isActive })
            }
        },
        {
            runValidators : true,
            returnDocument : "after"
        }
    )

    if(!productType){
        throw new appError(404, 'Product Type not found')
    }

    return productType
}

const deleteProductTypeService = async(typeId) => {
    const productType = await ProductType.findOneAndDelete(
        { _id : typeId  }
    )

    if(!productType){
        throw new appError(404, 'Product type not found')
    }

    return productType
}



// ========================= Product Types Service  Ends ================== //

export { addProductService, addProductCategoryService, allProductCategoriesService, updateProductCategoryService, deleteProductCategoriesService, addProductTypeService,allProductTypesServices, updateProductTypeService, deleteProductTypeService  }
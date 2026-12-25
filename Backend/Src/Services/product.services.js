import { ProductCategory } from "../Model/Product/category.model.js"
import { Product } from "../Model/Product/product.model.js"
import { ProductType } from "../Model/Product/type.model.js"
import { appError } from "../utils/appError.js"

const addProductService = async(productDetails) => {

    const { name, description, image, size, colors, price, stockQuantity, category, type } = productDetails

    const productCategory = await ProductCategory.findOne({ name : category })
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

const addProductCategoryService = async(categoryDetails) => {
    const { name, isActive } = categoryDetails

    const existedCategory = await ProductCategory.findOne({ name : name })

    if(existedCategory){
        throw new appError(400, 'category already existed', existedCategory)
    }

    const productCategory = await ProductCategory.create(
        {
            name,
            isActive
        }
    )

    return productCategory
}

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
export { addProductService, addProductCategoryService, addProductTypeService }
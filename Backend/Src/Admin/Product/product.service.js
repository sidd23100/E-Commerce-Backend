import { ProductCategory } from "../../Model/Product/category.model.js"
import { Product } from "../../Model/Product/product.model.js"
import { ProductType } from "../../Model/Product/type.model.js"
import { appError } from "../../utils/appError.js"


// ==================   Product Service Starts ================== //
const addProductService = async (productDetails) => {

    const { name, description, image, size, colors, price, stockQuantity, category, type, stockStatus, status } = productDetails

    const productCategory = await ProductCategory.findOne({ name: category })
    const productType = await ProductType.findOne({ name: type })
    
    if (!productCategory) {
        throw new appError(400, 'category not found')
    }

    if (!productType) {
        throw new appError(400, 'product type not found')
    }

    if (price < 0 || price === undefined || price === null || typeof price !== 'number' || !Number.isFinite(price)) {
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
            category: productCategory._id,
            type: productType._id,
            stockStatus,
            status
        }
    )

    return newProduct
}

const updateProductService = async (productId, productDetails) => {
    const { name, description, image, size, colors, price, stockQuantity, stockStatus, status } = productDetails

    const product = await Product.findOneAndUpdate(
        { _id: productId },
        {
            $set: {
                name,
                description,
                image,
                size,
                colors,
                price,
                stockQuantity,
                stockStatus,
                status
            }
        },
        {
            runValidators: true,
            returnDocument: "after"
        }
    )

    if (!product) {
        throw new appError(404, 'product not found')
    }

    return product
}

const changeProductStatusService = async (productId, productBody) => {
    const { status } = productBody

    const product = await Product.findOneAndUpdate(
        { _id: productId },
        {
            $set: {
                status
            }
        },
        {
            runValidators: true,
            returnDocument: 'after'
        }
    )

    if (!product) {
        throw new appError(404, 'product not found')
    }

    return product
}

const getAllProductService = async () => {
    const products = await Product.find()

    if (products.length === 0) {
        throw new appError(404, 'no products')
    }

    return products
}

const activeProductServices = async () => {
   
    // const activeProducts = await Product.find({ status : 'active' }).explain('executionStats')
    const activeProducts = await Product.find({ status : 'active' })
    
    if(activeProducts.length === 0){
        throw new appError(404, 'no active product')
    }

    console.log(activeProducts)

    return activeProducts
}

const inActiveProductServices = async () => {

    const inActiveProducts = await Product.find({ status : "inActive"})

    if(inActiveProducts.length === 0){
        throw new appError(404, 'no inactive product')
    }

    return inActiveProducts
}

const draftProductServices = async() => {

    const draftProducts = await Product.find({ status : 'draft' })

    if(draftProducts.length === 0){
        throw new appError(404, 'no draft product')
    }

    return draftProducts
}

const discontinuedProductServices = async() => {
    
    const discontinuedProducts  = await Product.find({ status : 'discontinued' })

    if(discontinuedProducts.length === 0){
        throw new appError(404, 'no discontinued products')
    }

    return discontinuedProducts
}

const archievedProductServices = async() => {
    const archievedProduct = await Product.find({ status : 'archived'})

    if(archievedProducts.length === 0){
        throw new appError(404, 'no archieved products')
    }

    return archievedProduct
}



export { addProductService, updateProductService, getAllProductService, changeProductStatusService, activeProductServices, inActiveProductServices, discontinuedProductServices, archievedProductServices, draftProductServices}

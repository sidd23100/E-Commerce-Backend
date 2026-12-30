import { Product } from "../../Model/Product/product.model.js"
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



export { addProductService, updateProductService, getAllProductService, changeProductStatusService}


// Admin Product Management section with:
// - All Products
// - Active Products
// - Inactive Products
// - Out of Stock
// - Draft Products
// - Discontinued Products
// - Archived Products
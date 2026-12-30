import { ProductType } from "../../Model/Product/type.model.js"
import { appError } from "../../utils/appError.js"


const addProductTypeService = async (typeDetails) => {
    const { name, isActive } = typeDetails

    const existedType = await ProductType.findOne({ name: name })

    if (existedType) {
        throw new appError(400, 'type already existed', existedType)
    }

    const productType = await ProductType.create({
        name,
        isActive
    })

    return productType
}

const getAllProductTypesServices = async () => {

    const types = await ProductType.find()

    if (types.length === 0) {
        throw new appError(404, 'No product type found')
    }

    return types
}

const updateProductTypeService = async (typeDetails, typeId) => {

    const { name, isActive } = typeDetails

    const productType = await ProductType.findOneAndUpdate(
        { _id: typeId },
        {
            $set: {
                ...(name !== undefined && { name }),
                ...(isActive !== undefined && { isActive })
            }
        },
        {
            runValidators: true,
            returnDocument: "after"
        }
    )

    if (!productType) {
        throw new appError(404, 'Product Type not found')
    }

    return productType
}

const deleteProductTypeService = async (typeId) => {
    const productType = await ProductType.findOneAndDelete(
        { _id: typeId }
    )

    if (!productType) {
        throw new appError(404, 'Product type not found')
    }

    return productType
}

export { addProductTypeService, updateProductTypeService, deleteProductTypeService, getAllProductTypesServices}
import mongoose from "mongoose"

const productTypeSchema = new mongoose.Schema(
    {
        name : {
            type : String,
           required : true,
        },
        isActive : {
            type : Boolean,
            default : true
        }
    }, { timestamps : true }
)

const ProductType = mongoose.model('ProductType', productTypeSchema)
export { ProductType }
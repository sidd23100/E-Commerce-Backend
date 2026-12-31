import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
    {
        name : {
            type : String,
            required : [true, 'product name is mandatory']
        },
        description : {
            type : String,
        },
        image : {
            type : String
        },
        size : {
            type : String,
            enum : ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
            required : true
        },
        colors : {
            type : String,
            required : true
        },
        price : {
            type : mongoose.Schema.Types.Decimal128,
            required : [true,'price is mandatory']
        },
        stockStatus : {
           type : String,
           enum : ['out_of_stock', 'in_stock'],
           default : 'in_stock'
        },
        stockQuantity : {
            type : Number,
            required : [true, 'Quantity of Product is mandatory']
        },
        // discount : {
        //     type : mongoose.Schema.Types.Decimal128
        // },
        category : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "ProductCategory",
            required : true
        },
        type : {
            type : mongoose.Types.ObjectId,
            ref : "ProductType",
            required : true
        },
        status : {
           type : String,
           enum : ['active', 'inActive', 'draft', 'discontinued', 'archived'],
           default : 'draft'
        }
    }
,{ timestamps : true })


productSchema.index({ status : 1})

const Product = mongoose.model("Product", productSchema)
export { Product }
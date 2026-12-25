import mongoose, { Schema } from 'mongoose'
import { appError } from '../utils/appError.js'

const addressSchema = new mongoose.Schema({
    addressType: {
        type: String,
        enum: ['Office', 'Home'],
        required: true
    },
    recipientName: {
        type: String,
        trim : true
    },
    phone: {
        type: String,
        trim : true
    },
    houseNo: {
        type: String,
        required: [true, 'house no is required']
    },
    line1: {
        type: String,
        required: [true, 'landmark is required']
    },
    city: {
        type: String,
        enum: ["Saharanpur", "Deoband"],
        required: [true, 'city is required']
    },
    state: {
        type: String,
        enum: ["Uttar Pradesh"]
    },
    postalCode: {
        type: Number,
        required: true
    },
    country: {
        type: String,
        default : ["India", 'service avilable only in India'],
        // required: [true, 'Country is required']
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required : true
    }
})


addressSchema.pre('save', async function(){
    if(!this.recipientName || !this.phone){
        const user = await mongoose.model('User').findById(this.user)

        if(!user){
            throw new appError('User not found')
        }

        if(!this.recipientName){
            this.recipientName = user.name
        }

        if(!this.phone){
            this.phone = user.phone
        }
    }

})


const Address = mongoose.model('Address', addressSchema)

export { Address }
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { appError } from '../utils/appError.js'

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'name must be required'],
        },
        email: {
            type: String,
            required: [true, 'email must be required'],
            unique: [true, 'email already registered'],
            match: [
                /^[a-zA-Z0-9.%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                'enter valid email'
            ],
            index: true
        },
        password: {
            type: String,
            required: [true, 'password must be required'],
            minLength: [8, 'password should be contain at least 8 characters'],
            match: [
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                'password does not meet complexity requirments'
            ]
        },
        phone: {
            type: String,
            required: [true, 'password must be required'],
            unique: [true, 'phone already existed'],
            maxLength: [13, 'please check the number again'],
            index: true
        },
        role: {
            type: String,
            enum: ["Admin", "Customer"],
            default: "Customer"
        }

    }, { timestamps: true }
)




// hashed the password before to store in db
userSchema.pre('save', async function () {
    // any changes in the field or not check first
    if (!this.isModified('password')) {
        return
    }

    this.password = await bcrypt.hash(this.password, 10)
})


userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.changePassword = async function(password, newPassword){
   const isCorrect = await this.isPasswordCorrect(password)

   if(!isCorrect){
    throw new appError(401, 'password incorrect')
   }

   this.password = newPassword

   return await this.save()

}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id : this._id,
            email: this.email,
            role: this.role
        },
        process.env.JWT_KEY,
        {
            expiresIn: 60 * 5
        }
    )
}


// userSchema.methods.refreshAccessToken = function(){

// }

const User = mongoose.model('User', userSchema)

export { User }
import { Address } from "../Model/user.address.model.js"
import { User } from "../Model/user.model.js"
import { appError } from "../utils/appError.js"

const userRegisterService = async (userData) => {

        const { name, email, password, phone, address } = userData

        const existedUser = await User.findOne({ email })

        if (existedUser) {
            throw new appError(400, "account already created..")
        }

        const newUser = await User.create({
            name,
            email,
            password,
            phone,
            address
        })

        return newUser

}

const userloginService = async (userDetails) => {

    const { email, password } = userDetails

    const user = await User.findOne({ email })

    if (!user) {
        throw new appError(404, "user doesn't exist")
    }

    const isPasswordCorrect = await user.isPasswordCorrect(password)

    if (!isPasswordCorrect) {
        throw new appError(401, 'incorrect password')
    }

    return {
        user: {
            _id: user.id,
            email: user.email,
            role: user.role,
        },
        token: user.generateAccessToken()
    }

}

const passwordChangedService = async (userId, userDetails) => {

    const { password, newPassword } = userDetails

    const existedUser = await User.findOne({ _id: userId })

    if (!existedUser) {
        throw new appError(404, 'user not found..')
    }

    return await existedUser.changePassword(password, newPassword)

}

// const forgotPasswordService = async(userDetails) => {

// }


const userAddressRegisterService = async (userAddress, userId) => {
    
        const { addressType, recipientName, phone, houseNo, line1, city, state, postalCode, country } = userAddress

        const newAddress = await Address.create({
            addressType,
            recipientName,
            phone,
            houseNo,
            line1,
            city,
            state,
            postalCode,
            country,
            user : userId
        })

        return newAddress
}


const updateUserAddressService = async(userAddress, addressId, userId) => {

      const { addressType, recipientName, phone, houseNo, line1, city, state, postalCode } = userAddress

      const updatedAddress = await Address.findOneAndUpdate(
        { 
            _id : addressId,
            user : userId
        },
        {$set: {
            addressType,
            recipientName,
            phone,
            houseNo,
            line1,
            city,
            state,
            postalCode
        }},
        {
            runValidators : true,
            returnDocument : 'after',
        }
    )

    if(!updatedAddress){
        throw new appError(404, 'address not found')
    }

    return updatedAddress
}

const deleteUserAddressService = async(addressId, userId) => {
    const deletedAddress = await Address.findOneAndDelete(
        {
            _id : addressId,
            user : userId
        }
    )

    if(!deletedAddress){
        throw new appError(404, 'address not found')
    }

    return deletedAddress
}

export { userRegisterService, userloginService, passwordChangedService, userAddressRegisterService, updateUserAddressService, deleteUserAddressService }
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

const passwordChangedService = async(userId, userDetails) => {
    console.log('password changed service hit')
    const { password, newPassword } = userDetails

    const existedUser = await User.findOne({ _id : userId })

    if(!existedUser){
        throw new appError(404, 'user not found..')
    }

    console.log('user found while changinf the password')

    return await existedUser.changePassword(password, newPassword)
    
}

export { userRegisterService, userloginService, passwordChangedService }
import { User } from "../Model/user.model.js"
import { appError } from "../utils/appError.js"

const userRegisterService = async (userData) => {
    const { name, email, password, phone, address } = userData

    const existedUser = await User.findOne({ email })

    if (existedUser) {
        throw new appError(400, "account already created..")
    }

    const freshUser = await User.create({
        name,
        email,
        password,
        phone,
        address
    })

    return {
        name,
        email,
        phone
    }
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

    const loggedInUser = {
        token: user.generateAccessToken(),
        user: {
            _id: user.id,
            email: user.email,
            role: user.role,
        }
    }

    return { loggedInUser }

}

export { userRegisterService, userloginService }
import { passwordChangedService, userAddressRegisterService, userloginService, userRegisterService } from "../Services/user.service.js"
import { appResponse } from "../utils/appResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const userRegisterController = asyncHandler(async (req, res) => {

    const user = await userRegisterService(req.body)

    res.status(201).json(
        new appResponse(201, "user created", user)
    )
})


const userloginController = asyncHandler(async(req, res) => {
    const user = await userloginService(req.body)

    res.status(200).json(
        new appResponse(200, 'logged in...', user)
    )
})


const changePasswordController = asyncHandler(async(req, res) => {
    // console.log(`Email : ${req.user.email} Id : ${req.user._id} role : ${req.user.role}`)
    const user = {
        _id : req.user.id,
        email : req.user.email,
        role : req.user.role
    }
    await passwordChangedService(req.user._id, req.body)

    res.status(200).json(
        new appResponse(200, 'Password Changed',user)
    )
})

// const forgotPasswordController = asyncHandler(async (req, res) => {
//     await forgotPasswordService(req.body)
// })


const userAddressRegisterController = asyncHandler(async(req, res) => {
    const userAddress = await userAddressRegisterService(req.body, req.user._id)

    res.status(201).json(
        new appResponse(201, 'Address added', userAddress)
    )
})

// const allUserAddresses = asyncHandler(async(req, res) => {
// 1. Frontend: Sends the JWT in the Authorization header.
// 2. Authentication Middleware: Verifies the JWT using the secret key.
// 3. Middleware: Extracts userId from the JWT payload and attaches it to req.user.
// 4. Controller/Service: Uses req.user._id to query MongoDB.
// 5. MongoDB: Returns records belonging to that user.
// 6. Backend: Sends the data back to the frontend.

// })

export { userRegisterController, userloginController, changePasswordController, userAddressRegisterController}
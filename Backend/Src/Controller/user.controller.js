import { passwordChangedService, userloginService, userRegisterService } from "../Services/user.service.js"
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
    console.log(`Email : ${req.user.email} Id : ${req.user._id} role : ${req.user.role}`)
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

export { userRegisterController, userloginController, changePasswordController}
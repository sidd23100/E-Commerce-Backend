import { userloginService, userRegisterService } from "../Services/user.service.js"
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

export { userRegisterController, userloginController}
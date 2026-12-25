import { Address } from "../Model/user.address.model.js"
import { deleteUserAddressService, passwordChangedService, updateUserAddressService, userAddressRegisterService, userloginService, userRegisterService } from "../Services/user.service.js"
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
        _id : req.user._id,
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

const allUserAddresses = asyncHandler(async(req, res) => {

    const addresses = await Address.find({user : req.user._id})
    // console.log('address', addresses)
    if(addresses.length === 0){
        return res.status(404).json(
            new appResponse(404, 'no address found')
        )
    }

    res.status(200).json(
        new appResponse(200, 'fetched successfully', addresses)
    )
})

const updateUserAddress = asyncHandler(async(req, res) => {
    const { addressId } = req.params
    const { userId } = req.user._id
    const updatedAddress = await updateUserAddressService(req.body, addressId, userId)

    res.status(200).json(
        new appResponse(200, 'Address Updated Successfully.', updatedAddress)
    )
})

const deleteUserAddress = asyncHandler(async(req, res) => {

    const { addressId } = req.params
    const { userId } = req.user._id

    const deletedAddress = await deleteUserAddressService(addressId, userId)

    res.status(200).json(
        new appResponse(200, 'address deleted', deletedAddress)
    )
})
 
export { userRegisterController, userloginController, changePasswordController, userAddressRegisterController, allUserAddresses, updateUserAddress, deleteUserAddress}
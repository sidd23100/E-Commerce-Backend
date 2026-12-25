import jwt from 'jsonwebtoken'
import { appError } from '../utils/appError.js'
import { appResponse } from '../utils/appResponse.js'

const verifyJWT = async(req, res, next) => {

    try{
        const token = req.headers.authorization

        if(!token || !token.startsWith('Bearer ')){
            // throw new appError(404, 'pls logged in first..')
            res.status(404).json(
                new appResponse(404, 'loggedIn first')
            )
        }

        const jwtToken = token.split(' ')[1]
        // console.log(`jwt token format : ${jwtToken} and type of token ${typeof jwtToken}`)

        const decodedToken = await jwt.verify(jwtToken, process.env.JWT_KEY)
        // console.log("authentication successful")
        // if(!decodedToken){
            // console.log('authentication failed')
        // }
        req.user = decodedToken

        next()
    }
    catch(e){
        console.log(e)
        next(new appError(401, 'JWT verification failed or token expired'))
    }

}

const accessRoleBased = (...role) => {
    return (req, res, next) => {
        if(!role.includes(req.user.role)){
            throw new appError(403, 'you have not permission to access this..')
        }
        next()
    }
}

export { verifyJWT, accessRoleBased }
import Router from 'express'
import { userloginController, userRegisterController } from '../Controller/user.controller.js'

const router = Router()

router.route('/user/register').post(userRegisterController)
router.route('/user/login').post(userloginController)


export { router }
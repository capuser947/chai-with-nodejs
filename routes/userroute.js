import express from 'express'
import { createUser } from '../controllers/usercontroller.js'

const userRouter = express.Router()

router.post('/',createUser)







export default userRouter
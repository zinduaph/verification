import express, { Router } from 'express'
import { login, register, resetPassword, sendResetOtp, verifyResetOtp } from '../controller/auth.js'

const userRouter = express.Router()

userRouter.post('/register',register)
userRouter.post('/login',login)
userRouter.post('/reset-otp', sendResetOtp)
userRouter.post('/verify-reset-otp', verifyResetOtp)
userRouter.post('/reset-password', resetPassword)


export default userRouter
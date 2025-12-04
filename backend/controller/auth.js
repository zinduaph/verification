import jwt from 'jsonwebtoken';
import 'dotenv/config';
import bcypt from 'bcrypt'
import User from '../model/userModel.js';
import transpoter from '../config/nodemailer.js';

// here i am creating a jwt token
const createToken = (id) => {
  return jwt.sign({id},process.env.JWT_SECRET)
}

export const register = async (req, res) => {
   const {name, email, password} = req.body;
   try {
    if(!name || !email || !password) {
        return res.json({success: false, message: 'All fields are required'})
    }
    const userExist = await User.findOne({email})
    if(userExist) {
        return res.json({success: false, message: 'User already exists'})
    }
    const hashedPassword = await bcypt.hash(password,10)
    const customer = new User({name,email,password:hashedPassword})
    await customer.save()
    const token = createToken(customer._id)
    const sendMailOptions = {
       from: process.env.SENDER_EMAIL,
       to:email,
       subject: 'welcome',
       text:'wellcome to our website' 
    }
    try {
        await transpoter.sendMail(sendMailOptions)
    console.log('email sent',sendMailOptions)
    } catch (emailErr) {
        console.error('Email sending error:', emailErr);
    }
    return res.json({success:true,token})
   } catch (error) {
     res.json({success:false, message: error.message})
   }
}

export const login = async (req,res) => {
    const {email,password} = req.body
    if(!email || !password) {
        return res.json({success:false,message:"fill both input fields"})
    }

    try {
        const user = await User.findOne({email})

    if(!user) {
        return res.json({success:true,message:'user already exist'})
    }
    const isMartch = await bcypt.compare(password,user.password)
    if(!isMartch) {
        return res.json({success:false,message:'wrong password please try again'})
    }
    const token = ({id: user._id},process.env.JWT_SECRET)

    return res.json({success:true,token})
    } catch (error) {
        res.json({success:false, message: error.message})
    }
}

export const veriftOtp = async(req,res) => {
    const {userId} = req.body

    try {
       const user = await User.findById(userId)
       if(user.isAccountVerfied) {
         res.json({success:false,message:'user already exists'})
       }
       const otp = string(Math.floor(100000 + Math.random() * 900000))
       user.verfiyotp = otp
    user.verfiyotpExpiredAt = Date.now() + 24 * 60 * 60 *1000
    user.save()
    const sendMailOptions = {
        from:process.env.SENDER_EMAIL,
        to:user.email,
        subject:'verify otp',
        text:`your ${otp} verify your account`
    }
    await transpoter.sendMail(sendMailOptions)
    return res.json({success:true,message:'the otp has been sent to your email'})
    } catch (error) {
       res.json({success:false, message: error.message})
    }
}

export const verifyEmail = async (req,res) => {
    const {userId,otp} = req.body
     if(!userId || !otp) {
          return res.json({succes:false, message:"missing details"})
        }
    try {
        const user = await User.findById(userId)
        if(!user) {
            res.json({success:false,message:'user not found'})
        }
        if(user.verfiyotp !== otp) {
            return res.json({succes:false, message:"invalid otp"})
        }
        if(user.verfiyotpExpiredAt < Date.now()) {
            return res.json({succes:false, message:" otp has exipred"})
        }
        user.isAccountVerfied = true
        user.verfiyotp = ''
        user.verfiyotpExpiredAt = 0
       await user.save()
        return res.json({succes:true,message:'account is verifyed'})
    } catch (error) {
        res.json({success:false, message: error.message})
    }
}

export const sendResetOtp = async (req,res) => {
    const {email} = req.body
    if(!email) {
        return res.json({success:false,message:'email is required'})
    }
    try {
        const user = await User.findOne({email})
        if(!user) {
            return res.json({success:false,message:'user not found'})
        }
        const otp = String(Math.floor(100000 + Math.random() * 900000))
        user.sendResetOtp = otp
        user.otpResetExpiredAt = Date.now() + 15 * 60 * 1000
        await user.save()
        console.log('OTP sent to', email, ':', otp)
        const sendMailOptions = {
             from:process.env.SENDER_EMAIL,
        to:user.email,
        subject:'reset password',
        text:`use this ${otp} to reset the password`
        }
        await transpoter.sendMail(sendMailOptions)
        return res.json({success:true,message:'reset otp has been sent to your email'})
    } catch (error) {
        console.error('sendResetOtp error:', error)
        return res.json({success:false, message: error.message})
    }
}

export const verifyResetOtp = async (req, res) => {
    const { email, otp } = req.body;
    
    console.log('verifyResetOtp called with:', { email, otp });
    
    if (!email || !otp) {
        return res.json({ success: false, message: 'Email and OTP are required' });
    }
    
    try {
        const user = await User.findOne({ email });
        
        if (!user) {
            console.log('User not found for email:', email);
            return res.json({ success: false, message: 'User not found' });
        }
        
        console.log('User found:', { email, sendResetOtp: user.sendResetOtp, otpResetExpiredAt: user.otpResetExpiredAt });
        console.log('OTP comparison - Received:', otp, 'Type:', typeof otp, '| Stored:', user.sendResetOtp, 'Type:', typeof user.sendResetOtp);
        console.log('Are they equal?', user.sendResetOtp === otp);
        console.log('Is OTP expired?', user.otpResetExpiredAt, '<', Date.now(), '=', user.otpResetExpiredAt < Date.now());
        
        if (user.sendResetOtp !== otp) {
            console.log('OTP mismatch!');
            return res.json({ success: false, message: 'Invalid OTP' });
        }
        
        if (user.otpResetExpiredAt < Date.now()) {
            console.log('OTP expired!');
            return res.json({ success: false, message: 'OTP has expired' });
        }
        
        console.log('OTP verified successfully!');
        return res.json({ success: true, message: 'OTP verified successfully' });
    } catch (error) {
        console.error('verifyResetOtp error:', error);
        return res.json({ success: false, message: error.message });
    }
}

// reset password 
export const resetPassword = async(req,res) => {
    const {email,otp,newPassword} = req.body
    if(!email || !otp || !newPassword) {
        return res.json({success:false,message:"all fields are required"})
    }
   try {
     const user = await User.findOne({email})
     if(!user) {
     return res.json({ success: false, message: 'user not  found' })
    }
    if(user.sendResetOtp !== otp ) {
     return res.json({ success: false, message: 'invalid otp' })
    }
    
     if(user.otpResetExpiredAt < Date.now()) {
      return res.json({ success: false, message: ' otp expired' })
    }
    const hashedPassword = await bcypt.hash(newPassword,10)
    user.password = hashedPassword
    user.sendResetOtp = ''
    user.otpResetExpiredAt = 0
    await user.save()
    
    console.log('Password reset successfully for:', email)
    return res.json({success:true, message: 'password reset successfully'})

   } catch (error) {
    console.error('resetPassword error:', error)
    return res.json({success:false, message: error.message})
   }

}
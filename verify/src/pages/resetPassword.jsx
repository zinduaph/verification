import React from "react"
import { useState, useRef, useContext } from 'react';
import { shopContext } from '../context/shopContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
const ResetPassword = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const inputRefs = React.useRef([]);
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const {backendUrl} = useContext(shopContext)
    const handleInput = (e,index) => {
        if(e.target.value.length > 0 && index < inputRefs.current.length -1) {
            inputRefs.current[index + 1].focus()
        }
    }

    const handleKeyDown = (e,index) => {
        if(e.key === 'Backspace' && e.target.value === '' && index > 0) {
            inputRefs.current[index - 1].focus()
        }
    }
    const handleSubmilEmail = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(backendUrl + '/api/user/reset-otp',{email})
            console.log(response) 
            if(response.data.success) {
                setIsEmailSent(true)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    const handleSubmitOtp = async (e) => {
        e.preventDefault();
        const otpArray = inputRefs.current.map(e => e.value);
        const otpValue = otpArray.join('');
        console.log('OTP submitted:', otpValue);
        
        if (otpValue.length !== 6) {
            toast.error('Please enter all 6 digits');
            return;
        }
        
        try {
            const response = await axios.post(`${backendUrl}/api/user/verify-reset-otp`, { email, otp: otpValue });
            console.log('OTP verification response:', response.data);
            
            if (response.data.success) {
                setOtp(otpValue);
                setIsOtpVerified(true);
                toast.success('OTP verified successfully');
            } else {
                toast.error(response.data.message || 'Invalid OTP');
            }
        } catch (error) {
            console.error('OTP verification error:', error);
            toast.error(error.response?.data?.message || error.message || 'Failed to verify OTP');
        }
    }

    const handleSubmitNewPassword = async (e) => {
        e.preventDefault();
        console.log('Submitting new password:', { email, otp, newPassword });
        
        if (!email || !otp || !newPassword) {
            toast.error('All fields are required');
            return;
        }
        
        
        try {
            const response = await axios.post(`${backendUrl}/api/user/reset-password`, { email, otp, newPassword });
            console.log('Password reset response:', response.data);
            
            if (response.data.success) {
                toast.success('Password reset successfully');
                navigate('/signIn');
            } else {
                toast.error(response.data.message || 'Failed to reset password');
            }
        } catch (error) {
            console.error('Password reset error:', error);
            toast.error(error.response?.data?.message || error.message || 'Failed to reset password');
        }
    }
    return (
        <>
        <div className="bg-gradient-to-br   from-blue-200 to-purple-400 min-h-screen flex items-center justify-center" >
            {!isEmailSent && <form className="bg-[#101828] w-80 p-6 rounded-md" onSubmit={handleSubmilEmail}>
                <h2 className="text-gray-300 text-2xl text-center">Rest password</h2>
                <p className=" text-[#45556C]  text-center">Enter your email</p>
                 <div className="mt-3 rounded-md text-white bg-[#45556C] ">
                        <input className="p-3 w-full" onChange={e => setEmail(e.target.value)} value={email} type="email"  placeholder="enter your email" required/>
                    </div>
                    <button  className="mt-5 cursor-pointer bg-gradient-to-br from-blue-200 to-purple-400 w-full rounded-md p-3">submit</button>

            </form>}
          
              {!isOtpVerified && isEmailSent && <form className="bg-[#101828] p-6 rounded-md" onSubmit={handleSubmitOtp} >
                <h2 className="text-gray-300 text-2xl text-center">Reset password otp</h2>
                <p className=" text-[#45556C]  text-center">Enter the 6-digit Verfication otp sent to your email</p>
                <div className="flex justify-between mt-3">
                  {Array(6).fill(0).map((_,index) => (
                  <input type="text" maxLength='1' key={index} required 
                  className="w-12 h-12 bg-gray-500 text-white text-center text-lg rounded-md" 
                  onInput={(e) => handleInput(e,index)}
                  ref={e => inputRefs.current[index] = e}
                  onKeyDown={(e) => handleKeyDown(e,index)}
                   />
                  ))}
                </div>
                <button className=" mt-8 cursor-pointer bg-gradient-to-br from-blue-200 to-purple-400 w-full rounded-md p-3 ">submit</button>
            </form> }
             
             {isOtpVerified && isEmailSent && <form className="bg-[#101828] w-80 p-6 rounded-md" onSubmit={handleSubmitNewPassword}>
                <h2 className="text-gray-300 text-2xl text-center">Reset password</h2>
                <p className=" text-[#45556C]  text-center">password</p>
                 <div className="mt-3 rounded-md text-white bg-[#45556C] ">
                        <input className="p-3 w-full" onChange={e => setNewPassword(e.target.value)} value={newPassword} type="Password"  placeholder="enter your password" required/>
                    </div>
                    <button className="mt-5 cursor-pointer bg-gradient-to-br from-blue-200 to-purple-400 w-full rounded-md p-3">submit</button>

            </form>}
             
        </div>
        </>
    )
}
export default ResetPassword;
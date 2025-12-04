import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    verfiyotp: { type: String, default: "" },
    verfiyotpExpiredAt: { type: String, default: 0 },
    isAccountVerfied: { type: String, default: false },
    sendResetOtp: { type: String, default: '' },
    otpResetExpiredAt: { type: Number, default: 0 }
})
const User = mongoose.model('user', userSchema);
export default User;
import mongoose from "mongoose";

mongoose.connection.on('connected', () => {
    console.log('mongoDB connected')
})
const connectDB = async () => {
    await mongoose.connect(`${process.env.MONGODB_URI}/verification`)
}
export default connectDB;
import  'dotenv/config';
import express from 'express'
import connectDB from './config/mongoDB.js';
import userRouter from './router/userRouter.js';
import cors from 'cors';
const app = express();

const PORT = process.env.PORT || 4000;

// Middleware to parse JSON requests
app.use(express.json());
connectDB()
app.use(cors());

// api end points
app.use('/api/user', userRouter)

app.get('/', (req,res) => {
    res.send('Server is running');
})

app.listen(PORT,()=> {
    console.log(`server is running on port ${PORT}`)
})